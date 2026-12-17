import { motion, useReducedMotion } from 'motion/react';
import { BookOpen, Heart } from 'lucide-react';
import { Book } from '../types/library.ts';
import { BookCover } from './BookCover.tsx';

interface BookCardProps {
  book: Book;
  isFavorite: boolean;
  isBorrowedByUser: boolean;
  onSelectBook: (book: Book) => void;
  onReadBook: (book: Book) => void;
  onToggleFavorite: (bookId: string) => void;
}

export function BookCard({
  book,
  isFavorite,
  isBorrowedByUser,
  onSelectBook,
  onReadBook,
  onToggleFavorite,
}: BookCardProps) {
  const isAvailable = book.availableCopies > 0;
  const prefersReduced = useReducedMotion();

  return (
    <motion.article
      whileHover={prefersReduced ? undefined : { y: -4 }}
      transition={{ duration: 0.2 }}
      className="group flex flex-col justify-between rounded-2xl border border-[#D4E4F4] bg-white p-4 transition-shadow duration-200 hover:border-[#38BDF8] hover:shadow-md"
    >
      <div>
        <div className="relative mb-4">
          <button
            type="button"
            onClick={() => onSelectBook(book)}
            className="mx-auto block w-full max-w-[220px] text-left cursor-pointer focus-visible:rounded-xl"
            aria-label={`Lihat kartu katalog dan detail buku ${book.title}`}
          >
            <BookCover book={book} className="aspect-[3/4] w-full" />
          </button>

          <button
            type="button"
            onClick={() => onToggleFavorite(book.id)}
            aria-label={isFavorite ? `Hapus ${book.title} dari favorit` : `Simpan ${book.title} ke favorit`}
            aria-pressed={isFavorite}
            className={`absolute top-2 right-2 flex h-10 w-10 items-center justify-center rounded-xl border transition-colors cursor-pointer ${
              isFavorite
                ? 'border-[#0284C7] bg-[#E0F2FE] text-[#0369A1]'
                : 'border-[#D4E4F4] bg-white/95 text-[#486581] hover:bg-[#F0F9FF] hover:text-[#102A43]'
            }`}
          >
            <Heart className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`} aria-hidden="true" />
          </button>
        </div>

        {/* Clean unboxed library catalog metadata (Zero-Pill Rule) */}
        <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs font-medium text-[#0369A1]">
          <span>{book.category}</span>
          <span aria-hidden="true" className="text-[#829AB1]">·</span>
          <span className="text-[#486581]">{book.contentType}</span>
        </div>

        <h3 className="mt-1.5 font-editorial text-lg font-bold leading-snug text-[#102A43] line-clamp-2">
          <button
            type="button"
            onClick={() => onSelectBook(book)}
            className="text-left hover:text-[#0284C7] hover:underline cursor-pointer"
          >
            {book.title}
          </button>
        </h3>

        <p className="mt-1 text-xs font-medium text-[#486581] truncate">
          {book.author} <span aria-hidden="true">·</span>{' '}
          <span className="font-mono tabular-nums">{book.pages} hlm</span>
        </p>

        <p className="mt-2 text-sm text-[#334E68] line-clamp-2">{book.synopsis}</p>
      </div>

      <div className="mt-4 border-t border-[#E6F0FA] pt-3.5">
        <div className="mb-3 flex items-center justify-between text-xs">
          <span
            className={
              isBorrowedByUser
                ? 'font-semibold text-[#0369A1]'
                : isAvailable
                ? 'font-semibold text-[#102A43]'
                : 'font-semibold text-[#B45309]'
            }
          >
            {isBorrowedByUser
              ? 'Sedang Anda pinjam'
              : isAvailable
              ? `Tersedia ${book.availableCopies}/${book.totalCopies} eks`
              : 'Sedang dipinjam penuh'}
          </span>
          <span className="font-mono tabular-nums text-[#486581]">{book.isbn}</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onSelectBook(book)}
            className="flex flex-1 items-center justify-center rounded-xl bg-[#102A43] px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#1E4068] whitespace-nowrap cursor-pointer"
          >
            Detail & Pinjam
          </button>
          <button
            type="button"
            onClick={() => onReadBook(book)}
            aria-label={`Baca e-book ${book.title} di Digital Reader`}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#BAE6FD] bg-[#E0F2FE] px-3.5 py-2 text-sm font-semibold text-[#0369A1] transition-colors hover:bg-[#BAE6FD] whitespace-nowrap cursor-pointer"
          >
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            <span>Baca</span>
          </button>
        </div>
      </div>
    </motion.article>
  );
}
