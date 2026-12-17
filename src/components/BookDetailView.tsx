import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  Heart,
  ListOrdered,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { Book, Loan } from '../types/library.ts';
import { BookCard } from './BookCard.tsx';
import { BookCover } from './BookCover.tsx';

interface BookDetailViewProps {
  book: Book;
  relatedBooks: Book[];
  favorites: string[];
  activeLoanBookIds: Set<string>;
  isFavorite: boolean;
  activeLoan?: Loan;
  actionPending: boolean;
  onBack: () => void;
  onSelectBook: (book: Book) => void;
  onReadBook: (book: Book, chapterIndex?: number) => void;
  onBorrowBook: (bookId: string) => void;
  onReturnLoan: (loanId: string) => void;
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

export function BookDetailView({
  book,
  relatedBooks,
  favorites,
  activeLoanBookIds,
  isFavorite,
  activeLoan,
  actionPending,
  onBack,
  onSelectBook,
  onReadBook,
  onBorrowBook,
  onReturnLoan,
  onToggleFavorite,
}: BookDetailViewProps) {
  const isAvailable = book.availableCopies > 0;

  return (
    <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm font-semibold text-[#486581] hover:text-[#0284C7] cursor-pointer"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Kembali ke Katalog Perpustakaan</span>
      </button>

      {/* Main Digital Library Book Record */}
      <article className="mt-6 rounded-3xl border border-[#D4E4F4] bg-white p-6 sm:p-8 shadow-xs">
        <div className="grid gap-8 md:grid-cols-12">
          {/* Left Upright Book Cover & Library Catalog Card */}
          <div className="md:col-span-4">
            <BookCover book={book} className="mx-auto aspect-[3/4] w-full max-w-[260px]" />

            <dl className="mt-5 divide-y divide-[#E6F0FA] rounded-2xl border border-[#D4E4F4] bg-[#F4F9FF] px-4 text-xs">
              <div className="flex items-center justify-between py-2.5">
                <dt className="text-[#486581]">Jenis Koleksi</dt>
                <dd className="font-semibold text-[#102A43]">{book.contentType}</dd>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <dt className="text-[#486581]">No. Panggil / ISBN</dt>
                <dd className="font-mono font-semibold text-[#102A43]">{book.isbn}</dd>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <dt className="text-[#486581]">Tebal E-Book</dt>
                <dd className="font-mono tabular-nums text-[#102A43]">
                  {book.pages} halaman · {book.chapters.length} bab
                </dd>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <dt className="text-[#486581]">Eksemplar Tersedia</dt>
                <dd className="font-mono font-semibold tabular-nums text-[#0369A1]">
                  {book.availableCopies} / {book.totalCopies} eks
                </dd>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <dt className="text-[#486581]">Penerbit</dt>
                <dd className="font-medium text-[#102A43] text-right">{book.publisher}</dd>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <dt className="text-[#486581]">Total Dibaca</dt>
                <dd className="font-mono font-semibold tabular-nums text-[#102A43]">
                  {book.readCount} kali
                </dd>
              </div>
            </dl>
          </div>

          {/* Right Header, Actions & Synopsis */}
          <div className="md:col-span-8">
            <p className="text-sm font-semibold text-[#0369A1]">
              Rak {book.category} <span aria-hidden="true">·</span> {book.contentType}{' '}
              <span aria-hidden="true">·</span>{' '}
              <span className="font-mono tabular-nums">{book.year}</span>
            </p>
            <h1 className="mt-2 font-editorial text-3xl font-bold leading-tight text-[#102A43] sm:text-4xl text-balance">
              {book.title}
            </h1>
            {book.koreanName && (
              <p className="mt-1.5 text-base font-semibold text-[#0284C7]">{book.koreanName}</p>
            )}
            <p className="mt-1 text-sm text-[#486581]">
              Penulis: <strong className="font-semibold text-[#102A43]">{book.author}</strong> ·{' '}
              {book.language}
            </p>

            {/* Primary Library Actions */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onReadBook(book, 0)}
                className="inline-flex items-center gap-2 rounded-xl bg-[#102A43] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1E4068] whitespace-nowrap cursor-pointer"
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span>Baca E-Book di Reader</span>
              </button>

              {activeLoan ? (
                <button
                  type="button"
                  disabled={actionPending}
                  onClick={() => onReturnLoan(activeLoan.id)}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#BAE6FD] bg-[#E0F2FE] px-5 py-3 text-sm font-semibold text-[#0C4A6E] transition-colors hover:bg-[#BAE6FD] disabled:opacity-60 whitespace-nowrap cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4 text-[#0284C7]" aria-hidden="true" />
                  <span>{actionPending ? 'Memproses...' : 'Kembalikan Buku'}</span>
                </button>
              ) : (
                <button
                  type="button"
                  disabled={!isAvailable || actionPending}
                  onClick={() => onBorrowBook(book.id)}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#BAE6FD] bg-[#F0F9FF] px-5 py-3 text-sm font-semibold text-[#0369A1] transition-colors hover:bg-[#E0F2FE] disabled:cursor-not-allowed disabled:opacity-50 whitespace-nowrap cursor-pointer"
                >
                  <CheckCircle2 className="h-4 w-4 text-[#0284C7]" aria-hidden="true" />
                  <span>
                    {actionPending
                      ? 'Memproses...'
                      : isAvailable
                      ? 'Pinjam Buku (7 Hari)'
                      : 'Eksemplar Dipinjam Penuh'}
                  </span>
                </button>
              )}

              <button
                type="button"
                onClick={() => onToggleFavorite(book.id)}
                aria-pressed={isFavorite}
                className={`inline-flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  isFavorite
                    ? 'border-[#0284C7] bg-[#E0F2FE] text-[#0369A1]'
                    : 'border-[#CBDDF0] bg-white text-[#486581] hover:text-[#102A43]'
                }`}
              >
                <Heart className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`} />
                <span>{isFavorite ? 'Tersimpan di Favorit' : 'Simpan Favorit'}</span>
              </button>
            </div>

            {/* Book Synopsis */}
            <div className="mt-7 border-t border-[#E6F0FA] pt-5">
              <h2 className="text-base font-bold text-[#102A43]">Sinopsis Buku</h2>
              <p className="mt-2 text-base leading-relaxed text-[#334E68]">{book.synopsis}</p>
              <p className="mt-3 text-xs text-[#486581]">
                Dukungan Aksesibilitas: {book.accessibilityFeatures.join(' · ')}
              </p>
            </div>
          </div>
        </div>

        {/* Table of Contents (Digital Book Chapters -> Opens Digital Reader) */}
        <div className="mt-10 border-t border-[#E6F0FA] pt-8">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2 text-[#0369A1]">
              <ListOrdered className="h-5 w-5 text-[#0284C7]" aria-hidden="true" />
              <h2 className="font-editorial text-2xl font-bold text-[#102A43]">
                Daftar Isi Buku ({book.chapters.length} Bab)
              </h2>
            </div>
            <p className="text-xs text-[#486581]">
              Pilih bab mana saja untuk langsung membacanya di Digital Reader.
            </p>
          </div>

          <div className="mt-5 divide-y divide-[#E6F0FA] rounded-2xl border border-[#CBE0F5] bg-[#F9FCFF]">
            {book.chapters.map((chapter, idx) => (
              <div
                key={chapter.id}
                className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#0369A1]">
                    <span className="font-mono tabular-nums">Bab 0{idx + 1}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums text-[#486581]">
                      Estimasi {chapter.estimatedMinutes} menit baca
                    </span>
                  </div>
                  <h3 className="mt-1 font-editorial text-lg font-bold text-[#102A43]">
                    {chapter.title}
                  </h3>
                  {chapter.paragraphs[0] && (
                    <p className="mt-1 text-sm text-[#486581] line-clamp-2">
                      {chapter.paragraphs[0]}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => onReadBook(book, idx)}
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-[#BAE6FD] bg-white px-4 py-2.5 text-sm font-semibold text-[#0369A1] transition-colors hover:bg-[#E0F2FE] whitespace-nowrap cursor-pointer"
                >
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  <span>Baca Bab Ini</span>
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Structured Reference Data Card */}
        {book.profileFacts.length > 0 && (
          <div className="mt-10 border-t border-[#E6F0FA] pt-8">
            <h2 className="font-editorial text-2xl font-bold text-[#102A43]">
              Data Pokok & Ringkasan Referensi
            </h2>
            <p className="mt-1 text-sm text-[#486581]">
              Catatan indeks cepat dari isi buku untuk memudahkan pencarian informasi.
            </p>
            <dl className="mt-4 divide-y divide-[#E6F0FA] rounded-2xl border border-[#CBE0F5] bg-[#F4F9FF] text-sm">
              {book.profileFacts.map((fact, idx) => (
                <div key={idx} className="grid gap-1 px-5 py-3.5 sm:grid-cols-3 sm:gap-4">
                  <dt className="font-semibold text-[#0369A1]">{fact.label}</dt>
                  <dd className="sm:col-span-2 text-[#102A43]">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}

        {/* Fun Facts from the Book */}
        {book.funFacts.length > 0 && (
          <div className="mt-10 rounded-2xl border border-[#BAE6FD] bg-[#F0F9FF] p-6">
            <div className="flex items-center gap-2 text-[#0369A1]">
              <Sparkles className="h-5 w-5 text-[#0284C7]" aria-hidden="true" />
              <h2 className="font-editorial text-xl font-bold text-[#102A43]">
                Catatan Fakta Menarik dari Buku Ini
              </h2>
            </div>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#102A43] sm:text-base">
              {book.funFacts.map((item, idx) => (
                <li key={idx} className="flex gap-3">
                  <span className="pt-1 font-mono text-xs font-bold tabular-nums text-[#0284C7]">
                    0{idx + 1}.
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Bibliography / Reference Sources */}
        {book.sources.length > 0 && (
          <div className="mt-10 border-t border-[#E6F0FA] pt-6">
            <h2 className="text-base font-bold text-[#102A43]">Daftar Pustaka & Sumber Rujukan</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {book.sources.map((src, idx) => (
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
      </article>

      {/* Related Books Recommendation */}
      {relatedBooks.length > 0 && (
        <div className="mt-14">
          <div className="border-b border-[#D4E4F4] pb-4">
            <h2 className="font-editorial text-2xl font-bold text-[#102A43]">
              Rekomendasi Buku Terkait di Rak Serupa
            </h2>
            <p className="mt-1 text-sm text-[#486581]">
              Koleksi buku digital Korea Selatan lain yang selaras dengan topik bacaan ini.
            </p>
          </div>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {relatedBooks.map((rel) => (
              <BookCard
                key={rel.id}
                book={rel}
                isFavorite={favorites.includes(rel.id)}
                isBorrowedByUser={activeLoanBookIds.has(rel.id)}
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
