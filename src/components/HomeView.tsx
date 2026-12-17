import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  BookOpen,
  Compass,
  Eye,
  Flame,
  Headphones,
  Sparkles,
  Type,
} from 'lucide-react';
import { Book, BookCategory, KPopGroupProfile } from '../types/library.ts';
import { BookCard } from './BookCard.tsx';
import { KPopCornerSection } from './KPopCornerSection.tsx';
import { KoreanHeroDecor, KoreanMotifDivider, RevealSection } from './KoreanMotifs.tsx';

interface HomeViewProps {
  books: Book[];
  kpopGroups: KPopGroupProfile[];
  kpopLoading: boolean;
  favorites: string[];
  activeLoanBookIds: Set<string>;
  reducedMotion: boolean;
  onToggleReducedMotion: () => void;
  onNavigateCatalog: (category?: BookCategory | 'Semua') => void;
  onSelectBook: (book: Book) => void;
  onSelectKPopGroup: (group: KPopGroupProfile) => void;
  onReadBook: (book: Book) => void;
  onToggleFavorite: (bookId: string) => void;
}

const CATEGORIES: {
  name: BookCategory;
  koreanLabel: string;
  description: string;
  surfaceClass: string;
  borderClass: string;
}[] = [
  {
    name: 'K-Pop dan Entertainment',
    koreanLabel: 'Rak 01 · 케이팝',
    description: 'Koleksi buku musik K-Pop, sistem trainee, lightstick, K-Drama, & sinema.',
    surfaceClass: 'bg-[#EFF6FF] hover:bg-[#E0EEFF]',
    borderClass: 'border-[#BFDBFE]',
  },
  {
    name: 'Korean Food',
    koreanLabel: 'Rak 02 · 한식',
    description: 'Pustaka kuliner banchan, sejarah kimchi, bibimbap, & jajanan musiman.',
    surfaceClass: 'bg-[#F0F9FF] hover:bg-[#E0F2FE]',
    borderClass: 'border-[#BAE6FD]',
  },
  {
    name: 'Culture and Traditions',
    koreanLabel: 'Rak 03 · 전통 문화',
    description: 'Buku budaya Hanbok, arsitektur Hanok, sistem hangat ondol, & tradisi.',
    surfaceClass: 'bg-[#ECFDF5]/60 hover:bg-[#E0F7EE]',
    borderClass: 'border-[#BAE6E1]',
  },
  {
    name: 'Korean Language',
    koreanLabel: 'Rak 04 · 한국어',
    description: 'Panduan aksara Hangul Raja Sejong & kosakata harian ramah pemula.',
    surfaceClass: 'bg-[#EEF2FF] hover:bg-[#E0E7FF]',
    borderClass: 'border-[#C7D2FE]',
  },
  {
    name: 'History',
    koreanLabel: 'Rak 05 · 한국 역사',
    description: 'Ensiklopedia Tiga Kerajaan, Dinasti Goryeo & Joseon, hingga Seoul modern.',
    surfaceClass: 'bg-[#F0F7FF] hover:bg-[#E2EFFF]',
    borderClass: 'border-[#C8DDF7]',
  },
  {
    name: 'Tourism',
    koreanLabel: 'Rak 06 · 여행',
    description: 'Buku panduan wisata Seoul, Busan, & Pulau Jeju dengan rute aksesibel.',
    surfaceClass: 'bg-[#ECFEFF] hover:bg-[#CFFAFE]',
    borderClass: 'border-[#A5F3FC]',
  },
  {
    name: 'Lifestyle',
    koreanLabel: 'Rak 07 · 라이프스타일',
    description: 'Koleksi bacaan budaya kafe Korea, taman Sungai Han, & ruang baca.',
    surfaceClass: 'bg-[#F4F9FF] hover:bg-[#E5F1FF]',
    borderClass: 'border-[#CBDFF5]',
  },
  {
    name: 'Interesting Facts',
    koreanLabel: 'Rak 08 · 흥미로운 사실',
    description: 'Kompendium fakta unik marga populer, teknologi kota, & kebiasaan harian.',
    surfaceClass: 'bg-[#E8F4FD] hover:bg-[#D5ECFC]',
    borderClass: 'border-[#B6DDF7]',
  },
];

export function HomeView({
  books,
  kpopGroups,
  kpopLoading,
  favorites,
  activeLoanBookIds,
  reducedMotion,
  onToggleReducedMotion,
  onNavigateCatalog,
  onSelectBook,
  onSelectKPopGroup,
  onReadBook,
  onToggleFavorite,
}: HomeViewProps) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const popularBooks = [...books].sort((a, b) => b.readCount - a.readCount).slice(0, 4);
  const quickFacts = books
    .flatMap((book) =>
      book.funFacts.slice(0, 1).map((fact) => ({
        book,
        fact,
      }))
    )
    .slice(0, 4);

  const totalAvailableCopies = books.reduce((sum, b) => sum + b.availableCopies, 0);
  const totalReads = books.reduce((sum, b) => sum + b.readCount, 0);

  return (
    <div>
      {/* Cheerful Blue-Themed Digital Library Hero */}
      <section className="mx-auto max-w-6xl px-4 pt-10 pb-8 sm:px-6 lg:pt-14">
        <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#0369A1]">
                <Compass className="h-4 w-4 text-[#0EA5E9]" aria-hidden="true" />
                <span>Perpustakaan Digital Korea Selatan · SENA LIBRARY</span>
              </div>

              <button
                type="button"
                onClick={onToggleReducedMotion}
                aria-pressed={reducedMotion}
                title="Aktifkan atau kurangi animasi agar sesuai kenyamanan mata Anda"
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  reducedMotion
                    ? 'border-[#0284C7] bg-[#102A43] text-white'
                    : 'border-[#BAE6FD] bg-white text-[#0369A1] hover:bg-[#E0F2FE]'
                }`}
              >
                <Sparkles className="h-3.5 w-3.5 text-[#0EA5E9]" aria-hidden="true" />
                <span>{reducedMotion ? 'Animasi Dikurangi' : 'Animasi Aktif'}</span>
              </button>
            </div>

            <h1 className="mt-3 font-editorial text-4xl font-bold leading-[1.15] tracking-tight text-[#102A43] text-balance sm:text-5xl">
              Pinjam dan baca koleksi buku digital Korea Selatan dengan nyaman.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#334E68] sm:text-lg">
              Jelajahi rak e-book budaya, panduan bahasa Hangul, sejarah Joseon, kuliner banchan,
              hingga seri monograf K-Pop Corner dengan fitur peminjaman digital dan ruang baca
              ramah semua kalangan.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <motion.button
                type="button"
                whileHover={reducedMotion ? undefined : { y: -2 }}
                whileTap={reducedMotion ? undefined : { scale: 0.98 }}
                onClick={() => onNavigateCatalog('Semua')}
                className="inline-flex items-center gap-2 rounded-xl bg-[#102A43] px-6 py-3.5 text-base font-semibold text-white shadow-xs transition-colors duration-200 hover:bg-[#1E4068] whitespace-nowrap cursor-pointer"
              >
                <span>Buka Katalog Buku</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </motion.button>

              {popularBooks[0] && (
                <motion.button
                  type="button"
                  whileHover={reducedMotion ? undefined : { y: -2 }}
                  whileTap={reducedMotion ? undefined : { scale: 0.98 }}
                  onClick={() => onSelectBook(popularBooks[0])}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#7DD3FC] bg-[#E0F2FE] px-5 py-3.5 text-base font-semibold text-[#0C4A6E] transition-colors duration-200 hover:bg-[#BAE6FD] whitespace-nowrap cursor-pointer"
                >
                  <BookOpen className="h-4 w-4 text-[#0284C7]" aria-hidden="true" />
                  <span>Baca Koleksi Pilihan</span>
                </motion.button>
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative h-full min-h-[290px] overflow-hidden rounded-3xl border border-[#CBE0F5] bg-[#E0F2FE] shadow-sm">
              {!heroImgFailed ? (
                <img
                  src="/src/assets/images/hero_korea_sena_1797462310211.jpg"
                  alt="Ruang baca perpustakaan digital SENA LIBRARY dengan pemandangan Menara Seoul"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full min-h-[300px] flex-col justify-end bg-gradient-to-br from-[#E0F2FE] via-[#BAE6FD] to-[#102A43] p-8 text-white">
                  <p className="font-editorial text-2xl font-bold">
                    Perpustakaan Digital Korea Selatan
                  </p>
                  <p className="mt-2 text-sm text-[#E0F2FE]">
                    Katalog e-book, peminjaman digital, dan monograf K-Pop dalam satu perpustakaan.
                  </p>
                </div>
              )}

              <KoreanHeroDecor reducedMotion={reducedMotion} />
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Library Operational Strip */}
        <RevealSection className="mt-10">
          <div className="grid grid-cols-2 divide-y divide-[#D4E4F4] rounded-2xl border border-[#D4E4F4] bg-white sm:grid-cols-4 sm:divide-x sm:divide-y-0">
            <div className="p-5">
              <p className="text-xs font-semibold text-[#486581]">Judul Buku Digital</p>
              <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-[#102A43]">
                {books.length}
              </p>
            </div>
            <div className="p-5">
              <p className="text-xs font-semibold text-[#486581]">Eksemplar Tersedia</p>
              <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-[#0284C7]">
                {totalAvailableCopies}
              </p>
            </div>
            <div className="p-5">
              <p className="text-xs font-semibold text-[#486581]">Volume K-Pop Corner</p>
              <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-[#102A43]">
                {kpopGroups.length}
              </p>
            </div>
            <div className="p-5">
              <p className="text-xs font-semibold text-[#486581]">Total Pembacaan</p>
              <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-[#0284C7]">
                {totalReads}
              </p>
            </div>
          </div>
        </RevealSection>
      </section>

      {/* K-Pop Corner Bookshelf Carousel */}
      <KPopCornerSection
        groups={kpopGroups}
        loading={kpopLoading}
        reducedMotion={reducedMotion}
        onSelectGroup={onSelectKPopGroup}
      />

      {/* 8 Rak Kategori Koleksi */}
      <RevealSection>
        <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="flex flex-col justify-between gap-3 border-b border-[#D4E4F4] pb-4 sm:flex-row sm:items-end">
            <div>
              <KoreanMotifDivider reducedMotion={reducedMotion} />
              <h2 className="mt-1 font-editorial text-2xl font-bold text-[#102A43] sm:text-3xl">
                8 Rak Kategori Koleksi Korea
              </h2>
              <p className="mt-1 text-sm text-[#486581]">
                Pilih rak buku sesuai minat bacaanmu: musik K-Pop, kuliner, bahasa Hangul, hingga
                sejarah.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigateCatalog('Semua')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0369A1] hover:underline whitespace-nowrap cursor-pointer"
            >
              <span>Lihat seluruh katalog</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CATEGORIES.map((cat, idx) => {
              const count = books.filter((b) => b.category === cat.name).length;
              return (
                <motion.button
                  key={cat.name}
                  type="button"
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.2) }}
                  whileHover={reducedMotion ? undefined : { y: -4 }}
                  whileTap={reducedMotion ? undefined : { scale: 0.99 }}
                  onClick={() => onNavigateCatalog(cat.name)}
                  className={`group flex flex-col justify-between rounded-2xl border p-5 text-left transition-colors duration-200 cursor-pointer ${cat.surfaceClass} ${cat.borderClass}`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs font-medium text-[#0369A1]">
                      <span>{cat.koreanLabel}</span>
                      <span className="font-mono tabular-nums text-[#486581]">{count} buku</span>
                    </div>
                    <h3 className="mt-2 font-editorial text-lg font-bold text-[#102A43] group-hover:text-[#0284C7]">
                      {cat.name}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#334E68]">
                      {cat.description}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </section>
      </RevealSection>

      {/* Koleksi Buku Populer */}
      <RevealSection>
        <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
          <div className="flex flex-col justify-between gap-3 border-b border-[#D4E4F4] pb-4 sm:flex-row sm:items-end">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#0369A1]">
                <Flame className="h-3.5 w-3.5 text-[#0EA5E9]" aria-hidden="true" />
                <span>Pilihan Pustakawan</span>
              </div>
              <h2 className="mt-1 font-editorial text-2xl font-bold text-[#102A43] sm:text-3xl">
                Koleksi Buku Digital Populer
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigateCatalog('Semua')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0369A1] hover:underline whitespace-nowrap cursor-pointer"
            >
              <span>Buka seluruh katalog</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {popularBooks.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                isFavorite={favorites.includes(book.id)}
                isBorrowedByUser={activeLoanBookIds.has(book.id)}
                onSelectBook={onSelectBook}
                onReadBook={onReadBook}
                onToggleFavorite={onToggleFavorite}
              />
            ))}
          </div>
        </section>
      </RevealSection>

      {/* Catatan Fakta dari Koleksi Buku */}
      <RevealSection>
        <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <div className="rounded-3xl border border-[#BAE6FD] bg-gradient-to-br from-[#E0F2FE] via-[#F0F9FF] to-[#FFFFFF] p-6 sm:p-10">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0369A1]">
                  <Sparkles className="h-4 w-4 text-[#0284C7]" aria-hidden="true" />
                  <span>Kutipan Pustaka</span>
                </div>
                <h2 className="mt-1 font-editorial text-2xl font-bold text-[#102A43] sm:text-3xl">
                  Fakta Menarik dari Rak Buku Korea Selatan
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigateCatalog('Interesting Facts')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0369A1] hover:underline whitespace-nowrap cursor-pointer"
              >
                <span>Buka rak fakta unik</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {quickFacts.map(({ book, fact }, idx) => (
                <motion.div
                  key={`${book.id}-${idx}`}
                  whileHover={reducedMotion ? undefined : { y: -3 }}
                  transition={{ duration: 0.2 }}
                  className="flex flex-col justify-between rounded-2xl border border-[#D4E4F4] bg-white p-5 transition-shadow hover:border-[#7DD3FC] hover:shadow-xs"
                >
                  <div>
                    <p className="text-xs font-semibold text-[#0369A1]">
                      {book.category} · {book.isbn}
                    </p>
                    <p className="mt-2 text-base leading-relaxed text-[#102A43]">{fact}</p>
                  </div>
                  <div className="mt-4 border-t border-[#E6F0FA] pt-3">
                    <button
                      type="button"
                      onClick={() => onSelectBook(book)}
                      className="text-sm font-semibold text-[#0284C7] hover:underline cursor-pointer text-left"
                    >
                      Buka buku: {book.title}
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </RevealSection>

      {/* Fitur Aksesibilitas Ramah Semua Kalangan */}
      <RevealSection>
        <section className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
          <div className="rounded-3xl border border-[#CBDDF0] bg-[#102A43] p-6 text-white sm:p-10">
            <div className="max-w-2xl">
              <h2 className="font-editorial text-2xl font-bold text-white sm:text-3xl text-balance">
                Ruang baca digital yang nyaman dan ramah untuk semua kalangan
              </h2>
              <p className="mt-2 text-base text-[#BCE3FA]">
                Pelajar, penggemar K-Pop, keluarga, hingga pembaca dengan kebutuhan akses khusus
                dapat mengatur ukuran huruf, tema bacaan, dan suara pembaca di Digital Reader.
              </p>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
              <div className="rounded-2xl border border-[#244A6E] bg-[#173859] p-5">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0EA5E9]/20 text-[#7DD3FC]">
                  <Type className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-3 text-base font-bold text-white">
                  Huruf Besar & Ramah Disleksia
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#CBE4F7]">
                  Atur ukuran teks hingga 26px, jarak baris lega, dan huruf sans-serif yang jelas
                  terbaca.
                </p>
              </div>

              <div className="rounded-2xl border border-[#244A6E] bg-[#173859] p-5">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0EA5E9]/20 text-[#7DD3FC]">
                  <Eye className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-3 text-base font-bold text-white">
                  Nuansa Biru & Kurangi Animasi
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#CBE4F7]">
                  Pilih tema Biru Muda Cerah, Putih, atau Navy Malam serta opsi kurangi animasi
                  instan sesuai kenyamanan Anda.
                </p>
              </div>

              <div className="rounded-2xl border border-[#244A6E] bg-[#173859] p-5">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0EA5E9]/20 text-[#7DD3FC]">
                  <Headphones className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-3 text-base font-bold text-white">Buku Suara Digital</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#CBE4F7]">
                  Dukungan suara pembaca langsung per bab di peramban untuk belajar lebih santai.
                </p>
              </div>
            </div>
          </div>
        </section>
      </RevealSection>
    </div>
  );
}
