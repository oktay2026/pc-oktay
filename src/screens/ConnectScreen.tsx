import {
  Download,
  Globe,
  Languages,
  Mail,
  MapPin,
  MessageCircle,
  Monitor,
  Moon,
  Phone,
  Smartphone,
} from 'lucide-react';
import { NOVENIX_CONTACT_INFO } from '../data/novenixRepository';
import { usePWAInstall } from '../hooks/usePWAInstall';
import type { NovenixStore } from '../store/useNovenixStore';
import type { AppLanguage, ThemeMode } from '../types/novenix';
import { getLocalized } from '../types/novenix';

export function ConnectScreen({
  store,
  onOpenWebPortal,
}: {
  store: NovenixStore;
  onOpenWebPortal: () => void;
}) {
  const lang = store.language;
  const info = NOVENIX_CONTACT_INFO;
  const pwa = usePWAInstall();
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(info.address)}`;

  const themeLabels: Record<ThemeMode, string> = {
    DARK: lang === 'EN' ? 'Dark Lab' : 'Koyu Lab',
    LIGHT: lang === 'EN' ? 'Light' : 'Açık',
    SYSTEM: lang === 'EN' ? 'System' : 'Sistem',
  };

  return (
    <div className="h-full overflow-y-auto novenix-circuit-bg">
      <div className="max-w-[1160px] mx-auto p-4 grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-4 items-start">
        <div className="rounded-[22px] bg-[var(--nvx-container)] border border-[var(--nvx-outline)] p-5 space-y-4">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[var(--nvx-text)]">
              {getLocalized(info.companyName, lang)}
            </h2>
            <p className="text-sm text-[var(--nvx-muted)] mt-1.5">
              {lang === 'EN'
                ? 'Electronic R&D Laboratory, Embedded Systems, Mechanical Prototyping & Turnkey Production.'
                : 'Elektronik Ar-Ge Laboratuvarı, Gömülü Sistemler, Mekanik Tasarım ve Anahtar Teslim Üretim.'}
            </p>
          </div>

          <div className="rounded-2xl bg-[var(--nvx-elevated)] p-3.5 flex items-start gap-2.5">
            <MapPin className="w-5 h-5 text-[var(--nvx-primary)] shrink-0 mt-0.5" />
            <div>
              <div className="font-mono-tech text-[11px] font-medium text-[var(--nvx-primary)]">
                {lang === 'EN' ? 'Headquarters & Lab' : 'Genel Merkez & Ar-Ge Lab'}
              </div>
              <div className="text-sm text-[var(--nvx-text)] mt-0.5">{info.address}</div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <a
              href={info.phoneUri}
              data-testid="contact_call_button"
              className="h-12 rounded-xl bg-[var(--nvx-primary)] text-[var(--nvx-on-primary)] font-semibold text-sm flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
            >
              <Phone className="w-[18px] h-[18px]" />
              <span>{lang === 'EN' ? 'Call' : 'Ara'}</span>
            </a>
            <a
              href={`https://wa.me/${info.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="contact_whatsapp_button"
              className="h-12 rounded-xl border border-[var(--nvx-outline)] text-[var(--nvx-primary)] font-semibold text-sm flex items-center justify-center gap-2 hover:border-[var(--nvx-primary)] transition-colors"
            >
              <MessageCircle className="w-[18px] h-[18px]" />
              <span>WhatsApp</span>
            </a>
          </div>

          <div className="space-y-2">
            <ContactActionRow
              icon={<Mail className="w-5 h-5 text-[var(--nvx-primary)]" />}
              label="E-Mail"
              value={info.email}
              href={`mailto:${info.email}`}
            />
            <ContactActionRow
              icon={<Phone className="w-5 h-5 text-[var(--nvx-primary)]" />}
              label={lang === 'EN' ? 'Phone' : 'Telefon'}
              value={info.phoneDisplay}
              href={info.phoneUri}
            />
            <ContactActionRow
              icon={<MapPin className="w-5 h-5 text-[var(--nvx-primary)]" />}
              label={lang === 'EN' ? 'Directions' : 'Yol Tarifi'}
              value="Ataşehir / İstanbul (Maps)"
              href={mapsUrl}
              external
            />
            <button
              type="button"
              onClick={onOpenWebPortal}
              className="w-full text-left rounded-xl bg-[var(--nvx-elevated)] hover:bg-[var(--nvx-elevated)]/80 border border-transparent hover:border-[var(--nvx-outline)] px-3.5 py-3 flex items-center gap-3 transition-colors cursor-pointer"
            >
              <Globe className="w-5 h-5 text-[var(--nvx-primary)] shrink-0" />
              <div>
                <div className="font-mono-tech text-[11px] text-[var(--nvx-muted)]">
                  {lang === 'EN' ? 'Website' : 'Web Sitesi'}
                </div>
                <div className="text-sm font-medium text-[var(--nvx-text)]">{info.websiteUrl}</div>
              </div>
            </button>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-[22px] bg-[var(--nvx-container)] border border-[var(--nvx-outline-variant)] p-5 space-y-4">
            <h2 className="font-display text-xl font-semibold text-[var(--nvx-text)]">
              {lang === 'EN' ? 'App Preferences' : 'Uygulama Tercihleri'}
            </h2>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm font-semibold text-[var(--nvx-text)]">
                <Languages className="w-[18px] h-[18px] text-[var(--nvx-primary)]" />
                <span>{lang === 'EN' ? 'Language' : 'Dil'}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {(['EN', 'TR'] as AppLanguage[]).map((option) => {
                  const active = lang === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => store.setLanguage(option)}
                      data-testid={`pref_lang_${option}`}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[var(--nvx-primary-container)] text-[var(--nvx-primary)] border-[var(--nvx-primary)]/40'
                          : 'bg-[var(--nvx-surface)] text-[var(--nvx-muted)] border-[var(--nvx-outline-variant)]'
                      }`}
                    >
                      {option === 'EN' ? 'English' : 'Türkçe'}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm font-semibold text-[var(--nvx-text)]">
                <Moon className="w-[18px] h-[18px] text-[var(--nvx-secondary)]" />
                <span>{lang === 'EN' ? 'Appearance' : 'Görünüm'}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {(['DARK', 'LIGHT', 'SYSTEM'] as ThemeMode[]).map((mode) => {
                  const active = store.preferences.themeMode === mode;
                  return (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => store.setThemeMode(mode)}
                      data-testid={`pref_theme_${mode}`}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[var(--nvx-primary-container)] text-[var(--nvx-primary)] border-[var(--nvx-primary)]/40'
                          : 'bg-[var(--nvx-surface)] text-[var(--nvx-muted)] border-[var(--nvx-outline-variant)]'
                      }`}
                    >
                      {themeLabels[mode]}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* APK Setup & Download Card */}
          <div className="rounded-[22px] bg-[var(--nvx-container)] border border-[var(--nvx-outline-variant)] p-5 space-y-3.5">
            <div className="flex items-center gap-2">
              <Smartphone className="w-5 h-5 text-[var(--nvx-primary)]" />
              <h2 className="font-display text-xl font-semibold text-[var(--nvx-text)]">
                {lang === 'EN' ? 'Android & PC APK Setup' : 'Android & PC APK Kurulumu'}
              </h2>
            </div>

            <p className="text-xs text-[var(--nvx-muted)] leading-relaxed">
              {lang === 'EN'
                ? 'Install the signed debug APK on Android devices, tablets, ChromeOS, or Windows Subsystem for Android (auto-switches to PC Workspace at ≥840dp).'
                : 'İmzalı debug APK dosyasını Android cihazlara, tabletlere, ChromeOS veya Windows Android Alt Sistemine kurun (≥840dp genişlikte otomatik PC düzenine geçer).'}
            </p>

            <div className="rounded-xl bg-[var(--nvx-elevated)] p-3 space-y-1.5 font-mono-tech text-[11px]">
              <div className="flex justify-between gap-2">
                <span className="text-[var(--nvx-muted)]">Package ID</span>
                <span className="text-[var(--nvx-text)]">com.aistudio.novenix.nvxtech</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[var(--nvx-muted)]">SDK Target</span>
                <span className="text-[var(--nvx-text)]">minSdk 24 • targetSdk 36</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[var(--nvx-muted)]">ADB Install</span>
                <span className="text-[var(--nvx-primary)]">adb install -r novenix-pc-app.apk</span>
              </div>
            </div>

            <a
              href="/downloads/novenix-pc-app.apk"
              download="novenix-pc-app.apk"
              data-testid="download_apk_button"
              className="h-11 rounded-xl bg-[var(--nvx-primary)] text-[var(--nvx-on-primary)] font-semibold text-sm flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
            >
              <Download className="w-4 h-4" />
              <span>
                {lang === 'EN' ? 'Download novenix-pc-app.apk' : 'novenix-pc-app.apk İndir'}
              </span>
            </a>
          </div>

          {/* Windows PC App (.exe / Desktop) Setup Card */}
          <div className="rounded-[22px] bg-[var(--nvx-container)] border border-[var(--nvx-outline-variant)] p-5 space-y-3.5">
            <div className="flex items-center gap-2">
              <Monitor className="w-5 h-5 text-[var(--nvx-secondary)]" />
              <h2 className="font-display text-xl font-semibold text-[var(--nvx-text)]">
                {lang === 'EN' ? 'Windows PC App (.exe & Desktop)' : 'Windows PC Uygulaması (.exe & Masaüstü)'}
              </h2>
            </div>

            <p className="text-xs text-[var(--nvx-muted)] leading-relaxed">
              {lang === 'EN'
                ? 'Install directly as a standalone Windows Desktop App via Chrome/Edge, or package novenix-pc-app.exe on Windows using the included Electron configuration.'
                : 'Chrome/Edge üzerinden doğrudan bağımsız Windows Masaüstü Uygulaması olarak kurun veya dahil edilen Electron yapılandırması ile Windows üzerinde novenix-pc-app.exe oluşturun.'}
            </p>

            <div className="rounded-xl bg-[var(--nvx-elevated)] p-3 space-y-1.5 font-mono-tech text-[11px]">
              <div className="flex justify-between gap-2">
                <span className="text-[var(--nvx-muted)]">Step 1 (Web Dist)</span>
                <span className="text-[var(--nvx-text)]">npm run build</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[var(--nvx-muted)]">Step 2 (Electron)</span>
                <span className="text-[var(--nvx-primary)]">cd electron &amp;&amp; npm i &amp;&amp; npm run dist:win</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[var(--nvx-muted)]">Output Artifact</span>
                <span className="text-[var(--nvx-text)]">release-win/novenix-pc-app.exe</span>
              </div>
            </div>

            {pwa.isInstallable && !pwa.isInstalled && (
              <button
                type="button"
                onClick={pwa.install}
                data-testid="connect_install_desktop_button"
                className="w-full h-11 rounded-xl border border-[var(--nvx-secondary)] text-[var(--nvx-secondary)] font-semibold text-sm flex items-center justify-center gap-2 hover:bg-[var(--nvx-secondary)]/10 transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>
                  {lang === 'EN' ? 'Install Standalone Desktop App' : 'Masaüstü Uygulamasını Kur'}
                </span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function ContactActionRow({
  icon,
  label,
  value,
  href,
  external = false,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href: string;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className="w-full rounded-xl bg-[var(--nvx-elevated)] hover:bg-[var(--nvx-elevated)]/80 border border-transparent hover:border-[var(--nvx-outline)] px-3.5 py-3 flex items-center gap-3 transition-colors"
    >
      <span className="shrink-0">{icon}</span>
      <div className="min-w-0">
        <div className="font-mono-tech text-[11px] text-[var(--nvx-muted)]">{label}</div>
        <div className="text-sm font-medium text-[var(--nvx-text)] truncate">{value}</div>
      </div>
    </a>
  );
}
