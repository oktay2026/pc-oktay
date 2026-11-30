import { Download } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import type { AppLanguage } from '../types/novenix';

export function PWAInstallButton({ language }: { language: AppLanguage }) {
  const { isInstallable, isInstalled, install } = usePWAInstall();

  if (isInstalled || !isInstallable) {
    return null;
  }

  return (
    <button
      type="button"
      onClick={install}
      data-testid="pwa_install_button"
      className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 bg-[var(--nvx-primary)] text-[var(--nvx-on-primary)] text-xs font-semibold hover:opacity-90 transition-opacity cursor-pointer"
    >
      <Download className="w-3.5 h-3.5" />
      <span>{language === 'EN' ? 'Install PC App' : 'PC Uygulamasını Kur'}</span>
    </button>
  );
}
