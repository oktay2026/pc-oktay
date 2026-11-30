import { ArrowRight, Bookmark, Factory, Globe, Wrench } from 'lucide-react';
import { NOVENIX_CAPABILITIES, NOVENIX_SOLUTIONS } from '../data/novenixRepository';
import { SectionHeader, SolutionIconGlyph } from '../components/NovenixComponents';
import type { NovenixStore } from '../store/useNovenixStore';
import { getLocalized } from '../types/novenix';

export function HomeScreen({
  store,
  onOpenSolutions,
  onOpenSolutionDetail,
  onOpenRfq,
  onOpenWebPortal,
}: {
  store: NovenixStore;
  onOpenSolutions: () => void;
  onOpenSolutionDetail: (id: string) => void;
  onOpenRfq: () => void;
  onOpenWebPortal: () => void;
}) {
  const lang = store.language;
  const flagships = NOVENIX_SOLUTIONS.filter((s) => s.isFlagship);

  return (
    <div className="h-full overflow-y-auto novenix-circuit-bg">
      <div className="max-w-[1120px] mx-auto px-4 md:px-6 py-4 md:py-5 space-y-6">
        <div className="relative rounded-[22px] overflow-hidden border border-[var(--nvx-outline)] bg-[var(--nvx-container)]">
          <img
            src="/assets/images/img_hero_lab.jpg"
            alt="Novenix Electronic R&D Laboratory PCB"
            className="w-full h-[260px] object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(to bottom, rgba(7,13,25,0.80), rgba(7,13,25,0.60), rgba(7,13,25,0.93))',
            }}
          />
          <div className="absolute inset-0 p-5 md:p-6 flex flex-col justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#003B33]/90 border border-[#00E5C3]/50 px-3 py-1">
                <Factory className="w-3.5 h-3.5 text-[#00E5C3]" />
                <span className="font-mono-tech text-[11px] font-medium text-[#00E5C3]">
                  {lang === 'EN' ? 'ATAŞEHİR, ISTANBUL • R&D LAB' : 'ATAŞEHİR, İSTANBUL • AR-GE LAB'}
                </span>
              </span>
            </div>

            <div>
              <h1 className="font-display text-2xl md:text-[28px] font-bold text-white leading-tight">
                {lang === 'EN' ? 'From Idea to Certified Hardware' : 'Fikirden Sertifikalı Donanıma'}
              </h1>
              <p className="text-sm text-[#CBD5E1] mt-1.5 max-w-2xl line-clamp-2">
                {lang === 'EN'
                  ? 'Defense, aviation, smart lockers, biomedical systems, and turnkey PCB/IoT engineering.'
                  : 'Savunma, havacılık, akıllı kargo dolapları, biyomedikal sistemler ve anahtar teslim PCB/IoT.'}
              </p>

              <div className="flex flex-wrap sm:flex-nowrap gap-2.5 mt-4 max-w-md">
                <button
                  type="button"
                  onClick={onOpenSolutions}
                  data-testid="hero_explore_button"
                  className="flex-1 min-w-[140px] h-10 rounded-xl bg-[#00E5C3] text-[#00201B] font-semibold text-sm hover:opacity-90 transition-opacity cursor-pointer"
                >
                  {lang === 'EN' ? 'Solutions' : 'Çözümler'}
                </button>
                <button
                  type="button"
                  onClick={onOpenRfq}
                  data-testid="hero_rfq_button"
                  className="flex-1 min-w-[140px] h-10 rounded-xl border border-[#38BDF8] text-[#38BDF8] font-semibold text-sm flex items-center justify-center gap-1.5 hover:bg-[#38BDF8]/10 transition-colors cursor-pointer"
                >
                  <Wrench className="w-4 h-4" />
                  <span>{lang === 'EN' ? 'Start RFQ' : 'Teklif Al'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenWebPortal}
          data-testid="home_web_portal_banner"
          className="w-full text-left rounded-2xl bg-[var(--nvx-secondary-container)]/60 border border-[var(--nvx-secondary)]/40 hover:border-[var(--nvx-secondary)] px-4 py-3.5 flex items-center justify-between gap-3 transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-full bg-[var(--nvx-secondary)]/20 text-[var(--nvx-secondary)] flex items-center justify-center shrink-0">
              <Globe className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="text-sm font-semibold text-[var(--nvx-text)] truncate">
                {lang === 'EN' ? 'Live Portal: novenix.tech' : 'Canlı Web Portalı: novenix.tech'}
              </div>
              <div className="text-xs text-[var(--nvx-muted)] truncate">
                {lang === 'EN'
                  ? 'Browse the official website inside the app'
                  : 'Resmi web sitesini uygulama içinden görüntüleyin'}
              </div>
            </div>
          </div>
          <ArrowRight className="w-5 h-5 text-[var(--nvx-secondary)] shrink-0" />
        </button>

        <section className="space-y-3">
          <SectionHeader
            title={lang === 'EN' ? 'Flagship Hardware & Systems' : 'Öne Çıkan Sistemler'}
            actionLabel={lang === 'EN' ? 'View all' : 'Tümü'}
            onAction={onOpenSolutions}
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {flagships.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onOpenSolutionDetail(item.id)}
                data-testid={`flagship_card_${item.id}`}
                className="text-left rounded-2xl overflow-hidden bg-[var(--nvx-container)] border border-[var(--nvx-outline-variant)] hover:border-[var(--nvx-primary)] transition-colors cursor-pointer flex flex-col"
              >
                {item.imageUrl ? (
                  <img
                    src={item.imageUrl}
                    alt={getLocalized(item.title, lang)}
                    className="w-full h-[140px] object-cover"
                  />
                ) : (
                  <div className="w-full h-[140px] bg-gradient-to-br from-[var(--nvx-primary-container)] to-[var(--nvx-secondary-container)] flex items-center justify-center">
                    <SolutionIconGlyph
                      icon={item.icon}
                      className="w-12 h-12 text-[var(--nvx-primary)]"
                    />
                  </div>
                )}
                <div className="p-3.5 flex-1">
                  <div className="font-mono-tech text-[11px] font-medium text-[var(--nvx-primary)]">
                    {item.code}
                  </div>
                  <div className="text-base font-semibold text-[var(--nvx-text)] mt-1 truncate">
                    {getLocalized(item.title, lang)}
                  </div>
                  <div className="text-xs text-[var(--nvx-muted)] mt-1 line-clamp-2">
                    {getLocalized(item.subtitle, lang)}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>

        <section className="space-y-3">
          <SectionHeader
            title={lang === 'EN' ? 'End-to-End R&D Capabilities' : 'Uçtan Uca Ar-Ge Yetenekleri'}
          />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {NOVENIX_CAPABILITIES.map((cap) => (
              <div
                key={cap.id}
                className="rounded-2xl bg-[var(--nvx-container)] border border-[var(--nvx-outline-variant)] p-3.5"
              >
                <div className="w-9 h-9 rounded-[10px] bg-[var(--nvx-primary-container)] text-[var(--nvx-primary)] flex items-center justify-center">
                  <SolutionIconGlyph icon={cap.icon} className="w-5 h-5" />
                </div>
                <div className="text-sm font-bold text-[var(--nvx-text)] mt-2.5 truncate">
                  {getLocalized(cap.title, lang)}
                </div>
                <p className="text-xs text-[var(--nvx-muted)] mt-1 line-clamp-3 leading-relaxed">
                  {getLocalized(cap.description, lang)}
                </p>
              </div>
            ))}
          </div>
        </section>

        {store.bookmarkedSolutions.length > 0 && (
          <section className="space-y-3 pb-2">
            <SectionHeader
              title={lang === 'EN' ? 'Saved Solutions' : 'Kaydedilen Çözümler'}
            />
            <div className="space-y-2">
              {store.bookmarkedSolutions.map((saved) => (
                <button
                  key={saved.id}
                  type="button"
                  onClick={() => onOpenSolutionDetail(saved.id)}
                  className="w-full text-left rounded-2xl bg-[var(--nvx-container)] border border-[var(--nvx-outline-variant)] hover:border-[var(--nvx-primary)] px-4 py-3.5 flex items-center justify-between gap-3 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Bookmark className="w-5 h-5 fill-[var(--nvx-tertiary)] text-[var(--nvx-tertiary)] shrink-0" />
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-[var(--nvx-text)] truncate">
                        {getLocalized(saved.title, lang)}
                      </div>
                      <div className="font-mono-tech text-[11px] text-[var(--nvx-primary)]">
                        {saved.code}
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-[var(--nvx-muted)] shrink-0" />
                </button>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
