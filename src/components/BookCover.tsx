import { useState } from 'react';
import { BookOpen } from 'lucide-react';
import { Book } from '../types/library.ts';

interface BookCoverProps {
  book: Pick<Book, 'title' | 'author' | 'coverUrl' | 'coverTone' | 'isbn' | 'publisher'>;
  className?: string;
}

const TONE_BACKGROUNDS: Record<Book['coverTone'], string> = {
  'navy-sky': 'from-[#E0F2FE] via-[#BAE6FD] to-[#1E3A8A]/20',
  'sky-ice': 'from-[#F0F9FF] via-[#E0F2FE] to-[#7DD3FC]/35',
  'cobalt-cloud': 'from-[#EFF6FF] via-[#DBEAFE] to-[#93C5FD]/40',
  'ocean-breeze': 'from-[#ECFEFF] via-[#CFFAFE] to-[#67E8F9]/35',
};

export function BookCover({ book, className = '' }: BookCoverProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !book.coverUrl) {
    return (
      <div
        className={`relative flex flex-col justify-between overflow-hidden rounded-r-xl rounded-l-sm border border-[#CBDDF0] bg-gradient-to-br ${
          TONE_BACKGROUNDS[book.coverTone] || TONE_BACKGROUNDS['navy-sky']
        } p-4 pl-5 text-[#102A43] shadow-xs ${className}`}
        aria-label={`Sampul buku ${book.title}`}
      >
        {/* Book Spine Crease */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-2.5 bg-gradient-to-r from-[#102A43]/20 via-[#102A43]/5 to-transparent"
        />
        <div className="flex items-center justify-between text-[#0369A1]">
          <BookOpen className="h-4 w-4" aria-hidden="true" />
          <span className="font-mono text-[10px] font-semibold uppercase tracking-wider">
            {book.isbn}
          </span>
        </div>
        <div className="my-auto py-3">
          <p className="font-editorial text-base font-bold leading-snug text-[#102A43] line-clamp-4">
            {book.title}
          </p>
        </div>
        <div className="border-t border-[#102A43]/10 pt-2">
          <p className="truncate text-xs font-medium text-[#334E68]">{book.author}</p>
          <p className="truncate text-[10px] text-[#486581]">{book.publisher}</p>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden rounded-r-xl rounded-l-sm border border-[#C5DCF2] bg-[#E8F3FF] shadow-[2px_4px_12px_rgba(16,42,67,0.08)] ${className}`}
    >
      <img
        src={book.coverUrl}
        alt={`Sampul buku ${book.title} oleh ${book.author}`}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
      />
      {/* Subtle 3D Book Spine & Binding Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-[#102A43]/30 via-white/25 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-2.5 w-px bg-[#102A43]/15"
      />
    </div>
  );
}
