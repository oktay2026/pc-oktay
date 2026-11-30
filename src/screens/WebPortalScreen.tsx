import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CloudOff,
  ExternalLink,
  Globe,
  Monitor,
  RefreshCw,
  Smartphone,
} from 'lucide-react';
import { NOVENIX_CONTACT_INFO } from '../data/novenixRepository';
import type { AppLanguage } from '../types/novenix';

export function WebPortalScreen({ language }: { language: AppLanguage }) {
  const initialUrl = NOVENIX_CONTACT_INFO.websiteUrl;
  const [reloadKey, setReloadKey] = useState(0);
  const [isDesktopMode, setIsDesktopMode] = useState(true);
  const [hasError, setHasError] = useState(false);

  return (
    <div className="flex flex-col h-full bg-[var(--nvx-bg)]">
      <div className="bg-[var(--nvx-container)] border-b border-[var(--nvx-outline-variant)] px-2.5 py-1.5 flex items-center gap-2 shrink-0">
        <div className="flex items-center">
          <button
            type="button"
            disabled
            aria-label="Back"
            data-testid="web_back_button"
            className="p-2 rounded-lg text-[var(--nvx-muted)] opacity-45 cursor-not-allowed"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            disabled
            aria-label="Forward"
            data-testid="web_forward_button"
            className="p-2 rounded-lg text-[var(--nvx-muted)] opacity-45 cursor-not-allowed"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 min-w-0 rounded-[10px] bg-[var(--nvx-elevated)] px-2.5 py-1.5 flex items-center gap-2">
          <Globe className="w-4 h-4 text-[var(--nvx-primary)] shrink-0" />
          <span className="font-mono-tech text-xs text-[var(--nvx-text)] truncate">
            {initialUrl}
          </span>
        </div>

        <div className="flex items-center">
          <button
            type="button"
            onClick={() => setIsDesktopMode((prev) => !prev)}
            data-testid="web_pc_mode_button"
            title={isDesktopMode ? 'PC Desktop Mode' : 'Mobile Mode'}
            className={`p-2 rounded-lg transition-colors cursor-pointer ${
              isDesktopMode
                ? 'text-[var(--nvx-primary)] bg-[var(--nvx-primary-container)]/50'
                : 'text-[var(--nvx-muted)] hover:text-[var(--nvx-text)]'
            }`}
          >
            {isDesktopMode ? (
              <Monitor className="w-4 h-4" />
            ) : (
              <Smartphone className="w-4 h-4" />
            )}
          </button>
          <button
            type="button"
            onClick={() => {
              setHasError(false);
              setReloadKey((k) => k + 1);
            }}
            data-testid="web_reload_button"
            aria-label="Reload"
            className="p-2 rounded-lg text-[var(--nvx-text)] hover:bg-[var(--nvx-elevated)] transition-colors cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
          <a
            href={initialUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="web_open_external_button"
            aria-label="Open in browser"
            className="p-2 rounded-lg text-[var(--nvx-text)] hover:bg-[var(--nvx-elevated)] transition-colors"
          >
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>

      <div className="flex-1 relative overflow-hidden flex items-center justify-center bg-[var(--nvx-bg)]">
        {!hasError ? (
          <div
            className={`h-full transition-all duration-200 bg-white ${
              isDesktopMode
                ? 'w-full'
                : 'w-[412px] max-w-full border-x border-[var(--nvx-outline)]'
            }`}
          >
            <iframe
              key={reloadKey}
              src={initialUrl}
              title="Novenix Official Web Portal"
              className="w-full h-full border-0"
              onError={() => setHasError(true)}
            />
          </div>
        ) : (
          <div className="p-7 text-center max-w-md space-y-3">
            <CloudOff className="w-14 h-14 text-[var(--nvx-primary)] mx-auto" />
            <h3 className="font-display text-xl font-semibold text-[var(--nvx-text)]">
              {language === 'EN' ? 'Could not load novenix.tech' : 'novenix.tech yüklenemedi'}
            </h3>
            <p className="text-sm text-[var(--nvx-muted)]">
              {language === 'EN'
                ? 'Check internet connectivity or open in your external browser.'
                : 'İnternet bağlantınızı kontrol edin veya harici tarayıcıda açın.'}
            </p>
            <div className="flex items-center justify-center gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => {
                  setHasError(false);
                  setReloadKey((k) => k + 1);
                }}
                className="px-4 py-2 rounded-xl bg-[var(--nvx-primary)] text-[var(--nvx-on-primary)] text-sm font-semibold cursor-pointer"
              >
                {language === 'EN' ? 'Retry' : 'Yeniden Dene'}
              </button>
              <a
                href={initialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl bg-[var(--nvx-primary)] text-[var(--nvx-on-primary)] text-sm font-semibold"
              >
                {language === 'EN' ? 'Browser' : 'Tarayıcı'}
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
