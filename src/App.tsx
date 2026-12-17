import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { X } from 'lucide-react';
import {
  borrowLibraryBook,
  fetchBookById,
  fetchBooks,
  fetchKPopGroups,
  fetchUserLoans,
  recordBookRead,
  renewLibraryLoan,
  returnLibraryLoan,
  setAuthToken,
  setUnauthorizedHandler,
  toggleFavoriteBook,
  updateReadingPreferences,
} from './api/client.ts';
import { AdminView } from './components/AdminView.tsx';
import { AuthModal } from './components/AuthModal.tsx';
import { BookDetailView } from './components/BookDetailView.tsx';
import { CatalogView } from './components/CatalogView.tsx';
import { DigitalReader } from './components/DigitalReader.tsx';
import { FavoritesView } from './components/FavoritesView.tsx';
import { Footer } from './components/Footer.tsx';
import { HomeView } from './components/HomeView.tsx';
import { KPopGroupDetailView } from './components/KPopGroupDetailView.tsx';
import { LoansView } from './components/LoansView.tsx';
import { Navbar, NavView } from './components/Navbar.tsx';
import {
  AccessibilityFeature,
  Book,
  BookCategory,
  ContentFormat,
  KPopGroupProfile,
  Loan,
  PublicUser,
  ReadingPreferences,
} from './types/library.ts';

const DEFAULT_READER_PREFS: ReadingPreferences = {
  fontSize: 18,
  lineHeight: 1.85,
  theme: 'light-blue',
  fontFamily: 'serif',
  readingGuide: false,
};

const REDUCED_MOTION_STORAGE_KEY = 'sena_reduced_motion';

function getInitialReducedMotion(): boolean {
  try {
    const saved = window.localStorage.getItem(REDUCED_MOTION_STORAGE_KEY);
    if (saved === 'true') return true;
    if (saved === 'false') return false;
  } catch {
    // Ignore storage unavailability
  }
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
}

export default function App() {
  const [activeView, setActiveView] = useState<NavView>('home');
  const [books, setBooks] = useState<Book[]>([]);
  const [booksLoading, setBooksLoading] = useState(true);
  const [kpopGroups, setKPopGroups] = useState<KPopGroupProfile[]>([]);
  const [kpopLoading, setKPopLoading] = useState(true);

  // Motion Accessibility State
  const [reducedMotion, setReducedMotion] = useState<boolean>(getInitialReducedMotion);

  // Catalog Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<BookCategory | 'Semua'>('Semua');
  const [selectedFormat, setSelectedFormat] = useState<ContentFormat | 'Semua'>('Semua');
  const [accessibilityFilter, setAccessibilityFilter] = useState<AccessibilityFeature | 'Semua'>('Semua');
  const [sortBy, setSortBy] = useState<'newest' | 'title-asc' | 'popular'>('popular');

  // Detail & Reader state
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [selectedKPopGroup, setSelectedKPopGroup] = useState<KPopGroupProfile | null>(null);
  const [readerState, setReaderState] = useState<{ book: Book; chapterIndex: number } | null>(null);

  // Auth, Favorites, Loans, Preferences
  const [currentUser, setCurrentUser] = useState<PublicUser | null>(null);
  const [guestFavorites, setGuestFavorites] = useState<string[]>([]);
  const [loans, setLoans] = useState<Loan[]>([]);
  const [readerPrefs, setReaderPrefs] = useState<ReadingPreferences>(DEFAULT_READER_PREFS);
  const [authModalOpen, setAuthModalOpen] = useState(false);

  // Action pending states & notification
  const [detailActionPending, setDetailActionPending] = useState(false);
  const [loanActionPendingId, setLoanActionPendingId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const notify = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.reducedMotion = reducedMotion ? 'true' : 'false';
    try {
      window.localStorage.setItem(REDUCED_MOTION_STORAGE_KEY, String(reducedMotion));
    } catch {
      // Non-blocking storage preference
    }
  }, [reducedMotion]);

  const handleToggleReducedMotion = () => {
    setReducedMotion((prev) => {
      const next = !prev;
      notify(
        next
          ? 'Mode kurangi animasi diaktifkan untuk kenyamanan mata.'
          : 'Animasi interaktif ceria diaktifkan kembali.'
      );
      return next;
    });
  };

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 4500);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  useEffect(() => {
    setUnauthorizedHandler(() => {
      setAuthToken(null);
      setCurrentUser(null);
      setLoans([]);
      notify('Sesi Anda telah berakhir. Silakan masuk kembali.');
    });
    return () => setUnauthorizedHandler(null);
  }, [notify]);

  const loadAllBooks = useCallback(async () => {
    setBooksLoading(true);
    try {
      const list = await fetchBooks();
      setBooks(list);
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Gagal memuat konten Korea Selatan.');
    } finally {
      setBooksLoading(false);
    }
  }, [notify]);

  const loadKPopGroups = useCallback(async () => {
    setKPopLoading(true);
    try {
      const groups = await fetchKPopGroups();
      setKPopGroups(groups);
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Gagal memuat daftar K-Pop Corner.');
    } finally {
      setKPopLoading(false);
    }
  }, [notify]);

  useEffect(() => {
    loadAllBooks();
    loadKPopGroups();
  }, [loadAllBooks, loadKPopGroups]);

  const filteredBooks = useMemo(() => {
    let list = [...books];
    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      list = list.filter(
        (b) =>
          b.title.toLowerCase().includes(q) ||
          b.author.toLowerCase().includes(q) ||
          b.isbn.toLowerCase().includes(q) ||
          b.category.toLowerCase().includes(q) ||
          (b.koreanName && b.koreanName.toLowerCase().includes(q)) ||
          b.synopsis.toLowerCase().includes(q) ||
          b.funFacts.some((f) => f.toLowerCase().includes(q))
      );
    }
    if (selectedCategory !== 'Semua') {
      list = list.filter((b) => b.category === selectedCategory);
    }
    if (selectedFormat !== 'Semua') {
      list = list.filter((b) => b.contentType === selectedFormat);
    }
    if (accessibilityFilter !== 'Semua') {
      list = list.filter((b) => b.accessibilityFeatures.includes(accessibilityFilter));
    }
    if (sortBy === 'title-asc') {
      list.sort((a, b) => a.title.localeCompare(b.title, 'id'));
    } else if (sortBy === 'popular') {
      list.sort((a, b) => b.readCount - a.readCount);
    } else {
      list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }
    return list;
  }, [books, searchQuery, selectedCategory, selectedFormat, accessibilityFilter, sortBy]);

  const relatedBooks = useMemo(() => {
    if (!selectedBook) return [];
    const sameCategory = books.filter(
      (b) => b.id !== selectedBook.id && b.category === selectedBook.category
    );
    const others = books.filter(
      (b) => b.id !== selectedBook.id && b.category !== selectedBook.category
    );
    return [...sameCategory, ...others].slice(0, 3);
  }, [books, selectedBook]);

  const relatedBooksForGroup = useMemo(() => {
    if (!selectedKPopGroup) return [];
    const preferred = books.filter((b) => selectedKPopGroup.relatedBookIds.includes(b.id));
    if (preferred.length >= 3) return preferred.slice(0, 3);
    const fallback = books.filter((b) => !selectedKPopGroup.relatedBookIds.includes(b.id));
    return [...preferred, ...fallback].slice(0, 3);
  }, [books, selectedKPopGroup]);

  const favorites = currentUser ? currentUser.favorites : guestFavorites;

  const activeLoanBookIds = useMemo(() => {
    return new Set(loans.filter((l) => l.status === 'active').map((l) => l.bookId));
  }, [loans]);

  const handleAuthSuccess = async (user: PublicUser) => {
    setCurrentUser(user);
    setReaderPrefs(user.accessibilityPrefs || DEFAULT_READER_PREFS);
    try {
      const userLoans = await fetchUserLoans();
      setLoans(userLoans);
    } catch {
      setLoans([]);
    }
    notify(`Selamat datang, ${user.name}.`);
  };

  const handleLogout = () => {
    setAuthToken(null);
    setCurrentUser(null);
    setLoans([]);
    if (activeView === 'admin') {
      setActiveView('home');
    }
    notify('Anda telah keluar dari akun.');
  };

  const scrollToTopSmooth = () => {
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  const handleNavigate = (view: NavView) => {
    setSelectedBook(null);
    setSelectedKPopGroup(null);
    setActiveView(view);
    scrollToTopSmooth();
  };

  const handleNavigateCatalogWithCategory = (category?: BookCategory | 'Semua') => {
    if (category) {
      setSelectedCategory(category);
    }
    setSelectedBook(null);
    setSelectedKPopGroup(null);
    setActiveView('catalog');
    scrollToTopSmooth();
  };

  const handleSelectBook = async (book: Book) => {
    setSelectedKPopGroup(null);
    setSelectedBook(book);
    scrollToTopSmooth();
    try {
      const fresh = await fetchBookById(book.id);
      setSelectedBook(fresh);
    } catch {
      // Keep local object if refresh fails
    }
  };

  const handleSelectKPopGroup = (group: KPopGroupProfile) => {
    setSelectedBook(null);
    setSelectedKPopGroup(group);
    scrollToTopSmooth();
  };

  const handleOpenReader = async (book: Book, chapterIndex?: number) => {
    const savedChapter = currentUser?.readingProgress?.[book.id]?.chapterIndex ?? 0;
    const startIndex = typeof chapterIndex === 'number' ? chapterIndex : savedChapter;
    setReaderState({ book, chapterIndex: startIndex });

    // Skip server read tracking for synthetic K-Pop group dossiers
    if (book.id.startsWith('kpop-')) return;

    try {
      await recordBookRead(book.id);
      setBooks((prev) =>
        prev.map((b) => (b.id === book.id ? { ...b, readCount: b.readCount + 1 } : b))
      );
    } catch {
      // Non-blocking read count increment
    }
  };

  const handleSaveReaderProgress = useCallback(
    async (bookId: string, chapterIndex: number) => {
      if (!currentUser || bookId.startsWith('kpop-')) return;
      try {
        await recordBookRead(bookId, chapterIndex);
        setCurrentUser((prev) =>
          prev
            ? {
                ...prev,
                readingProgress: {
                  ...prev.readingProgress,
                  [bookId]: { chapterIndex, updatedAt: new Date().toISOString() },
                },
              }
            : null
        );
      } catch {
        // Non-blocking
      }
    },
    [currentUser]
  );

  const handleUpdateReaderPrefs = async (next: ReadingPreferences) => {
    setReaderPrefs(next);
    if (currentUser) {
      try {
        const res = await updateReadingPreferences(next);
        setCurrentUser(res.user);
      } catch {
        // Non-blocking
      }
    }
  };

  const handleToggleFavorite = async (bookId: string) => {
    if (!currentUser) {
      setGuestFavorites((prev) => {
        const exists = prev.includes(bookId);
        notify(
          exists
            ? 'Konten dihapus dari daftar favorit sementara.'
            : 'Konten disimpan ke favorit sementara. Masuk akun untuk menyimpannya permanen.'
        );
        return exists ? prev.filter((id) => id !== bookId) : [...prev, bookId];
      });
      return;
    }

    try {
      const res = await toggleFavoriteBook(bookId);
      setCurrentUser((prev) => (prev ? { ...prev, favorites: res.favorites } : null));
      notify(res.added ? 'Ditambahkan ke Daftar Favorit.' : 'Dihapus dari Daftar Favorit.');
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Gagal memperbarui favorit.');
    }
  };

  const handleBorrowBook = async (bookId: string) => {
    if (!currentUser) {
      setAuthModalOpen(true);
      notify('Silakan masuk atau daftar anggota terlebih dahulu untuk meminjam koleksi.');
      return;
    }

    setDetailActionPending(true);
    try {
      const res = await borrowLibraryBook(bookId);
      setLoans((prev) => [res.loan, ...prev]);
      setBooks((prev) => prev.map((b) => (b.id === res.book.id ? res.book : b)));
      if (selectedBook?.id === res.book.id) {
        setSelectedBook(res.book);
      }
      notify(`Berhasil meminjam "${res.book.title}" selama 7 hari.`);
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Gagal meminjam koleksi.');
    } finally {
      setDetailActionPending(false);
    }
  };

  const handleRenewLoan = async (loanId: string) => {
    setLoanActionPendingId(loanId);
    try {
      const res = await renewLibraryLoan(loanId);
      setLoans((prev) => prev.map((l) => (l.id === res.loan.id ? res.loan : l)));
      notify('Masa baca berhasil diperpanjang 7 hari.');
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Gagal memperpanjang peminjaman.');
    } finally {
      setLoanActionPendingId(null);
    }
  };

  const handleReturnLoan = async (loanId: string) => {
    setDetailActionPending(true);
    setLoanActionPendingId(loanId);
    try {
      const res = await returnLibraryLoan(loanId);
      setLoans((prev) => prev.map((l) => (l.id === res.loan.id ? res.loan : l)));
      if (res.book) {
        setBooks((prev) => prev.map((b) => (b.id === res.book!.id ? res.book! : b)));
        if (selectedBook?.id === res.book.id) {
          setSelectedBook(res.book);
        }
      }
      notify('Terima kasih, koleksi telah berhasil dikembalikan.');
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Gagal mengembalikan koleksi.');
    } finally {
      setDetailActionPending(false);
      setLoanActionPendingId(null);
    }
  };

  const activeLoanForSelected = selectedBook
    ? loans.find((l) => l.bookId === selectedBook.id && l.status === 'active')
    : undefined;

  const viewKey = selectedKPopGroup
    ? `kpop-${selectedKPopGroup.id}`
    : selectedBook
    ? `book-${selectedBook.id}`
    : activeView;

  return (
    <MotionConfig reducedMotion={reducedMotion ? 'always' : 'user'}>
      {readerState ? (
        <DigitalReader
          book={readerState.book}
          initialChapterIndex={readerState.chapterIndex}
          preferences={readerPrefs}
          onUpdatePreferences={handleUpdateReaderPrefs}
          onSaveProgress={handleSaveReaderProgress}
          onClose={() => setReaderState(null)}
        />
      ) : (
        <div className="flex min-h-screen flex-col bg-[#F4F9FF] text-[#102A43]">
          <Navbar
            activeView={activeView}
            onNavigate={handleNavigate}
            currentUser={currentUser}
            onOpenAuth={() => setAuthModalOpen(true)}
            onLogout={handleLogout}
          />

          <main className="flex-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={viewKey}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
              >
                {selectedKPopGroup ? (
                  <KPopGroupDetailView
                    group={selectedKPopGroup}
                    allGroups={kpopGroups}
                    relatedBooks={relatedBooksForGroup}
                    favorites={favorites}
                    activeLoanBookIds={activeLoanBookIds}
                    reducedMotion={reducedMotion}
                    onBack={() => {
                      setSelectedKPopGroup(null);
                      scrollToTopSmooth();
                    }}
                    onSelectGroup={handleSelectKPopGroup}
                    onExploreKPopCatalog={() =>
                      handleNavigateCatalogWithCategory('K-Pop dan Entertainment')
                    }
                    onReadAsBook={(syntheticBook, chapterIndex) =>
                      handleOpenReader(syntheticBook, chapterIndex ?? 0)
                    }
                    onSelectBook={handleSelectBook}
                    onReadBook={(book) => handleOpenReader(book)}
                    onToggleFavorite={handleToggleFavorite}
                  />
                ) : selectedBook ? (
                  <BookDetailView
                    book={selectedBook}
                    relatedBooks={relatedBooks}
                    favorites={favorites}
                    activeLoanBookIds={activeLoanBookIds}
                    isFavorite={favorites.includes(selectedBook.id)}
                    activeLoan={activeLoanForSelected}
                    actionPending={detailActionPending}
                    onBack={() => setSelectedBook(null)}
                    onSelectBook={handleSelectBook}
                    onReadBook={handleOpenReader}
                    onBorrowBook={handleBorrowBook}
                    onReturnLoan={handleReturnLoan}
                    onToggleFavorite={handleToggleFavorite}
                  />
                ) : activeView === 'home' ? (
                  <HomeView
                    books={books}
                    kpopGroups={kpopGroups}
                    kpopLoading={kpopLoading}
                    favorites={favorites}
                    activeLoanBookIds={activeLoanBookIds}
                    reducedMotion={reducedMotion}
                    onToggleReducedMotion={handleToggleReducedMotion}
                    onNavigateCatalog={handleNavigateCatalogWithCategory}
                    onSelectBook={handleSelectBook}
                    onSelectKPopGroup={handleSelectKPopGroup}
                    onReadBook={(book) => handleOpenReader(book)}
                    onToggleFavorite={handleToggleFavorite}
                  />
                ) : activeView === 'catalog' ? (
                  <CatalogView
                    books={filteredBooks}
                    loading={booksLoading}
                    searchQuery={searchQuery}
                    selectedCategory={selectedCategory}
                    selectedFormat={selectedFormat}
                    accessibilityFilter={accessibilityFilter}
                    sortBy={sortBy}
                    favorites={favorites}
                    activeLoanBookIds={activeLoanBookIds}
                    onSearchChange={setSearchQuery}
                    onCategoryChange={setSelectedCategory}
                    onFormatChange={setSelectedFormat}
                    onAccessibilityChange={setAccessibilityFilter}
                    onSortChange={setSortBy}
                    onResetFilters={() => {
                      setSearchQuery('');
                      setSelectedCategory('Semua');
                      setSelectedFormat('Semua');
                      setAccessibilityFilter('Semua');
                      setSortBy('popular');
                    }}
                    onSelectBook={handleSelectBook}
                    onReadBook={(book) => handleOpenReader(book)}
                    onToggleFavorite={handleToggleFavorite}
                  />
                ) : activeView === 'favorites' ? (
                  <FavoritesView
                    currentUser={currentUser}
                    books={books}
                    favorites={favorites}
                    activeLoanBookIds={activeLoanBookIds}
                    onSelectBook={handleSelectBook}
                    onReadBook={(book) => handleOpenReader(book)}
                    onToggleFavorite={handleToggleFavorite}
                    onExploreCatalog={() => handleNavigate('catalog')}
                    onOpenAuth={() => setAuthModalOpen(true)}
                  />
                ) : activeView === 'loans' ? (
                  <LoansView
                    currentUser={currentUser}
                    loans={loans}
                    books={books}
                    actionPendingId={loanActionPendingId}
                    onOpenAuth={() => setAuthModalOpen(true)}
                    onExploreCatalog={() => handleNavigate('catalog')}
                    onReadBook={(book) => handleOpenReader(book)}
                    onRenewLoan={handleRenewLoan}
                    onReturnLoan={handleReturnLoan}
                  />
                ) : (
                  <AdminView
                    currentUser={currentUser}
                    books={books}
                    onAdminAuthenticated={handleAuthSuccess}
                    onBooksChanged={loadAllBooks}
                    onNotify={notify}
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </main>

          <Footer
            reducedMotion={reducedMotion}
            onToggleReducedMotion={handleToggleReducedMotion}
            onNavigate={handleNavigate}
          />

          <AuthModal
            isOpen={authModalOpen}
            onClose={() => setAuthModalOpen(false)}
            onSuccess={handleAuthSuccess}
          />

          {/* Cheerful Blue Notification Toast */}
          <AnimatePresence>
            {toastMessage && (
              <motion.div
                role="status"
                aria-live="polite"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12 }}
                transition={{ duration: 0.2 }}
                className="fixed right-4 bottom-4 z-50 flex max-w-sm items-center justify-between gap-3 rounded-2xl border border-[#0284C7] bg-[#102A43] px-4 py-3 text-sm font-medium text-white shadow-lg"
              >
                <span>{toastMessage}</span>
                <button
                  type="button"
                  onClick={() => setToastMessage(null)}
                  aria-label="Tutup pemberitahuan"
                  className="rounded-lg p-1 hover:bg-white/15 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </MotionConfig>
  );
}
