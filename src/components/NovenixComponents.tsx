import type { ReactNode } from 'react';
import {
  BarChart3,
  Bookmark,
  Cpu,
  HeartPulse,
  Layers,
  Lock,
  Zap,
} from 'lucide-react';
import type { AppLanguage, NovenixSolution, SolutionIcon } from '../types/novenix';
import { getLocalized } from '../types/novenix';

export function SolutionIconGlyph({
  icon,
  className = 'w-5 h-5',
}: {
  icon: SolutionIcon;
  className?: string;
}) {
  switch (icon) {
    case 'BOLT':
      return <Zap className={className} />;
    case 'LOCKER':
      return <Lock className={className} />;
    case 'MEDICAL':
      return <HeartPulse className={className} />;
    case 'CIRCUIT':
      return <Cpu className={className} />;
    case 'ANALYTICS':
      return <BarChart3 className={className} />;
    case 'LAYERS':
      return <Layers className={className} />;
  }
}

export function NovenixBrandMark() {
  return (
    <div className="flex items-center gap-2.5 select-none">
      <div className="w-9 h-9 rounded-[10px] bg-white border border-[var(--nvx-outline)] flex items-center justify-center p-1 shrink-0">
        <img
          src="/assets/images/ic_novenix_logo.png"
          alt="Novenix Logo"
          className="w-[26px] h-[26px] object-contain"
        />
      </div>
      <div className="leading-tight">
        <div className="font-display font-bold text-[15px] tracking-wide text-[var(--nvx-text)]">
          NOVENIX
        </div>
        <div className="font-mono-tech text-[11px] font-medium text-[var(--nvx-primary)]">
          novenix.tech
        </div>
      </div>
    </div>
  );
}

export function LanguageToggleChip({
  language,
  onToggle,
}: {
  language: AppLanguage;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      data-testid="language_toggle_button"
      className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 bg-[var(--nvx-container)] border border-[var(--nvx-outline)] hover:border-[var(--nvx-primary)] transition-colors cursor-pointer"
      aria-label="Toggle language"
    >
      <span
        className={`font-mono-tech text-[11px] font-semibold ${
          language === 'EN' ? 'text-[var(--nvx-primary)]' : 'text-[var(--nvx-muted)]'
        }`}
      >
        EN
      </span>
      <span className="font-mono-tech text-[11px] text-[var(--nvx-outline)]">/</span>
      <span
        className={`font-mono-tech text-[11px] font-semibold ${
          language === 'TR' ? 'text-[var(--nvx-primary)]' : 'text-[var(--nvx-muted)]'
        }`}
      >
        TR
      </span>
    </button>
  );
}

export function SectionHeader({
  title,
  actionLabel,
  onAction,
}: {
  title: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <h2 className="font-display text-lg font-semibold text-[var(--nvx-text)]">{title}</h2>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="text-sm font-semibold text-[var(--nvx-primary)] hover:underline px-2 py-1 rounded-lg cursor-pointer"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}

export function SolutionCard({
  solution,
  language,
  isBookmarked,
  isSelected = false,
  onBookmarkToggle,
  onClick,
}: {
  solution: NovenixSolution;
  language: AppLanguage;
  isBookmarked: boolean;
  isSelected?: boolean;
  onBookmarkToggle: () => void;
  onClick: () => void;
}) {
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick();
        }
      }}
      data-testid={`solution_card_${solution.id}`}
      className={`w-full text-left rounded-2xl p-4 transition-all cursor-pointer border ${
        isSelected
          ? 'bg-[var(--nvx-elevated)] border-[1.5px] border-[var(--nvx-primary)] shadow-sm'
          : 'bg-[var(--nvx-container)] border-[var(--nvx-outline-variant)] hover:border-[var(--nvx-secondary)]'
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-[var(--nvx-primary-container)] text-[var(--nvx-primary)] flex items-center justify-center shrink-0">
            <SolutionIconGlyph icon={solution.icon} className="w-[22px] h-[22px]" />
          </div>
          <div className="min-w-0">
            <div className="font-mono-tech text-[11px] font-medium text-[var(--nvx-primary)] truncate">
              {solution.code}
            </div>
            <div className="text-xs text-[var(--nvx-muted)] truncate">
              {getLocalized(solution.sector, language)}
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onBookmarkToggle();
          }}
          data-testid={`bookmark_button_${solution.id}`}
          aria-label={isBookmarked ? 'Remove bookmark' : 'Save solution'}
          className="p-2 rounded-full hover:bg-[var(--nvx-elevated)] transition-colors cursor-pointer shrink-0"
        >
          <Bookmark
            className={`w-5 h-5 ${
              isBookmarked
                ? 'fill-[var(--nvx-tertiary)] text-[var(--nvx-tertiary)]'
                : 'text-[var(--nvx-muted)]'
            }`}
          />
        </button>
      </div>

      <h3 className="font-display text-lg font-semibold text-[var(--nvx-text)] mt-3 leading-snug line-clamp-2">
        {getLocalized(solution.title, language)}
      </h3>
      <p className="text-sm text-[var(--nvx-muted)] mt-1 line-clamp-2">
        {getLocalized(solution.subtitle, language)}
      </p>

      <div className="grid grid-cols-2 gap-2 mt-3">
        {solution.specs.slice(0, 2).map((spec, idx) => (
          <div
            key={idx}
            className="rounded-lg bg-[var(--nvx-elevated)] px-2.5 py-2 min-w-0"
          >
            <div className="font-mono-tech text-[11px] text-[var(--nvx-muted)] truncate">
              {getLocalized(spec.key, language)}
            </div>
            <div className="text-xs font-semibold text-[var(--nvx-text)] truncate mt-0.5">
              {getLocalized(spec.value, language)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function PanelCard({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-[22px] bg-[var(--nvx-container)] border border-[var(--nvx-outline)] p-5 ${className}`}
    >
      {children}
    </div>
  );
}
