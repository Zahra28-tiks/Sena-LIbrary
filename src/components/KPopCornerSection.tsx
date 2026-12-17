import { KeyboardEvent, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, BookOpen, ChevronLeft, ChevronRight, Disc3, Sparkles } from 'lucide-react';
import { KPopGroupProfile } from '../types/library.ts';

interface KPopCornerSectionProps {
  groups: KPopGroupProfile[];
  loading: boolean;
  reducedMotion: boolean;
  onSelectGroup: (group: KPopGroupProfile) => void;
}

export function KPopCornerSection({
  groups,
  loading,
  reducedMotion,
  onSelectGroup,
}: KPopCornerSectionProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollByDirection = (direction: 'left' | 'right') => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(260, Math.round(el.clientWidth * 0.72));
    el.scrollBy({
      left: direction === 'left' ? -step : step,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  };

  const scrollToCard = (index: number) => {
    setActiveIndex(index);
    const el = trackRef.current;
    if (!el) return;
    const card = el.children[index] as HTMLElement | undefined;
    if (card) {
      card.scrollIntoView({
        behavior: reducedMotion ? 'auto' : 'smooth',
        inline: 'start',
        block: 'nearest',
      });
    }
  };

  const handleTrackScroll = () => {
    const el = trackRef.current;
    if (!el || groups.length === 0) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) return;
    const ratio = el.scrollLeft / maxScroll;
    const estimated = Math.round(ratio * (groups.length - 1));
    if (estimated !== activeIndex && estimated >= 0 && estimated < groups.length) {
      setActiveIndex(estimated);
    }
  };

  const handleTrackKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      scrollByDirection('right');
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      scrollByDirection('left');
    }
  };

  return (
    <section
      aria-labelledby="kpop-corner-heading"
      className="mx-auto max-w-6xl px-4 py-10 sm:px-6"
    >
      <div className="relative overflow-hidden rounded-3xl border border-[#BAE6FD] bg-gradient-to-br from-[#EFF7FF] via-[#F7FBFF] to-[#E0F2FE] p-6 sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -right-20 h-60 w-60 rounded-full bg-[#38BDF8]/15 blur-2xl"
        />

        {/* Header Row */}
        <div className="relative flex flex-col justify-between gap-4 border-b border-[#CBE0F5] pb-5 md:flex-row md:items-end">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0369A1]">
              <motion.span
                animate={reducedMotion ? undefined : { rotate: [0, 15, -10, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="inline-flex"
              >
                <Sparkles className="h-4 w-4 text-[#0284C7]" aria-hidden="true" />
              </motion.span>
              <span>케이팝 코너 · Rak Buku Monograf & Diskografi K-Pop</span>
            </div>
            <h2
              id="kpop-corner-heading"
              className="mt-1.5 font-editorial text-2xl font-bold text-[#102A43] sm:text-3xl text-balance"
            >
              K-Pop Corner: Seri Buku Profil Grup
            </h2>
            <p className="mt-1 max-w-2xl text-sm leading-relaxed text-[#334E68]">
              Koleksi buku digital monograf grup K-Pop populer—lengkap dengan daftar isi bab
              perjalanan karier, katalog diskografi, fakta menarik, dan daftar pustaka.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollByDirection('left')}
              aria-label="Geser rak K-Pop Corner ke kiri"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#BAE6FD] bg-white text-[#102A43] shadow-xs transition-colors hover:bg-[#E0F2FE] hover:text-[#0284C7] cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollByDirection('right')}
              aria-label="Geser rak K-Pop Corner ke kanan"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#BAE6FD] bg-white text-[#102A43] shadow-xs transition-colors hover:bg-[#E0F2FE] hover:text-[#0284C7] cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Quick Group Jump Tabs */}
        {groups.length > 0 && (
          <div
            className="relative mt-4 flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Pilih volume buku grup K-Pop"
          >
            {groups.map((group, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={group.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => scrollToCard(idx)}
                  className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                    isSelected
                      ? 'bg-[#102A43] text-white shadow-xs'
                      : 'border border-[#CBE0F5] bg-white/85 text-[#334E68] hover:border-[#0284C7] hover:text-[#0369A1]'
                  }`}
                >
                  Vol. 0{idx + 1} · {group.name}
                </button>
              );
            })}
          </div>
        )}

        {/* Horizontal Bookshelf Carousel Track */}
        {loading ? (
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className="h-96 animate-pulse rounded-2xl border border-[#D4E4F4] bg-white/70"
              />
            ))}
          </div>
        ) : (
          <div
            ref={trackRef}
            tabIndex={0}
            role="region"
            aria-label="Rak buku K-Pop Corner. Gunakan tombol panah kiri dan kanan untuk menjelajah."
            onScroll={handleTrackScroll}
            onKeyDown={handleTrackKeyDown}
            className="mt-6 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-3 scroll-smooth focus-visible:rounded-2xl"
          >
            {groups.map((group, idx) => {
              const imgFailed = Boolean(failedImages[group.id]);
              return (
                <motion.article
                  key={group.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: Math.min(idx * 0.05, 0.25) }}
                  whileHover={reducedMotion ? undefined : { y: -6 }}
                  whileTap={reducedMotion ? undefined : { scale: 0.99 }}
                  className="group flex w-[258px] shrink-0 snap-start flex-col justify-between rounded-2xl border border-[#CBE0F5] bg-white p-4 shadow-xs transition-shadow duration-200 hover:border-[#0284C7] hover:shadow-lg sm:w-[272px]"
                >
                  <div>
                    {/* Upright Book Cover with Spine Edge */}
                    <button
                      type="button"
                      onClick={() => onSelectGroup(group)}
                      aria-label={`Buka buku monograf ${group.name}`}
                      className="relative mx-auto block w-full max-w-[205px] overflow-hidden rounded-r-xl rounded-l-sm border border-[#C5DCF2] text-left shadow-[2px_4px_12px_rgba(16,42,67,0.08)] cursor-pointer"
                    >
                      {!imgFailed ? (
                        <img
                          src={group.imageUrl}
                          alt={`Sampul buku monograf ${group.name} di SENA LIBRARY`}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [group.id]: true }))
                          }
                          className="aspect-[3/4] w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                        />
                      ) : (
                        <div
                          className={`flex aspect-[3/4] w-full flex-col justify-end bg-gradient-to-br p-4 text-white ${group.accentGradient}`}
                        >
                          <Disc3 className="mb-2 h-7 w-7 opacity-90" aria-hidden="true" />
                          <p className="font-editorial text-xl font-bold">{group.name}</p>
                          <p className="text-xs text-[#E0F2FE]">{group.koreanName}</p>
                        </div>
                      )}

                      {/* Book Spine Highlight */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-[#102A43]/30 via-white/25 to-transparent"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 left-2.5 w-px bg-[#102A43]/15"
                      />
                    </button>

                    {/* Unboxed Library Volume Metadata */}
                    <div className="mt-3.5 flex flex-wrap items-center gap-x-1.5 text-xs font-medium text-[#0369A1]">
                      <span className="font-mono tabular-nums">Seri Vol. 0{idx + 1}</span>
                      <span aria-hidden="true" className="text-[#829AB1]">·</span>
                      <span className="text-[#486581]">Debut {group.debutYear}</span>
                    </div>

                    <h3 className="mt-1 font-editorial text-xl font-bold text-[#102A43]">
                      <button
                        type="button"
                        onClick={() => onSelectGroup(group)}
                        className="text-left hover:text-[#0284C7] hover:underline cursor-pointer"
                      >
                        {group.name}
                      </button>
                    </h3>
                    <p className="text-xs font-semibold text-[#0284C7] truncate">
                      {group.koreanName}
                    </p>

                    <p className="mt-2 text-sm leading-relaxed text-[#334E68] line-clamp-2">
                      {group.tagline}
                    </p>
                  </div>

                  <div className="mt-4 border-t border-[#E6F0FA] pt-3.5">
                    <div className="mb-3 flex items-center justify-between text-xs text-[#486581]">
                      <span className="truncate">Fandom: {group.fandomName}</span>
                      <span className="font-mono tabular-nums shrink-0 font-semibold text-[#102A43]">
                        {group.discography.length} album
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectGroup(group)}
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#102A43] px-4 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#0284C7] whitespace-nowrap cursor-pointer"
                    >
                      <BookOpen className="h-4 w-4" aria-hidden="true" />
                      <span>Buka Buku Profil</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
