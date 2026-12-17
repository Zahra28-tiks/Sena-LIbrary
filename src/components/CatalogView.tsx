import { Search, X } from 'lucide-react';
import { AccessibilityFeature, Book, BookCategory, ContentFormat } from '../types/library.ts';
import { BookCard } from './BookCard.tsx';

interface CatalogViewProps {
  books: Book[];
  loading: boolean;
  searchQuery: string;
  selectedCategory: BookCategory | 'Semua';
  selectedFormat: ContentFormat | 'Semua';
  accessibilityFilter: AccessibilityFeature | 'Semua';
  sortBy: 'newest' | 'title-asc' | 'popular';
  favorites: string[];
  activeLoanBookIds: Set<string>;
  onSearchChange: (q: string) => void;
  onCategoryChange: (cat: BookCategory | 'Semua') => void;
  onFormatChange: (fmt: ContentFormat | 'Semua') => void;
  onAccessibilityChange: (val: AccessibilityFeature | 'Semua') => void;
  onSortChange: (val: 'newest' | 'title-asc' | 'popular') => void;
  onResetFilters: () => void;
  onSelectBook: (book: Book) => void;
  onReadBook: (book: Book) => void;
  onToggleFavorite: (bookId: string) => void;
}

const CATEGORIES: (BookCategory | 'Semua')[] = [
  'Semua',
  'K-Pop dan Entertainment',
  'Korean Food',
  'Culture and Traditions',
  'Korean Language',
  'History',
  'Tourism',
  'Lifestyle',
  'Interesting Facts',
];

const FORMAT_OPTIONS: (ContentFormat | 'Semua')[] = [
  'Semua',
  'Buku Digital',
  'Monograf',
  'Ensiklopedia',
  'Buku Panduan',
];

const ACCESSIBILITY_OPTIONS: (AccessibilityFeature | 'Semua')[] = [
  'Semua',
  'Ramah Disleksia',
  'Teks Besar',
  'Struktur Bab Jelas',
  'Ringkasan Suara',
];

export function CatalogView({
  books,
  loading,
  searchQuery,
  selectedCategory,
  selectedFormat,
  accessibilityFilter,
  sortBy,
  favorites,
  activeLoanBookIds,
  onSearchChange,
  onCategoryChange,
  onFormatChange,
  onAccessibilityChange,
  onSortChange,
  onResetFilters,
  onSelectBook,
  onReadBook,
  onToggleFavorite,
}: CatalogViewProps) {
  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedCategory !== 'Semua' ||
    selectedFormat !== 'Semua' ||
    accessibilityFilter !== 'Semua';

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="rounded-3xl border border-[#CBE0F5] bg-gradient-to-r from-[#E0F2FE] via-[#F4F9FF] to-[#FFFFFF] p-6 sm:p-8">
        <h1 className="font-editorial text-3xl font-bold text-[#102A43] sm:text-4xl">
          Katalog Buku Perpustakaan Digital
        </h1>
        <p className="mt-2 max-w-2xl text-base text-[#334E68]">
          Cari dan pinjam koleksi e-book, monograf, ensiklopedia, serta buku panduan Korea Selatan
          dari 8 rak kategori perpustakaan.
        </p>
      </div>

      {/* Search & Library Filter Controls */}
      <div className="mt-6 space-y-4">
        <div className="grid gap-3 md:grid-cols-12">
          <div className="relative md:col-span-6">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#486581]"
              aria-hidden="true"
            />
            <label htmlFor="catalog-search" className="sr-only">
              Cari judul buku, penulis, atau ISBN
            </label>
            <input
              id="catalog-search"
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Cari judul buku, penulis, No. Panggil/ISBN, Hangul, atau topik..."
              className="h-11 w-full rounded-xl border border-[#CBDDF0] bg-white pr-10 pl-10 text-sm text-[#102A43] placeholder:text-[#627D98] focus:border-[#0284C7] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Hapus kata pencarian"
                className="absolute top-1/2 right-2.5 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-lg text-[#486581] hover:bg-[#EFF6FF] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="md:col-span-2">
            <label htmlFor="format-select" className="sr-only">
              Filter jenis buku
            </label>
            <select
              id="format-select"
              value={selectedFormat}
              onChange={(e) => onFormatChange(e.target.value as ContentFormat | 'Semua')}
              className="h-11 w-full rounded-xl border border-[#CBDDF0] bg-white px-3 text-sm text-[#102A43] focus:border-[#0284C7] focus:outline-none cursor-pointer"
            >
              {FORMAT_OPTIONS.map((fmt) => (
                <option key={fmt} value={fmt}>
                  {fmt === 'Semua' ? 'Semua Jenis Buku' : fmt}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <label htmlFor="accessibility-select" className="sr-only">
              Filter fitur aksesibilitas
            </label>
            <select
              id="accessibility-select"
              value={accessibilityFilter}
              onChange={(e) =>
                onAccessibilityChange(e.target.value as AccessibilityFeature | 'Semua')
              }
              className="h-11 w-full rounded-xl border border-[#CBDDF0] bg-white px-3 text-sm text-[#102A43] focus:border-[#0284C7] focus:outline-none cursor-pointer"
            >
              {ACCESSIBILITY_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt === 'Semua' ? 'Semua Aksesibilitas' : opt}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <label htmlFor="sort-select" className="sr-only">
              Urutkan katalog buku
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as 'newest' | 'title-asc' | 'popular')}
              className="h-11 w-full rounded-xl border border-[#CBDDF0] bg-white px-3 text-sm text-[#102A43] focus:border-[#0284C7] focus:outline-none cursor-pointer"
            >
              <option value="popular">Sering Dibaca</option>
              <option value="newest">Koleksi Terbaru</option>
              <option value="title-asc">Judul A–Z</option>
            </select>
          </div>
        </div>

        {/* 8 Library Shelf Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter rak kategori perpustakaan"
          className="flex flex-wrap items-center gap-2 pt-1"
        >
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onCategoryChange(cat)}
                className={`rounded-xl px-3.5 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#102A43] text-white'
                    : 'border border-[#D4E4F4] bg-white text-[#334E68] hover:bg-[#E0F2FE] hover:text-[#102A43]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Header */}
      <div className="mt-6 flex items-center justify-between text-sm text-[#486581]">
        <p>
          Menampilkan{' '}
          <span className="font-mono font-semibold tabular-nums text-[#102A43]">{books.length}</span>{' '}
          judul buku dalam katalog
        </p>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="font-semibold text-[#0284C7] hover:underline cursor-pointer"
          >
            Atur ulang filter
          </button>
        )}
      </div>

      {/* Books Grid */}
      {loading ? (
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4" aria-busy="true">
          {[1, 2, 3, 4].map((idx) => (
            <div
              key={idx}
              className="h-96 animate-pulse rounded-2xl border border-[#D4E4F4] bg-[#E8F3FF]"
            />
          ))}
        </div>
      ) : books.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-[#D4E4F4] bg-white px-6 py-14 text-center">
          <h2 className="font-editorial text-xl font-bold text-[#102A43]">
            Belum ada buku yang cocok dengan pencarianmu
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#486581]">
            Coba kata kunci lain seperti K-Pop, Bibimbap, Hangul, Hanok, Jeju, atau tampilkan
            seluruh rak buku.
          </p>
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-5 rounded-xl bg-[#102A43] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1E4068] cursor-pointer"
          >
            Tampilkan Semua Buku
          </button>
        </div>
      ) : (
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {books.map((book) => (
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
      )}
    </section>
  );
}
