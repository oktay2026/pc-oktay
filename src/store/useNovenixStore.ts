import { useCallback, useEffect, useMemo, useState } from 'react';
import { NOVENIX_SOLUTIONS } from '../data/novenixRepository';
import {
  calculateIpc2221Trace,
  calculatePowerAndPackage,
} from '../domain/engineeringCalculators';
import type {
  AppLanguage,
  LabToolTab,
  NovenixSolution,
  RfqFormState,
  SolutionCategory,
  ThemeMode,
  UserPreferences,
} from '../types/novenix';
import { getLocalized } from '../types/novenix';

const STORAGE_KEY = 'novenix_pc_prefs_v1';

function loadInitialPreferences(): UserPreferences {
  const defaultLang: AppLanguage =
    typeof navigator !== 'undefined' && navigator.language.toLowerCase().startsWith('tr')
      ? 'TR'
      : 'EN';

  const defaults: UserPreferences = {
    language: defaultLang,
    themeMode: 'DARK',
    bookmarkedIds: [],
    lastPcbCurrentAmps: 3.0,
    lastPcbTempRiseC: 10.0,
    lastPcbCopperOz: 1.0,
  };

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Partial<UserPreferences>;
    return {
      language: parsed.language === 'TR' || parsed.language === 'EN' ? parsed.language : defaultLang,
      themeMode:
        parsed.themeMode === 'DARK' || parsed.themeMode === 'LIGHT' || parsed.themeMode === 'SYSTEM'
          ? parsed.themeMode
          : 'DARK',
      bookmarkedIds: Array.isArray(parsed.bookmarkedIds) ? parsed.bookmarkedIds : [],
      lastPcbCurrentAmps:
        typeof parsed.lastPcbCurrentAmps === 'number' ? parsed.lastPcbCurrentAmps : 3.0,
      lastPcbTempRiseC:
        typeof parsed.lastPcbTempRiseC === 'number' ? parsed.lastPcbTempRiseC : 10.0,
      lastPcbCopperOz:
        typeof parsed.lastPcbCopperOz === 'number' ? parsed.lastPcbCopperOz : 1.0,
    };
  } catch {
    return defaults;
  }
}

export function useNovenixStore() {
  const [preferences, setPreferences] = useState<UserPreferences>(loadInitialPreferences);
  const [selectedCategory, setSelectedCategory] = useState<SolutionCategory>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeLabTab, setActiveLabTab] = useState<LabToolTab>('PCB_TRACE');

  const [pcbCurrentAmps, setPcbCurrentAmps] = useState<number>(preferences.lastPcbCurrentAmps);
  const [pcbTempRiseC, setPcbTempRiseC] = useState<number>(preferences.lastPcbTempRiseC);
  const [pcbCopperOz, setPcbCopperOz] = useState<number>(preferences.lastPcbCopperOz);
  const [pcbExternalLayer, setPcbExternalLayer] = useState<boolean>(true);

  const [voltageText, setVoltageText] = useState('24.0');
  const [resistanceText, setResistanceText] = useState('470');
  const [currentOverrideText, setCurrentOverrideText] = useState('');
  const [useResistanceMode, setUseResistanceMode] = useState(true);

  const [rfqForm, setRfqForm] = useState<RfqFormState>({
    companyOrProject: '',
    contactName: '',
    sector: 'Industrial / IoT',
    timeline: '4–8 Weeks',
    selectedScopes: ['PCB & Schematic', 'Embedded Firmware'],
    notes: '',
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences));
    } catch {
      // Ignore storage quota errors
    }
  }, [preferences]);

  const [systemDark, setSystemDark] = useState<boolean>(() =>
    typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(prefers-color-scheme: dark)').matches
      : true,
  );

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = (e: MediaQueryListEvent) => setSystemDark(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const useDark =
    preferences.themeMode === 'DARK'
      ? true
      : preferences.themeMode === 'LIGHT'
        ? false
        : systemDark;

  useEffect(() => {
    const root = document.documentElement;
    if (useDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [useDark]);

  const toggleLanguage = useCallback(() => {
    setPreferences((prev) => ({
      ...prev,
      language: prev.language === 'EN' ? 'TR' : 'EN',
    }));
  }, []);

  const setLanguage = useCallback((language: AppLanguage) => {
    setPreferences((prev) => ({ ...prev, language }));
  }, []);

  const setThemeMode = useCallback((themeMode: ThemeMode) => {
    setPreferences((prev) => ({ ...prev, themeMode }));
  }, []);

  const toggleBookmark = useCallback((solutionId: string) => {
    setPreferences((prev) => {
      const exists = prev.bookmarkedIds.includes(solutionId);
      const bookmarkedIds = exists
        ? prev.bookmarkedIds.filter((id) => id !== solutionId)
        : [...prev.bookmarkedIds, solutionId];
      return { ...prev, bookmarkedIds };
    });
  }, []);

  const updatePcbInputs = useCallback(
    (currentAmps: number, tempRiseC: number, copperOz: number, isExternal: boolean) => {
      setPcbCurrentAmps(currentAmps);
      setPcbTempRiseC(tempRiseC);
      setPcbCopperOz(copperOz);
      setPcbExternalLayer(isExternal);
      setPreferences((prev) => ({
        ...prev,
        lastPcbCurrentAmps: currentAmps,
        lastPcbTempRiseC: tempRiseC,
        lastPcbCopperOz: copperOz,
      }));
    },
    [],
  );

  const updateOhmsInputs = useCallback(
    (vText: string, rText: string, iText: string, useResMode: boolean) => {
      setVoltageText(vText);
      setResistanceText(rText);
      setCurrentOverrideText(iText);
      setUseResistanceMode(useResMode);
    },
    [],
  );

  const toggleRfqScope = useCallback((scope: string) => {
    setRfqForm((prev) => {
      const exists = prev.selectedScopes.includes(scope);
      if (exists && prev.selectedScopes.length <= 1) return prev;
      const selectedScopes = exists
        ? prev.selectedScopes.filter((s) => s !== scope)
        : [...prev.selectedScopes, scope];
      return { ...prev, selectedScopes };
    });
  }, []);

  const prefillRfqForSolution = useCallback(
    (solution: NovenixSolution) => {
      const lang = preferences.language;
      const title = getLocalized(solution.title, lang);
      const sector = getLocalized(solution.sector, lang);
      const notePrefix =
        lang === 'EN'
          ? `Inquiry regarding ${solution.code} (${title}). Please share technical datasheet, customization options, and lead time.`
          : `${solution.code} (${title}) çözümü hakkında teknik doküman, özelleştirme seçenekleri ve teslim süresi bilgisi talep ediyorum.`;
      setActiveLabTab('RFQ_BUILDER');
      setRfqForm((prev) => ({
        ...prev,
        sector,
        notes: notePrefix,
      }));
    },
    [preferences.language],
  );

  const buildFormattedRfqMessage = useCallback(() => {
    const lines = [
      '=== NOVENIX R&D PROJECT BRIEF ===',
      `Company / Project: ${rfqForm.companyOrProject.trim() || 'Not specified'}`,
      `Contact Name: ${rfqForm.contactName.trim() || 'Not specified'}`,
      `Sector: ${rfqForm.sector}`,
      `Target Timeline: ${rfqForm.timeline}`,
      `Requested Scopes: ${rfqForm.selectedScopes.join(', ')}`,
    ];
    if (rfqForm.notes.trim()) {
      lines.push('Engineering Notes:');
      lines.push(rfqForm.notes.trim());
    }
    lines.push('--- Sent via Novenix PC App ---');
    return lines.join('\n');
  }, [rfqForm]);

  const pcbTraceResult = useMemo(
    () => calculateIpc2221Trace(pcbCurrentAmps, pcbTempRiseC, pcbCopperOz, pcbExternalLayer),
    [pcbCurrentAmps, pcbTempRiseC, pcbCopperOz, pcbExternalLayer],
  );

  const ohmsResult = useMemo(() => {
    const parsedV = Number.parseFloat(voltageText);
    const v = Number.isFinite(parsedV) ? parsedV : 0.0;
    const parsedR = Number.parseFloat(resistanceText);
    const parsedI = Number.parseFloat(currentOverrideText);
    const r = useResistanceMode
      ? Number.isFinite(parsedR)
        ? Math.max(0.01, parsedR)
        : null
      : null;
    const i = !useResistanceMode
      ? Number.isFinite(parsedI)
        ? Math.max(0.001, parsedI)
        : null
      : null;
    return calculatePowerAndPackage(v, r, i);
  }, [voltageText, resistanceText, currentOverrideText, useResistanceMode]);

  const filteredSolutions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return NOVENIX_SOLUTIONS.filter((item) => {
      const matchesCat = selectedCategory === 'ALL' || item.category === selectedCategory;
      const matchesQuery =
        q === '' ||
        item.title.en.toLowerCase().includes(q) ||
        item.title.tr.toLowerCase().includes(q) ||
        item.subtitle.en.toLowerCase().includes(q) ||
        item.subtitle.tr.toLowerCase().includes(q) ||
        item.sector.en.toLowerCase().includes(q) ||
        item.sector.tr.toLowerCase().includes(q) ||
        item.code.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  const bookmarkedSolutions = useMemo(
    () => NOVENIX_SOLUTIONS.filter((s) => preferences.bookmarkedIds.includes(s.id)),
    [preferences.bookmarkedIds],
  );

  return {
    preferences,
    language: preferences.language,
    useDark,
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    activeLabTab,
    setActiveLabTab,
    pcbCurrentAmps,
    pcbTempRiseC,
    pcbCopperOz,
    pcbExternalLayer,
    pcbTraceResult,
    updatePcbInputs,
    voltageText,
    resistanceText,
    currentOverrideText,
    useResistanceMode,
    ohmsResult,
    updateOhmsInputs,
    rfqForm,
    setRfqForm,
    toggleRfqScope,
    prefillRfqForSolution,
    buildFormattedRfqMessage,
    filteredSolutions,
    bookmarkedSolutions,
    toggleLanguage,
    setLanguage,
    setThemeMode,
    toggleBookmark,
  };
}

export type NovenixStore = ReturnType<typeof useNovenixStore>;
