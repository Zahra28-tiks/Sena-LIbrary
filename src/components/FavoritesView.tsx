import { Heart } from 'lucide-react';
import { Book, PublicUser } from '../types/library.ts';
import { BookCard } from './BookCard.tsx';

interface FavoritesViewProps {
  currentUser: PublicUser | null;
  books: Book[];
  favorites: string[];
  activeLoanBookIds: Set<string>;
  onSelectBook: (book: Book) => void;
  onReadBook: (book: Book) => void;
  onToggleFavorite: (bookId: string) => void;
  onExploreCatalog: () => void;
  onOpenAuth: () => void;
}

export function FavoritesView({
  currentUser,
  books,
  favorites,
  activeLoanBookIds,
  onSelectBook,
  onReadBook,
  onToggleFavorite,
  onExploreCatalog,
  onOpenAuth,
}: FavoritesViewProps) {
  const favoriteBooks = books.filter((b) => favorites.includes(b.id));

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="flex flex-col justify-between gap-4 rounded-3xl border border-[#CBE0F5] bg-gradient-to-r from-[#E0F2FE] via-[#F4F9FF] to-[#FFFFFF] p-6 sm:flex-row sm:items-end sm:p-8">
        <div>
          <h1 className="font-editorial text-3xl font-bold text-[#102A43] sm:text-4xl">
            Rak Buku Favorit
          </h1>
          <p className="mt-2 text-base text-[#334E68]">
            Kumpulan buku digital Korea Selatan pilihanmu yang siap dipinjam atau dibaca kapan
            saja.
          </p>
        </div>

        {!currentUser && favoriteBooks.length > 0 && (
          <button
            type="button"
            onClick={onOpenAuth}
            className="rounded-xl border border-[#7DD3FC] bg-[#E0F2FE] px-4 py-2.5 text-sm font-semibold text-[#0C4A6E] hover:bg-[#BAE6FD] whitespace-nowrap cursor-pointer"
          >
            Masuk untuk Simpan Permanen
          </button>
        )}
      </div>

      {favoriteBooks.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-[#D4E4F4] bg-white px-6 py-14 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E0F2FE] text-[#0284C7]">
            <Heart className="h-5 w-5" aria-hidden="true" />
          </div>
          <h2 className="mt-4 font-editorial text-xl font-bold text-[#102A43]">
            Rak buku favoritmu masih kosong
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#486581]">
            Tekan ikon hati pada sampul buku di katalog untuk menyimpannya di rak favorit ini.
          </p>
          <button
            type="button"
            onClick={onExploreCatalog}
            className="mt-6 rounded-xl bg-[#102A43] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1E4068] cursor-pointer"
          >
            Buka Katalog Buku
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {favoriteBooks.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              isFavorite={true}
              isBorrowedByUser={activeLoanBookIds.has(book.id)}
              onSelectBook={onSelectBook}
              onReadBook={onReadBook}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      )}
    </section>
  );
}
