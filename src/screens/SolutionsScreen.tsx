import { useState } from 'react';
import { PackageSearch, Search, X } from 'lucide-react';
import { NOVENIX_SOLUTIONS } from '../data/novenixRepository';
import { SolutionCard } from '../components/NovenixComponents';
import { SolutionDetailScreen } from './SolutionDetailScreen';
import type { NovenixStore } from '../store/useNovenixStore';
import type { NovenixSolution } from '../types/novenix';
import { getLocalized, SOLUTION_CATEGORIES } from '../types/novenix';

export function SolutionsScreen({
  store,
  onOpenDetailMobile,
  onRequestRfq,
}: {
  store: NovenixStore;
  onOpenDetailMobile: (id: string) => void;
  onRequestRfq: (solution: NovenixSolution) => void;
}) {
  const lang = store.language;
  const filtered = store.filteredSolutions;
  const [desktopSelectedId, setDesktopSelectedId] = useState<string>(
    NOVENIX_SOLUTIONS[0]?.id ?? '',
  );

  const activeDetailId = filtered.some((s) => s.id === desktopSelectedId)
    ? desktopSelectedId
    : (filtered[0]?.id ?? desktopSelectedId);

  const searchAndFilters = (
    <div className="shrink-0 border-b border-[var(--nvx-outline-variant)]/60">
      <div className="px-4 pt-3 pb-2.5">
        <div className="relative flex items-center">
          <Search className="w-4 h-4 text-[var(--nvx-muted)] absolute left-3.5 pointer-events-none" />
          <input
            type="text"
            value={store.searchQuery}
            onChange={(e) => store.setSearchQuery(e.target.value)}
            data-testid="solutions_search_input"
            placeholder={
              lang === 'EN'
                ? 'Search GPU, Data Logger, Novxlockers, PCB...'
                : 'GPU, Data Logger, Novxlockers, PCB ara...'
            }
            className="w-full rounded-2xl bg-[var(--nvx-surface)] border border-[var(--nvx-outline)] focus:border-[var(--nvx-primary)] outline-none pl-10 pr-9 py-2.5 text-sm text-[var(--nvx-text)] placeholder:text-[var(--nvx-muted)]"
          />
          {store.searchQuery && (
            <button
              type="button"
              onClick={() => store.setSearchQuery('')}
              aria-label="Clear search"
              className="absolute right-2.5 p-1 rounded-full hover:bg-[var(--nvx-container)] text-[var(--nvx-muted)] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      <div className="px-4 pb-2.5 flex items-center gap-2 overflow-x-auto">
        {SOLUTION_CATEGORIES.map((cat) => {
          const selected = store.selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => store.setSelectedCategory(cat.id)}
              data-testid={`category_chip_${cat.id}`}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap border transition-colors cursor-pointer ${
                selected
                  ? 'bg-[var(--nvx-primary-container)] text-[var(--nvx-primary)] border-[var(--nvx-primary)]/40'
                  : 'bg-[var(--nvx-surface)] text-[var(--nvx-muted)] border-[var(--nvx-outline-variant)] hover:text-[var(--nvx-text)]'
              }`}
            >
              {getLocalized(cat.label, lang)}
            </button>
          );
        })}
      </div>
    </div>
  );

  const renderList = (isTwoPane: boolean) => {
    if (filtered.length === 0) {
      return (
        <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
          <PackageSearch className="w-14 h-14 text-[var(--nvx-muted)] mb-3" />
          <div className="text-base font-semibold text-[var(--nvx-text)]">
            {lang === 'EN' ? 'No matching Novenix solutions' : 'Eşleşen Novenix çözümü bulunamadı'}
          </div>
          <div className="text-xs text-[var(--nvx-muted)] mt-1">
            {lang === 'EN'
              ? 'Try clearing filters or searching another sector.'
              : 'Filtreleri temizleyin veya farklı bir sektör arayın.'}
          </div>
        </div>
      );
    }

    return (
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {filtered.map((solution) => (
          <SolutionCard
            key={solution.id}
            solution={solution}
            language={lang}
            isBookmarked={store.preferences.bookmarkedIds.includes(solution.id)}
            isSelected={isTwoPane && activeDetailId === solution.id}
            onBookmarkToggle={() => store.toggleBookmark(solution.id)}
            onClick={() => {
              if (isTwoPane) {
                setDesktopSelectedId(solution.id);
              } else {
                onOpenDetailMobile(solution.id);
              }
            }}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="h-full novenix-circuit-bg">
      <div className="hidden lg:flex h-full max-w-[1280px] mx-auto">
        <div className="w-[45%] h-full flex flex-col border-r border-[var(--nvx-outline-variant)]">
          {searchAndFilters}
          {renderList(true)}
        </div>
        <div className="w-[55%] h-full overflow-hidden">
          {activeDetailId && (
            <SolutionDetailScreen
              solutionId={activeDetailId}
              language={lang}
              isBookmarked={store.preferences.bookmarkedIds.includes(activeDetailId)}
              onBack={() => {}}
              onToggleBookmark={() => store.toggleBookmark(activeDetailId)}
              onRequestRfq={onRequestRfq}
              showBackButton={false}
            />
          )}
        </div>
      </div>

      <div className="flex lg:hidden flex-col h-full max-w-[840px] mx-auto">
        {searchAndFilters}
        {renderList(false)}
      </div>
    </div>
  );
}
