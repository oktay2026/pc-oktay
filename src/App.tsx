import { useEffect, useState } from 'react';
import {
  Cpu,
  Globe,
  Home,
  Monitor,
  Moon,
  Phone,
  Sun,
  Wrench,
} from 'lucide-react';
import { LanguageToggleChip, NovenixBrandMark } from './components/NovenixComponents';
import { PWAInstallButton } from './components/PWAInstallButton';
import { ConnectScreen } from './screens/ConnectScreen';
import { HomeScreen } from './screens/HomeScreen';
import { LabToolsScreen } from './screens/LabToolsScreen';
import { SolutionDetailScreen } from './screens/SolutionDetailScreen';
import { SolutionsScreen } from './screens/SolutionsScreen';
import { WebPortalScreen } from './screens/WebPortalScreen';
import { useNovenixStore } from './store/useNovenixStore';
import type { LocalizedText, NavRoute, NovenixSolution } from './types/novenix';
import { getLocalized } from './types/novenix';

interface NavTab {
  route: NavRoute;
  label: LocalizedText;
  icon: typeof Home;
  shortcutHint: string;
}

const TOP_LEVEL_TABS: NavTab[] = [
  {
    route: 'home',
    label: { en: 'Home', tr: 'Ana Sayfa' },
    icon: Home,
    shortcutHint: 'Ctrl+1',
  },
  {
    route: 'solutions',
    label: { en: 'Solutions', tr: 'Çözümler' },
    icon: Cpu,
    shortcutHint: 'Ctrl+2',
  },
  {
    route: 'lab',
    label: { en: 'R&D Lab', tr: 'Ar-Ge Lab' },
    icon: Wrench,
    shortcutHint: 'Ctrl+3',
  },
  {
    route: 'web',
    label: { en: 'Web Portal', tr: 'Web Portalı' },
    icon: Globe,
    shortcutHint: 'Ctrl+4',
  },
  {
    route: 'connect',
    label: { en: 'Connect', tr: 'İletişim' },
    icon: Phone,
    shortcutHint: 'Ctrl+5',
  },
];

export function App() {
  const store = useNovenixStore();
  const [activeRoute, setActiveRoute] = useState<NavRoute>('home');
  const [detailSolutionId, setDetailSolutionId] = useState<string | null>(null);
  const lang = store.language;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && !e.shiftKey && !e.altKey) {
        const map: Record<string, NavRoute> = {
          '1': 'home',
          '2': 'solutions',
          '3': 'lab',
          '4': 'web',
          '5': 'connect',
        };
        const target = map[e.key];
        if (target) {
          e.preventDefault();
          setDetailSolutionId(null);
          setActiveRoute(target);
        }
      } else if (e.key === 'Escape' && detailSolutionId) {
        setDetailSolutionId(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [detailSolutionId]);

  const navigateToTab = (route: NavRoute) => {
    setDetailSolutionId(null);
    setActiveRoute(route);
  };

  const handleRequestRfq = (solution: NovenixSolution) => {
    store.prefillRfqForSolution(solution);
    setDetailSolutionId(null);
    setActiveRoute('lab');
  };

  const activeTabTitle =
    TOP_LEVEL_TABS.find((t) => t.route === activeRoute)?.label ?? {
      en: 'Novenix',
      tr: 'Novenix',
    };

  const isDetailRoute = detailSolutionId !== null;

  return (
    <div className="h-screen w-screen overflow-hidden flex flex-col bg-[var(--nvx-bg)] text-[var(--nvx-text)]">
      {!isDetailRoute && (
        <header className="lg:hidden h-14 px-4 bg-[var(--nvx-surface)] border-b border-[var(--nvx-outline-variant)] flex items-center justify-between shrink-0">
          <NovenixBrandMark />
          <div className="flex items-center gap-2">
            <PWAInstallButton language={lang} />
            <LanguageToggleChip language={lang} onToggle={store.toggleLanguage} />
          </div>
        </header>
      )}

      <div className="flex-1 min-h-0 flex">
        {!isDetailRoute && (
          <aside className="hidden lg:flex w-[248px] shrink-0 bg-[var(--nvx-surface)] border-r border-[var(--nvx-outline-variant)] flex-col justify-between px-3 py-4">
            <div>
              <div className="px-2 py-1.5">
                <NovenixBrandMark />
              </div>

              <div className="mt-3.5 mx-1 rounded-[10px] bg-[var(--nvx-primary-container)]/45 border border-[var(--nvx-primary)]/35 px-2.5 py-1.5 flex items-center gap-2">
                <Monitor className="w-[15px] h-[15px] text-[var(--nvx-primary)] shrink-0" />
                <span className="font-mono-tech text-[11px] font-medium text-[var(--nvx-primary)]">
                  {lang === 'EN' ? 'PC WORKSPACE' : 'PC ÇALIŞMA ALANI'}
                </span>
              </div>

              <nav className="mt-4 space-y-1" aria-label="Main navigation">
                {TOP_LEVEL_TABS.map((tab) => {
                  const Icon = tab.icon;
                  const selected = activeRoute === tab.route;
                  return (
                    <button
                      key={tab.route}
                      type="button"
                      onClick={() => navigateToTab(tab.route)}
                      data-testid={`pc_sidebar_${tab.route}`}
                      className={`w-full rounded-xl px-3 py-2.5 flex items-center justify-between gap-2 text-sm font-semibold transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[var(--nvx-primary-container)] text-[var(--nvx-primary)]'
                          : 'text-[var(--nvx-muted)] hover:bg-[var(--nvx-container)] hover:text-[var(--nvx-text)]'
                      }`}
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <Icon className="w-[18px] h-[18px] shrink-0" />
                        <span className="truncate">{getLocalized(tab.label, lang)}</span>
                      </span>
                      <span className="font-mono-tech text-[11px] opacity-70 shrink-0">
                        {tab.shortcutHint}
                      </span>
                    </button>
                  );
                })}
              </nav>
            </div>

            <div className="space-y-2.5">
              <div className="border-t border-[var(--nvx-outline-variant)] pt-3 px-1 flex items-center justify-between">
                <LanguageToggleChip language={lang} onToggle={store.toggleLanguage} />
                <button
                  type="button"
                  onClick={() => store.setThemeMode(store.useDark ? 'LIGHT' : 'DARK')}
                  data-testid="pc_theme_toggle"
                  aria-label="Toggle Theme"
                  className="p-2 rounded-lg text-[var(--nvx-muted)] hover:bg-[var(--nvx-container)] hover:text-[var(--nvx-text)] transition-colors cursor-pointer"
                >
                  {store.useDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                </button>
              </div>
              <div className="px-2 font-mono-tech text-[11px] text-[var(--nvx-muted)]">
                Ataşehir, İstanbul • R&amp;D Lab
              </div>
            </div>
          </aside>
        )}

        <div className="flex-1 min-w-0 flex flex-col">
          {!isDetailRoute && (
            <header className="hidden lg:flex items-center justify-between px-5 py-3 bg-[var(--nvx-surface)] border-b border-[var(--nvx-outline-variant)] shrink-0">
              <div className="flex items-center gap-3">
                <h1 className="font-display text-lg font-semibold text-[var(--nvx-text)]">
                  {getLocalized(activeTabTitle, lang)}
                </h1>
                <div className="rounded-full bg-[var(--nvx-elevated)] px-2.5 py-1 flex items-center gap-1.5">
                  <span className="w-[7px] h-[7px] rounded-full bg-[var(--nvx-primary)]" />
                  <span className="font-mono-tech text-[11px] text-[var(--nvx-muted)]">
                    http://novenix.tech/
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <PWAInstallButton language={lang} />
                <span className="font-mono-tech text-[11px] text-[var(--nvx-muted)]">
                  {lang === 'EN' ? 'Ctrl+1..5 Quick Nav' : 'Ctrl+1..5 Hızlı Geçiş'}
                </span>
                <LanguageToggleChip language={lang} onToggle={store.toggleLanguage} />
              </div>
            </header>
          )}

          <main className="flex-1 min-h-0">
            {detailSolutionId ? (
              <SolutionDetailScreen
                solutionId={detailSolutionId}
                language={lang}
                isBookmarked={store.preferences.bookmarkedIds.includes(detailSolutionId)}
                onBack={() => setDetailSolutionId(null)}
                onToggleBookmark={() => store.toggleBookmark(detailSolutionId)}
                onRequestRfq={handleRequestRfq}
                showBackButton
              />
            ) : (
              <>
                {activeRoute === 'home' && (
                  <HomeScreen
                    store={store}
                    onOpenSolutions={() => navigateToTab('solutions')}
                    onOpenSolutionDetail={(id) => setDetailSolutionId(id)}
                    onOpenRfq={() => {
                      store.setActiveLabTab('RFQ_BUILDER');
                      navigateToTab('lab');
                    }}
                    onOpenWebPortal={() => navigateToTab('web')}
                  />
                )}
                {activeRoute === 'solutions' && (
                  <SolutionsScreen
                    store={store}
                    onOpenDetailMobile={(id) => setDetailSolutionId(id)}
                    onRequestRfq={handleRequestRfq}
                  />
                )}
                {activeRoute === 'lab' && <LabToolsScreen store={store} />}
                {activeRoute === 'web' && <WebPortalScreen language={lang} />}
                {activeRoute === 'connect' && (
                  <ConnectScreen
                    store={store}
                    onOpenWebPortal={() => navigateToTab('web')}
                  />
                )}
              </>
            )}
          </main>
        </div>
      </div>

      {!isDetailRoute && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden h-16 bg-[var(--nvx-surface)] border-t border-[var(--nvx-outline-variant)] grid grid-cols-5 shrink-0"
        >
          {TOP_LEVEL_TABS.map((tab) => {
            const Icon = tab.icon;
            const selected = activeRoute === tab.route;
            return (
              <button
                key={tab.route}
                type="button"
                onClick={() => navigateToTab(tab.route)}
                data-testid={`nav_tab_${tab.route}`}
                className={`flex flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors cursor-pointer ${
                  selected ? 'text-[var(--nvx-primary)]' : 'text-[var(--nvx-muted)]'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="truncate max-w-full px-1">
                  {getLocalized(tab.label, lang)}
                </span>
              </button>
            );
          })}
        </nav>
      )}
    </div>
  );
}

export default App;
