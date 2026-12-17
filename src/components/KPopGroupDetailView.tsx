import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Compass,
  Disc3,
  ExternalLink,
  ListOrdered,
  Music2,
  Sparkles,
} from 'lucide-react';
import { Book, KPopGroupProfile } from '../types/library.ts';
import { BookCard } from './BookCard.tsx';

interface KPopGroupDetailViewProps {
  group: KPopGroupProfile;
  allGroups: KPopGroupProfile[];
  relatedBooks: Book[];
  favorites: string[];
  activeLoanBookIds: Set<string>;
  reducedMotion: boolean;
  onBack: () => void;
  onSelectGroup: (group: KPopGroupProfile) => void;
  onExploreKPopCatalog: () => void;
  onReadAsBook: (syntheticBook: Book, chapterIndex?: number) => void;
  onSelectBook: (book: Book) => void;
  onReadBook: (book: Book) => void;
  onToggleFavorite: (bookId: string) => void;
}

function isSafeExternalUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function buildReadableGroupDossier(group: KPopGroupProfile, volumeNumber: number): Book {
  return {
    id: group.id,
    title: `Seri Monograf K-Pop Vol. 0${volumeNumber}: ${group.name}`,
    author: 'SENA Music Press',
    category: 'K-Pop dan Entertainment',
    contentType: 'Monograf',
    koreanName: group.koreanName,
    year: group.debutYear,
    isbn: `KPOP-VOL-0${volumeNumber}`,
    publisher: 'SENA LIBRARY · K-Pop Corner',
    language: 'Bahasa Indonesia',
    pages: 32,
    totalCopies: 99,
    availableCopies: 99,
    coverUrl: group.imageUrl,
    coverTone: 'navy-sky',
    accessibilityFeatures: ['Teks Besar', 'Struktur Bab Jelas', 'Ramah Disleksia'],
    synopsis: group.summary,
    profileFacts: group.profileFacts,
    funFacts: group.funFacts,
    sources: group.sources,
    featured: true,
    readCount: 0,
    createdAt: new Date().toISOString(),
    chapters: [
      {
        id: `${group.id}-ch1`,
        title: `Bab 1: Profil & Identitas ${group.name}`,
        estimatedMinutes: 3,
        paragraphs: [
          group.summary,
          `Grup ini debut pada ${group.debutDate} di bawah naungan ${group.agency} dengan nama penggemar resmi ${group.fandomName}. Formasi mereka terdiri dari ${group.memberCount}.`,
        ],
      },
      {
        id: `${group.id}-ch2`,
        title: 'Bab 2: Perjalanan Karier',
        estimatedMinutes: 4,
        paragraphs: group.careerJourney.map(
          (step) => `${step.year} — ${step.title}: ${step.description}`
        ),
      },
      {
        id: `${group.id}-ch3`,
        title: 'Bab 3: Katalog Diskografi Pilihan',
        estimatedMinutes: 4,
        paragraphs: group.discography.map(
          (album) =>
            `${album.year} · ${album.title} (${album.releaseType}) — Lagu unggulan: "${album.highlightTrack}". ${album.note}`
        ),
      },
      {
        id: `${group.id}-ch4`,
        title: 'Bab 4: Catatan Fakta Unik & Pustaka',
        estimatedMinutes: 3,
        paragraphs: group.funFacts.map((fact, idx) => `Catatan Fakta ${idx + 1}: ${fact}`),
      },
    ],
  };
}

export function KPopGroupDetailView({
  group,
  allGroups,
  relatedBooks,
  favorites,
  activeLoanBookIds,
  reducedMotion,
  onBack,
  onSelectGroup,
  onExploreKPopCatalog,
  onReadAsBook,
  onSelectBook,
  onReadBook,
  onToggleFavorite,
}: KPopGroupDetailViewProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const volumeIndex = Math.max(
    1,
    allGroups.findIndex((g) => g.id === group.id) + 1
  );
  const readableBook = buildReadableGroupDossier(group, volumeIndex);
  const otherGroups = allGroups.filter((g) => g.id !== group.id);

  return (
    <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm font-semibold text-[#486581] hover:text-[#0284C7] cursor-pointer"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Kembali ke Rak K-Pop Corner</span>
      </button>

      {/* Main Digital Monograph Catalog Record */}
      <motion.article
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="mt-6 rounded-3xl border border-[#CBE0F5] bg-white p-6 sm:p-8 shadow-xs"
      >
        <div className="grid gap-8 md:grid-cols-12">
          {/* Left Upright Book Cover & Catalog Card */}
          <div className="md:col-span-4">
            {!imgFailed ? (
              <div className="relative mx-auto w-full max-w-[260px] overflow-hidden rounded-r-xl rounded-l-sm border border-[#C5DCF2] bg-[#E0F2FE] shadow-[2px_4px_12px_rgba(16,42,67,0.08)]">
                <img
                  src={group.imageUrl}
                  alt={`Sampul buku monograf ${group.name} di SENA LIBRARY`}
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="aspect-[3/4] w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-[#102A43]/30 via-white/25 to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-2.5 w-px bg-[#102A43]/15"
                />
              </div>
            ) : (
              <div
                className={`mx-auto flex aspect-[3/4] w-full max-w-[260px] flex-col justify-end rounded-r-xl rounded-l-sm bg-gradient-to-br p-6 text-white ${group.accentGradient}`}
              >
                <Disc3 className="mb-2 h-8 w-8" aria-hidden="true" />
                <p className="font-editorial text-2xl font-bold">{group.name}</p>
                <p className="text-sm text-[#E0F2FE]">{group.koreanName}</p>
              </div>
            )}

            <dl className="mt-5 divide-y divide-[#E6F0FA] rounded-2xl border border-[#D4E4F4] bg-[#F4F9FF] px-4 text-xs">
              <div className="flex items-center justify-between py-2.5">
                <dt className="text-[#486581]">Jenis Koleksi</dt>
                <dd className="font-semibold text-[#102A43]">Monograf Musik</dd>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <dt className="text-[#486581]">No. Panggil</dt>
                <dd className="font-mono font-semibold text-[#102A43]">
                  KPOP-VOL-0{volumeIndex}
                </dd>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <dt className="text-[#486581]">Penerbit</dt>
                <dd className="font-medium text-[#102A43]">SENA Music Press</dd>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <dt className="text-[#486581]">Tahun Debut</dt>
                <dd className="font-mono font-semibold tabular-nums text-[#0369A1]">
                  {group.debutYear}
                </dd>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <dt className="text-[#486581]">Fandom Resmi</dt>
                <dd className="font-semibold text-[#0369A1]">{group.fandomName}</dd>
              </div>
            </dl>
          </div>

          {/* Right Header, Actions & Book Synopsis */}
          <div className="md:col-span-8">
            <p className="text-sm font-semibold text-[#0369A1]">
              K-Pop Corner <span aria-hidden="true">·</span> Seri Monograf Vol. 0{volumeIndex}{' '}
              <span aria-hidden="true">·</span>{' '}
              <span className="font-mono tabular-nums">{group.debutDate}</span>
            </p>
            <h1 className="mt-2 font-editorial text-3xl font-bold leading-tight text-[#102A43] sm:text-4xl text-balance">
              {group.name}
            </h1>
            <p className="mt-1 text-base font-semibold text-[#0284C7]">{group.koreanName}</p>
            <p className="mt-1.5 text-sm font-medium text-[#334E68]">{group.tagline}</p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onReadAsBook(readableBook, 0)}
                className="inline-flex items-center gap-2 rounded-xl bg-[#102A43] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1E4068] whitespace-nowrap cursor-pointer"
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span>Baca E-Book di Reader</span>
              </button>

              <button
                type="button"
                onClick={onExploreKPopCatalog}
                className="inline-flex items-center gap-2 rounded-xl border border-[#BAE6FD] bg-[#E0F2FE] px-5 py-3 text-sm font-semibold text-[#0369A1] transition-colors hover:bg-[#BAE6FD] whitespace-nowrap cursor-pointer"
              >
                <Compass className="h-4 w-4 text-[#0284C7]" aria-hidden="true" />
                <span>Lihat Rak K-Pop di Katalog</span>
              </button>
            </div>

            <div className="mt-7 border-t border-[#E6F0FA] pt-5">
              <h2 className="text-base font-bold text-[#102A43]">Sinopsis Monograf</h2>
              <p className="mt-2 text-base leading-relaxed text-[#334E68]">{group.summary}</p>
            </div>
          </div>
        </div>

        {/* Table of Contents -> Jump straight to Digital Reader */}
        <div className="mt-10 border-t border-[#E6F0FA] pt-8">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2 text-[#0369A1]">
              <ListOrdered className="h-5 w-5 text-[#0284C7]" aria-hidden="true" />
              <h2 className="font-editorial text-2xl font-bold text-[#102A43]">
                Daftar Isi E-Book ({readableBook.chapters.length} Bab)
              </h2>
            </div>
            <p className="text-xs text-[#486581]">
              Klik bab untuk membaca dalam mode fokus Digital Reader.
            </p>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {readableBook.chapters.map((chapter, idx) => (
              <button
                key={chapter.id}
                type="button"
                onClick={() => onReadAsBook(readableBook, idx)}
                className="flex items-center justify-between gap-3 rounded-2xl border border-[#CBE0F5] bg-[#F9FCFF] p-4 text-left transition-colors hover:border-[#0284C7] hover:bg-[#E0F2FE]/50 cursor-pointer"
              >
                <div className="min-w-0">
                  <p className="font-mono text-xs font-semibold tabular-nums text-[#0369A1]">
                    Bab 0{idx + 1} · {chapter.estimatedMinutes} menit
                  </p>
                  <p className="mt-0.5 truncate text-sm font-bold text-[#102A43]">
                    {chapter.title.replace(/^Bab \d+:\s*/, '')}
                  </p>
                </div>
                <BookOpen className="h-4 w-4 shrink-0 text-[#0284C7]" aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>

        {/* Structured Fact Sheet */}
        <div className="mt-10 border-t border-[#E6F0FA] pt-8">
          <h2 className="font-editorial text-2xl font-bold text-[#102A43]">
            Kartu Data & Identitas Grup
          </h2>
          <p className="mt-1 text-sm text-[#486581]">
            Rangkuman katalog mengenai formasi anggota, agensi, fandom, dan warna musik {group.name}.
          </p>
          <dl className="mt-4 divide-y divide-[#E6F0FA] rounded-2xl border border-[#CBE0F5] bg-[#F4F9FF] text-sm">
            {group.profileFacts.map((fact, idx) => (
              <div key={idx} className="grid gap-1 px-5 py-3.5 sm:grid-cols-3 sm:gap-4">
                <dt className="font-semibold text-[#0369A1]">{fact.label}</dt>
                <dd className="sm:col-span-2 text-[#102A43]">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Career Journey Timeline */}
        <div className="mt-10 border-t border-[#E6F0FA] pt-8">
          <div className="flex items-center gap-2 text-[#0369A1]">
            <Sparkles className="h-5 w-5 text-[#0284C7]" aria-hidden="true" />
            <h2 className="font-editorial text-2xl font-bold text-[#102A43]">
              Linimasa Perjalanan Karier ({group.debutYear}–Sekarang)
            </h2>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {group.careerJourney.map((milestone, idx) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: Math.min(idx * 0.06, 0.24) }}
                whileHover={reducedMotion ? undefined : { y: -3 }}
                className="rounded-2xl border border-[#D4E4F4] bg-[#F9FCFF] p-5 transition-shadow hover:border-[#7DD3FC] hover:shadow-xs"
              >
                <span className="inline-block font-mono text-xs font-bold tracking-wide text-[#0284C7]">
                  {milestone.year}
                </span>
                <h3 className="mt-1.5 font-editorial text-lg font-bold text-[#102A43]">
                  {milestone.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#334E68]">
                  {milestone.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Discography Catalog */}
        <div className="mt-10 border-t border-[#E6F0FA] pt-8">
          <div className="flex items-center gap-2 text-[#0369A1]">
            <Music2 className="h-5 w-5 text-[#0284C7]" aria-hidden="true" />
            <h2 className="font-editorial text-2xl font-bold text-[#102A43]">
              Katalog Diskografi Pilihan
            </h2>
          </div>
          <p className="mt-1 text-sm text-[#486581]">
            Daftar album dan mini album utama dalam koleksi sejarah musikal {group.name}.
          </p>

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {group.discography.map((album) => (
              <div
                key={`${album.year}-${album.title}`}
                className="flex flex-col justify-between rounded-2xl border border-[#CBE0F5] bg-[#F4F9FF] p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[#0369A1]">{album.releaseType}</span>
                    <span className="font-mono font-bold tabular-nums text-[#102A43]">
                      {album.year}
                    </span>
                  </div>
                  <h3 className="mt-1.5 font-editorial text-xl font-bold text-[#102A43]">
                    {album.title}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-[#0284C7]">
                    Lagu Unggulan: {album.highlightTrack}
                  </p>
                </div>
                <p className="mt-3 border-t border-[#DCEAF8] pt-3 text-sm leading-relaxed text-[#334E68]">
                  {album.note}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Fun Facts */}
        <div className="mt-10 rounded-2xl border border-[#BAE6FD] bg-[#F0F9FF] p-6">
          <div className="flex items-center gap-2 text-[#0369A1]">
            <Sparkles className="h-5 w-5 text-[#0284C7]" aria-hidden="true" />
            <h2 className="font-editorial text-xl font-bold text-[#102A43]">
              Catatan Fakta Menarik {group.name}
            </h2>
          </div>
          <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#102A43] sm:text-base">
            {group.funFacts.map((fact, idx) => (
              <li key={idx} className="flex gap-3">
                <span className="pt-0.5 font-mono text-xs font-bold tabular-nums text-[#0284C7]">
                  0{idx + 1}.
                </span>
                <span>{fact}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Bibliography / Reference Sources */}
        {group.sources.length > 0 && (
          <div className="mt-10 border-t border-[#E6F0FA] pt-6">
            <h2 className="text-base font-bold text-[#102A43]">Daftar Pustaka & Sumber Rujukan</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {group.sources.map((src, idx) => (
                <li key={idx}>
                  {isSafeExternalUrl(src.url) ? (
                    <a
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-medium text-[#0284C7] hover:underline"
                    >
                      <span>{src.label}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="text-[#486581]">{src.label}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}
      </motion.article>

      {/* Other Volumes in K-Pop Corner */}
      {otherGroups.length > 0 && (
        <div className="mt-12">
          <div className="border-b border-[#D4E4F4] pb-4">
            <h2 className="font-editorial text-2xl font-bold text-[#102A43]">
              Volume Lain di Rak K-Pop Corner
            </h2>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {otherGroups.map((other) => (
              <button
                key={other.id}
                type="button"
                onClick={() => onSelectGroup(other)}
                className="group flex flex-col justify-between rounded-2xl border border-[#CBE0F5] bg-white p-4 text-left transition-all hover:-translate-y-0.5 hover:border-[#0284C7] hover:shadow-sm cursor-pointer"
              >
                <div>
                  <p className="font-mono text-xs tabular-nums text-[#0369A1]">
                    Debut {other.debutYear}
                  </p>
                  <p className="mt-1 font-editorial text-lg font-bold text-[#102A43] group-hover:text-[#0284C7]">
                    {other.name}
                  </p>
                  <p className="text-xs text-[#486581] line-clamp-1">{other.fandomName}</p>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#0284C7]">
                  <span>Buka monograf</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Related Library Books */}
      {relatedBooks.length > 0 && (
        <div className="mt-14">
          <div className="border-b border-[#D4E4F4] pb-4">
            <h2 className="font-editorial text-2xl font-bold text-[#102A43]">
              Koleksi Buku Budaya Korea Terkait
            </h2>
            <p className="mt-1 text-sm text-[#486581]">
              Buku digital lain di rak SENA LIBRARY yang melengkapi pengetahuan budaya Korea Anda.
            </p>
          </div>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {relatedBooks.map((book) => (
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
        </div>
      )}
    </section>
  );
}
