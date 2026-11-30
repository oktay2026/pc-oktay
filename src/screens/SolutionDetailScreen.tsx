import { ArrowLeft, Bookmark, CheckCircle2, FileText } from 'lucide-react';
import { getSolutionById } from '../data/novenixRepository';
import { SolutionIconGlyph } from '../components/NovenixComponents';
import type { AppLanguage, NovenixSolution } from '../types/novenix';
import { getLocalized } from '../types/novenix';

export function SolutionDetailScreen({
  solutionId,
  language,
  isBookmarked,
  onBack,
  onToggleBookmark,
  onRequestRfq,
  showBackButton = true,
}: {
  solutionId: string;
  language: AppLanguage;
  isBookmarked: boolean;
  onBack: () => void;
  onToggleBookmark: () => void;
  onRequestRfq: (solution: NovenixSolution) => void;
  showBackButton?: boolean;
}) {
  const solution = getSolutionById(solutionId);
  if (!solution) {
    return (
      <div className="h-full flex items-center justify-center p-8 text-[var(--nvx-muted)]">
        {language === 'EN' ? 'Solution not found' : 'Çözüm bulunamadı'}
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full max-w-[840px] mx-auto w-full">
      <div className="flex items-center justify-between px-4 py-2.5 shrink-0">
        {showBackButton ? (
          <button
            type="button"
            onClick={onBack}
            data-testid="detail_back_button"
            aria-label="Back"
            className="p-2 rounded-full hover:bg-[var(--nvx-container)] text-[var(--nvx-text)] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
        ) : (
          <div className="w-3" />
        )}

        <span className="font-mono-tech text-xs font-medium text-[var(--nvx-primary)]">
          {solution.code}
        </span>

        <button
          type="button"
          onClick={onToggleBookmark}
          data-testid="detail_bookmark_button"
          aria-label="Toggle Bookmark"
          className="p-2 rounded-full hover:bg-[var(--nvx-container)] transition-colors cursor-pointer"
        >
          <Bookmark
            className={`w-5 h-5 ${
              isBookmarked
                ? 'fill-[var(--nvx-tertiary)] text-[var(--nvx-tertiary)]'
                : 'text-[var(--nvx-text)]'
            }`}
          />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-4 pb-6 space-y-5">
        <div className="relative h-[220px] rounded-[22px] overflow-hidden border border-[var(--nvx-outline-variant)]">
          {solution.imageUrl ? (
            <img
              src={solution.imageUrl}
              alt={getLocalized(solution.title, language)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-[var(--nvx-primary-container)] to-[var(--nvx-secondary-container)] flex items-center justify-center">
              <SolutionIconGlyph
                icon={solution.icon}
                className="w-[72px] h-[72px] text-[var(--nvx-primary)]"
              />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#070D19]/85" />
          <div className="absolute bottom-0 left-0 right-0 p-4">
            <span className="inline-block rounded-lg bg-[#00E5C3]/20 px-2.5 py-1 font-mono-tech text-[11px] font-medium text-[#00E5C3]">
              {getLocalized(solution.sector, language)}
            </span>
            <h2 className="font-display text-2xl font-semibold text-white mt-1.5">
              {getLocalized(solution.title, language)}
            </h2>
          </div>
        </div>

        <div>
          <div className="text-base font-semibold text-[var(--nvx-primary)]">
            {getLocalized(solution.subtitle, language)}
          </div>
          <p className="text-[15px] leading-relaxed text-[var(--nvx-text)] mt-2">
            {getLocalized(solution.summary, language)}
          </p>
        </div>

        <div>
          <h3 className="font-display text-lg font-semibold text-[var(--nvx-text)] mb-2.5">
            {language === 'EN' ? 'Technical Specifications' : 'Teknik Özellikler'}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {solution.specs.map((spec, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-[var(--nvx-container)] border border-[var(--nvx-outline-variant)] p-3.5"
              >
                <div className="font-mono-tech text-[11px] text-[var(--nvx-muted)]">
                  {getLocalized(spec.key, language)}
                </div>
                <div className="text-sm font-bold text-[var(--nvx-text)] mt-1">
                  {getLocalized(spec.value, language)}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-display text-lg font-semibold text-[var(--nvx-text)] mb-2.5">
            {language === 'EN' ? 'Engineering Highlights' : 'Mühendislik Öne Çıkanları'}
          </h3>
          <div className="rounded-2xl bg-[var(--nvx-container)] border border-[var(--nvx-outline-variant)] p-4 space-y-3">
            {solution.highlights.map((point, idx) => (
              <div key={idx} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-[18px] h-[18px] text-[var(--nvx-primary)] shrink-0 mt-0.5" />
                <span className="text-sm text-[var(--nvx-text)]">
                  {getLocalized(point, language)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="p-4 bg-[var(--nvx-surface)] border-t border-[var(--nvx-outline-variant)] shrink-0">
        <button
          type="button"
          onClick={() => onRequestRfq(solution)}
          data-testid="detail_request_rfq_button"
          className="w-full h-[50px] rounded-[14px] bg-[var(--nvx-primary)] text-[var(--nvx-on-primary)] font-semibold text-sm flex items-center justify-center gap-2 hover:opacity-90 transition-opacity cursor-pointer"
        >
          <FileText className="w-4 h-4" />
          <span>
            {language === 'EN' ? 'Inquire & Build RFQ Brief' : 'Teklif & Teknik Brif Oluştur'}
          </span>
        </button>
      </div>
    </div>
  );
}
