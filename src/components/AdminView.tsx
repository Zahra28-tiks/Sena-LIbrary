import { useCallback, useEffect, useState } from 'react';
import { Edit2, Plus, RotateCcw, Search, ShieldCheck, Trash2, X } from 'lucide-react';
import {
  claimInitialAdmin,
  createLibraryBook,
  deleteLibraryBook,
  fetchAdminBootstrapStatus,
  fetchAdminOverview,
  loginAdminWithPasscode,
  loginMember,
  returnLibraryLoan,
  updateLibraryBook,
  updateMemberStatus,
} from '../api/client.ts';
import {
  AccessibilityFeature,
  AdminOverviewResponse,
  Book,
  BookCategory,
  ContentFormat,
  PublicUser,
} from '../types/library.ts';

interface AdminViewProps {
  currentUser: PublicUser | null;
  books: Book[];
  onAdminAuthenticated: (user: PublicUser) => void;
  onBooksChanged: () => void;
  onNotify: (message: string) => void;
}

const CATEGORIES: BookCategory[] = [
  'K-Pop dan Entertainment',
  'Korean Food',
  'Culture and Traditions',
  'Korean Language',
  'History',
  'Tourism',
  'Lifestyle',
  'Interesting Facts',
];

const FORMATS: ContentFormat[] = [
  'Buku Digital',
  'Monograf',
  'Ensiklopedia',
  'Buku Panduan',
];

const ACCESSIBILITY_FEATURES: AccessibilityFeature[] = [
  'Ramah Disleksia',
  'Teks Besar',
  'Struktur Bab Jelas',
  'Ringkasan Suara',
];

const COVER_PRESETS = [
  {
    label: 'Seoul Library & Namsan Sky',
    url: '/src/assets/images/hero_korea_sena_1797462310211.jpg',
    tone: 'navy-sky' as const,
  },
  {
    label: 'K-Pop Lightstick & Studio',
    url: '/src/assets/images/korea_kpop_culture_1797462308980.jpg',
    tone: 'cobalt-cloud' as const,
  },
  {
    label: 'Korean Food & Banchan',
    url: '/src/assets/images/korea_food_banchan_1797462310253.jpg',
    tone: 'sky-ice' as const,
  },
  {
    label: 'Hanok & Istana Gyeongbokgung',
    url: '/src/assets/images/korea_hanok_heritage_1797462309490.jpg',
    tone: 'navy-sky' as const,
  },
  {
    label: 'Seoul Cafe & Lifestyle',
    url: '/src/assets/images/korea_lifestyle_cafe_1797462310664.jpg',
    tone: 'ocean-breeze' as const,
  },
];

interface BookFormState {
  title: string;
  author: string;
  category: BookCategory;
  contentType: ContentFormat;
  koreanName: string;
  year: number;
  isbn: string;
  publisher: string;
  pages: number;
  totalCopies: number;
  coverUrl: string;
  coverTone: Book['coverTone'];
  accessibilityFeatures: AccessibilityFeature[];
  synopsis: string;
  profileFactsText: string;
  funFactsText: string;
  sourceLabel: string;
  sourceUrl: string;
  featured: boolean;
  chapterTitle: string;
  chapterBody: string;
}

const EMPTY_FORM: BookFormState = {
  title: '',
  author: '',
  category: 'K-Pop dan Entertainment',
  contentType: 'Buku Digital',
  koreanName: '',
  year: 2026,
  isbn: '',
  publisher: 'SENA Library Press',
  pages: 32,
  totalCopies: 5,
  coverUrl: COVER_PRESETS[0].url,
  coverTone: 'navy-sky',
  accessibilityFeatures: ['Teks Besar', 'Struktur Bab Jelas'],
  synopsis: '',
  profileFactsText: 'Topik: Budaya Korea Selatan\nLokasi Utama: Seoul',
  funFactsText: '',
  sourceLabel: 'Korea.net Official',
  sourceUrl: 'https://www.korea.net/',
  featured: false,
  chapterTitle: 'Bab 1: Pengantar',
  chapterBody: '',
};

export function AdminView({
  currentUser,
  books,
  onAdminAuthenticated,
  onBooksChanged,
  onNotify,
}: AdminViewProps) {
  const [bootstrap, setBootstrap] = useState<{
    envPasscodeConfigured: boolean;
    adminClaimed: boolean;
    needsInitialClaim: boolean;
  } | null>(null);

  const [authName, setAuthName] = useState('');
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [passcodeInput, setPasscodeInput] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  const [activeTab, setActiveTab] = useState<'books' | 'members' | 'loans'>('books');
  const [overview, setOverview] = useState<AdminOverviewResponse | null>(null);
  const [loadingOverview, setLoadingOverview] = useState(false);
  const [tableSearch, setTableSearch] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const [bookModalOpen, setBookModalOpen] = useState(false);
  const [editingBookId, setEditingBookId] = useState<string | null>(null);
  const [bookForm, setBookForm] = useState<BookFormState>(EMPTY_FORM);
  const [bookFormError, setBookFormError] = useState('');
  const [bookSaving, setBookSaving] = useState(false);

  const isAdmin = currentUser?.role === 'admin';

  const loadBootstrap = useCallback(async () => {
    try {
      const status = await fetchAdminBootstrapStatus();
      setBootstrap(status);
    } catch {
      // ignore
    }
  }, []);

  const loadOverview = useCallback(async () => {
    if (!isAdmin) return;
    setLoadingOverview(true);
    try {
      const data = await fetchAdminOverview();
      setOverview(data);
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Gagal memuat data admin.');
    } finally {
      setLoadingOverview(false);
    }
  }, [isAdmin, onNotify]);

  useEffect(() => {
    loadBootstrap();
  }, [loadBootstrap]);

  useEffect(() => {
    if (isAdmin) {
      loadOverview();
    }
  }, [isAdmin, loadOverview]);

  const handleClaimAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);
    try {
      const res = await claimInitialAdmin({
        name: authName,
        email: authEmail,
        password: authPassword,
      });
      onAdminAuthenticated(res.user);
      await loadBootstrap();
      onNotify('Akun administrator pertama berhasil diaktifkan.');
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Gagal mengaktifkan akun admin.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleAdminEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);
    try {
      const res = await loginMember({ email: authEmail, password: authPassword });
      if (res.user.role !== 'admin') {
        setAuthError('Akun ini terdaftar sebagai anggota biasa, bukan administrator.');
        return;
      }
      onAdminAuthenticated(res.user);
      onNotify('Berhasil masuk ke Dashboard Administrator.');
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Gagal masuk sebagai administrator.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handlePasscodeLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);
    try {
      const res = await loginAdminWithPasscode(passcodeInput);
      onAdminAuthenticated(res.user);
      setPasscodeInput('');
      onNotify('Berhasil masuk ke Dashboard Administrator.');
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Passcode tidak sesuai.');
    } finally {
      setAuthLoading(false);
    }
  };

  const openCreateBookModal = () => {
    setEditingBookId(null);
    setBookForm(EMPTY_FORM);
    setBookFormError('');
    setBookModalOpen(true);
  };

  const openEditBookModal = (book: Book) => {
    setEditingBookId(book.id);
    setBookForm({
      title: book.title,
      author: book.author,
      category: book.category,
      contentType: book.contentType,
      koreanName: book.koreanName || '',
      year: book.year,
      isbn: book.isbn,
      publisher: book.publisher,
      pages: book.pages,
      totalCopies: book.totalCopies,
      coverUrl: book.coverUrl,
      coverTone: book.coverTone,
      accessibilityFeatures: [...book.accessibilityFeatures],
      synopsis: book.synopsis,
      profileFactsText: book.profileFacts.map((f) => `${f.label}: ${f.value}`).join('\n'),
      funFactsText: book.funFacts.join('\n'),
      sourceLabel: book.sources[0]?.label || '',
      sourceUrl: book.sources[0]?.url || '',
      featured: book.featured,
      chapterTitle: book.chapters[0]?.title || 'Bagian 1: Pengantar',
      chapterBody: book.chapters[0]?.paragraphs.join('\n\n') || '',
    });
    setBookFormError('');
    setBookModalOpen(true);
  };

  const handleSaveBook = async (e: React.FormEvent) => {
    e.preventDefault();
    setBookFormError('');
    setBookSaving(true);

    try {
      const paragraphs = bookForm.chapterBody
        .split(/\n\n+/)
        .map((p) => p.trim())
        .filter(Boolean);

      const parsedProfileFacts = bookForm.profileFactsText
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean)
        .map((line) => {
          const idx = line.indexOf(':');
          if (idx > 0) {
            return { label: line.slice(0, idx).trim(), value: line.slice(idx + 1).trim() };
          }
          return { label: 'Info', value: line };
        })
        .filter((item) => item.label && item.value);

      const parsedFunFacts = bookForm.funFactsText
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean);

      const parsedSources =
        bookForm.sourceLabel.trim() && bookForm.sourceUrl.trim()
          ? [{ label: bookForm.sourceLabel.trim(), url: bookForm.sourceUrl.trim() }]
          : [];

      if (editingBookId) {
        await updateLibraryBook(editingBookId, {
          title: bookForm.title,
          author: bookForm.author,
          category: bookForm.category,
          contentType: bookForm.contentType,
          koreanName: bookForm.koreanName,
          year: Number(bookForm.year),
          isbn: bookForm.isbn,
          publisher: bookForm.publisher,
          pages: Number(bookForm.pages),
          totalCopies: Number(bookForm.totalCopies),
          coverUrl: bookForm.coverUrl,
          accessibilityFeatures: bookForm.accessibilityFeatures,
          synopsis: bookForm.synopsis,
          profileFacts: parsedProfileFacts,
          funFacts: parsedFunFacts,
          sources: parsedSources,
          featured: bookForm.featured,
        });
        onNotify(`Konten "${bookForm.title}" berhasil diperbarui.`);
      } else {
        await createLibraryBook({
          title: bookForm.title,
          author: bookForm.author,
          category: bookForm.category,
          contentType: bookForm.contentType,
          koreanName: bookForm.koreanName,
          year: Number(bookForm.year),
          isbn: bookForm.isbn,
          publisher: bookForm.publisher,
          pages: Number(bookForm.pages),
          totalCopies: Number(bookForm.totalCopies),
          coverUrl: bookForm.coverUrl,
          coverTone: bookForm.coverTone,
          accessibilityFeatures: bookForm.accessibilityFeatures,
          synopsis: bookForm.synopsis,
          profileFacts: parsedProfileFacts,
          funFacts: parsedFunFacts,
          sources: parsedSources,
          featured: bookForm.featured,
          chapters: [
            {
              id: 'ch-1',
              title: bookForm.chapterTitle || 'Bab 1: Pengantar',
              estimatedMinutes: 3,
              paragraphs:
                paragraphs.length > 0
                  ? paragraphs
                  : [bookForm.synopsis || 'Buku digital Korea Selatan di SENA LIBRARY.'],
            },
          ],
        });
        onNotify(`Buku "${bookForm.title}" berhasil ditambahkan ke katalog perpustakaan.`);
      }
      setBookModalOpen(false);
      onBooksChanged();
      await loadOverview();
    } catch (err) {
      setBookFormError(err instanceof Error ? err.message : 'Gagal menyimpan konten.');
    } finally {
      setBookSaving(false);
    }
  };

  const handleDeleteBook = async (bookId: string) => {
    try {
      await deleteLibraryBook(bookId);
      setConfirmDeleteId(null);
      onBooksChanged();
      await loadOverview();
      onNotify('Konten berhasil dihapus dari direktori.');
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Gagal menghapus konten.');
    }
  };

  const handleToggleMemberStatus = async (member: PublicUser) => {
    const nextStatus = member.status === 'active' ? 'suspended' : 'active';
    try {
      await updateMemberStatus(member.id, { status: nextStatus });
      await loadOverview();
      onNotify(
        `Status anggota ${member.name} diubah menjadi ${
          nextStatus === 'active' ? 'Aktif' : 'Ditangguhkan'
        }.`
      );
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Gagal mengubah status anggota.');
    }
  };

  const handleToggleMemberRole = async (member: PublicUser) => {
    const nextRole = member.role === 'admin' ? 'member' : 'admin';
    try {
      await updateMemberStatus(member.id, { role: nextRole });
      await loadOverview();
      onNotify(
        `Peran ${member.name} diperbarui menjadi ${
          nextRole === 'admin' ? 'Administrator' : 'Anggota'
        }.`
      );
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Gagal memperbarui peran anggota.');
    }
  };

  const handleAdminReturnLoan = async (loanId: string) => {
    try {
      await returnLibraryLoan(loanId);
      onBooksChanged();
      await loadOverview();
      onNotify('Pengembalian koleksi dicatat oleh administrator.');
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Gagal mencatat pengembalian.');
    }
  };

  if (!isAdmin) {
    return (
      <section className="mx-auto max-w-lg px-4 py-12 sm:px-6">
        <div className="rounded-3xl border border-[#D4E4F4] bg-white p-6 shadow-sm sm:p-8">
          <div className="flex items-center gap-2.5 text-[#0369A1]">
            <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            <span className="text-sm font-semibold">Panel Pengelola SENA LIBRARY</span>
          </div>

          {bootstrap?.needsInitialClaim ? (
            <>
              <h1 className="mt-3 font-editorial text-2xl font-bold text-[#102A43]">
                Aktivasi Administrator Pertama
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-[#486581]">
                Belum ada akun administrator terdaftar. Buat akun pengelola pertama untuk mulai
                mengelola artikel Korea Selatan, profil fakta, anggota, dan pinjaman.
              </p>

              {authError && (
                <div
                  role="alert"
                  className="mt-4 rounded-xl border border-[#FCA5A5] bg-[#FEF2F2] px-3.5 py-2.5 text-sm text-[#B91C1C]"
                >
                  {authError}
                </div>
              )}

              <form onSubmit={handleClaimAdmin} className="mt-5 space-y-4">
                <div>
                  <label htmlFor="claim-name" className="block text-sm font-semibold text-[#102A43]">
                    Nama Pengelola
                  </label>
                  <input
                    id="claim-name"
                    type="text"
                    required
                    minLength={2}
                    value={authName}
                    onChange={(e) => setAuthName(e.target.value)}
                    placeholder="Nama lengkap administrator"
                    className="mt-1.5 h-11 w-full rounded-xl border border-[#CBDDF0] bg-white px-3.5 text-sm focus:border-[#0284C7] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="claim-email" className="block text-sm font-semibold text-[#102A43]">
                    Email Administrator
                  </label>
                  <input
                    id="claim-email"
                    type="email"
                    required
                    value={authEmail}
                    onChange={(e) => setAuthEmail(e.target.value)}
                    placeholder="admin@senalibrary.id"
                    className="mt-1.5 h-11 w-full rounded-xl border border-[#CBDDF0] bg-white px-3.5 text-sm focus:border-[#0284C7] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="claim-password"
                    className="block text-sm font-semibold text-[#102A43]"
                  >
                    Kata Sandi
                  </label>
                  <input
                    id="claim-password"
                    type="password"
                    required
                    minLength={6}
                    value={authPassword}
                    onChange={(e) => setAuthPassword(e.target.value)}
                    placeholder="Minimal 6 karakter"
                    className="mt-1.5 h-11 w-full rounded-xl border border-[#CBDDF0] bg-white px-3.5 text-sm focus:border-[#0284C7] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={authLoading}
                  className="w-full rounded-xl bg-[#102A43] py-3 text-sm font-semibold text-white hover:bg-[#1E4068] disabled:opacity-60 cursor-pointer"
                >
                  {authLoading ? 'Mengaktifkan...' : 'Aktifkan Dashboard Administrator'}
                </button>
              </form>
            </>
          ) : bootstrap?.envPasscodeConfigured ? (
            <>
              <h1 className="mt-3 font-editorial text-2xl font-bold text-[#102A43]">
                Masuk Dashboard Administrator
              </h1>
              <p className="mt-2 text-sm text-[#486581]">
                Masukkan passcode administrator untuk mengakses pengelolaan konten dan anggota.
              </p>

              {authError && (
                <div
                  role="alert"
                  className="mt-4 rounded-xl border border-[#FCA5A5] bg-[#FEF2F2] px-3.5 py-2.5 text-sm text-[#B91C1C]"
                >
                  {authError}
                </div>
              )}

              <form onSubmit={handlePasscodeLogin} className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="admin-passcode"
                    className="block text-sm font-semibold text-[#102A43]"
                  >
                    Passcode Administrator
                  </label>
                  <input
                    id="admin-passcode"
                    type="password"
                    required
                    value={passcodeInput}
                    onChange={(e) => setPasscodeInput(e.target.value)}
                    placeholder="Masukkan passcode"
                    className="mt-1.5 h-11 w-full rounded-xl border border-[#CBDDF0] bg-white px-3.5 text-sm focus:border-[#0284C7] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={authLoading}
                  className="w-full rounded-xl bg-[#102A43] py-3 text-sm font-semibold text-white hover:bg-[#1E4068] disabled:opacity-60 cursor-pointer"
                >
                  {authLoading ? 'Memverifikasi...' : 'Masuk dengan Passcode'}
                </button>
              </form>
            </>
          ) : (
            <>
              <h1 className="mt-3 font-editorial text-2xl font-bold text-[#102A43]">
                Masuk sebagai Administrator
              </h1>
              <p className="mt-2 text-sm text-[#486581]">
                Halaman ini khusus pengelola perpustakaan. Masuk dengan email dan kata sandi
                administrator Anda.
              </p>

              {authError && (
                <div
                  role="alert"
                  className="mt-4 rounded-xl border border-[#FCA5A5] bg-[#FEF2F2] px-3.5 py-2.5 text-sm text-[#B91C1C]"
                >
                  {authError}
                </div>
              )}

              <form onSubmit={handleAdminEmailLogin} className="mt-5 space-y-4">
                <div>
                  <label htmlFor="adm-email" className="block text-sm font-semibold text-[#102A43]">
                    Email Administrator
                  </label>
                  <input
                    id="adm-email"
                    type="email"
                    required
                    value={authEmail}
                    onChange={(e) => setAuthEmail(e.target.value)}
                    className="mt-1.5 h-11 w-full rounded-xl border border-[#CBDDF0] bg-white px-3.5 text-sm focus:border-[#0284C7] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="adm-pass" className="block text-sm font-semibold text-[#102A43]">
                    Kata Sandi
                  </label>
                  <input
                    id="adm-pass"
                    type="password"
                    required
                    value={authPassword}
                    onChange={(e) => setAuthPassword(e.target.value)}
                    className="mt-1.5 h-11 w-full rounded-xl border border-[#CBDDF0] bg-white px-3.5 text-sm focus:border-[#0284C7] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={authLoading}
                  className="w-full rounded-xl bg-[#102A43] py-3 text-sm font-semibold text-white hover:bg-[#1E4068] disabled:opacity-60 cursor-pointer"
                >
                  {authLoading ? 'Memverifikasi...' : 'Masuk ke Dashboard'}
                </button>
              </form>
            </>
          )}
        </div>
      </section>
    );
  }

  const q = tableSearch.trim().toLowerCase();
  const filteredBooks = books.filter(
    (b) =>
      !q ||
      b.title.toLowerCase().includes(q) ||
      b.author.toLowerCase().includes(q) ||
      b.category.toLowerCase().includes(q)
  );
  const filteredMembers = (overview?.members || []).filter(
    (m) => !q || m.name.toLowerCase().includes(q) || m.email.toLowerCase().includes(q)
  );
  const filteredLoans = (overview?.loans || []).filter(
    (l) =>
      !q ||
      l.bookTitle.toLowerCase().includes(q) ||
      l.userName.toLowerCase().includes(q) ||
      l.userEmail.toLowerCase().includes(q)
  );

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="flex flex-col justify-between gap-4 rounded-3xl border border-[#CBE0F5] bg-gradient-to-r from-[#E0F2FE] via-[#F4F9FF] to-[#FFFFFF] p-6 sm:flex-row sm:items-end sm:p-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#0369A1]">
            Dashboard Administrator
          </p>
          <h1 className="mt-1 font-editorial text-3xl font-bold text-[#102A43]">
            Pengelolaan Koleksi Buku, Anggota & Peminjaman
          </h1>
        </div>

        <button
          type="button"
          onClick={openCreateBookModal}
          className="inline-flex items-center gap-2 rounded-xl bg-[#102A43] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1E4068] whitespace-nowrap cursor-pointer"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>Tambah Buku Baru</span>
        </button>
      </div>

      {/* 4 KPI Strip */}
      <div className="mt-6 grid grid-cols-2 divide-y divide-[#D4E4F4] rounded-2xl border border-[#D4E4F4] bg-white sm:grid-cols-4 sm:divide-x sm:divide-y-0">
        <div className="p-5">
          <p className="text-xs font-semibold text-[#486581]">Total Judul Buku</p>
          <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-[#102A43]">
            {overview?.stats.totalTitles ?? books.length}
          </p>
        </div>
        <div className="p-5">
          <p className="text-xs font-semibold text-[#486581]">Total Pembacaan</p>
          <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-[#0284C7]">
            {overview?.stats.totalReads ?? books.reduce((s, b) => s + b.readCount, 0)}
          </p>
        </div>
        <div className="p-5">
          <p className="text-xs font-semibold text-[#486581]">Anggota Terdaftar</p>
          <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-[#102A43]">
            {overview?.stats.totalMembers ?? 0}
          </p>
        </div>
        <div className="p-5">
          <p className="text-xs font-semibold text-[#486581]">Pinjaman Aktif</p>
          <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-[#0284C7]">
            {overview?.stats.activeLoans ?? 0}
          </p>
        </div>
      </div>

      {/* Tabs & Table Search */}
      <div className="mt-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div role="tablist" aria-label="Menu administrator" className="flex gap-1 rounded-xl bg-[#E0EEFC] p-1">
          {[
            { id: 'books', label: 'Koleksi Buku' },
            { id: 'members', label: 'Anggota' },
            { id: 'loans', label: 'Pinjaman' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id as 'books' | 'members' | 'loans')}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-white text-[#102A43] shadow-xs'
                  : 'text-[#486581] hover:text-[#102A43]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#486581]"
            aria-hidden="true"
          />
          <label htmlFor="admin-table-search" className="sr-only">
            Cari data pada tabel
          </label>
          <input
            id="admin-table-search"
            type="search"
            value={tableSearch}
            onChange={(e) => setTableSearch(e.target.value)}
            placeholder="Cari di tabel ini..."
            className="h-10 w-full rounded-xl border border-[#CBDDF0] bg-white pr-3 pl-9 text-sm text-[#102A43] focus:border-[#0284C7] focus:outline-none"
          />
        </div>
      </div>

      {/* Tab Content */}
      <div className="mt-5 overflow-x-auto rounded-2xl border border-[#D4E4F4] bg-white">
        {loadingOverview && !overview ? (
          <div className="p-8 text-center text-sm text-[#486581]">Memuat data dashboard...</div>
        ) : activeTab === 'books' ? (
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[#D4E4F4] bg-[#F4F9FF] text-xs text-[#486581]">
              <tr>
                <th className="px-4 py-3 font-semibold">Judul & Format</th>
                <th className="px-4 py-3 font-semibold">Kategori</th>
                <th className="px-4 py-3 font-semibold text-right">Fakta</th>
                <th className="px-4 py-3 font-semibold text-right">Dibaca</th>
                <th className="px-4 py-3 font-semibold text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E6F0FA]">
              {filteredBooks.map((book) => (
                <tr key={book.id} className="hover:bg-[#F4F9FF]">
                  <td className="px-4 py-3">
                    <p className="font-semibold text-[#102A43]">{book.title}</p>
                    <p className="text-xs text-[#486581]">
                      {book.contentType} · {book.author}
                    </p>
                  </td>
                  <td className="px-4 py-3 text-xs text-[#0369A1] font-medium">{book.category}</td>
                  <td className="px-4 py-3 text-right font-mono text-xs tabular-nums text-[#102A43]">
                    {book.funFacts.length}
                  </td>
                  <td className="px-4 py-3 text-right font-mono text-xs tabular-nums text-[#486581]">
                    {book.readCount}
                  </td>
                  <td className="px-4 py-3 text-right">
                    {confirmDeleteId === book.id ? (
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleDeleteBook(book.id)}
                          className="rounded-lg bg-[#B91C1C] px-2.5 py-1 text-xs font-semibold text-white cursor-pointer"
                        >
                          Ya, Hapus
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="rounded-lg border border-[#CBDDF0] px-2.5 py-1 text-xs text-[#486581] cursor-pointer"
                        >
                          Batal
                        </button>
                      </div>
                    ) : (
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => openEditBookModal(book)}
                          aria-label={`Edit ${book.title}`}
                          className="rounded-xl border border-[#CBDDF0] p-2 text-[#102A43] hover:bg-[#E0F2FE] cursor-pointer"
                        >
                          <Edit2 className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(book.id)}
                          aria-label={`Hapus ${book.title}`}
                          className="rounded-xl border border-[#FECACA] p-2 text-[#B91C1C] hover:bg-[#FEF2F2] cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
              {filteredBooks.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-sm text-[#486581]">
                    Tidak ada artikel ditemukan.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        ) : activeTab === 'members' ? (
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[#D4E4F4] bg-[#F4F9FF] text-xs text-[#486581]">
              <tr>
                <th className="px-4 py-3 font-semibold">Nama & Email</th>
                <th className="px-4 py-3 font-semibold">Peran</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold text-right">Pinjaman Aktif</th>
                <th className="px-4 py-3 font-semibold text-right">Kelola</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E6F0FA]">
              {filteredMembers.map((member) => {
                const isSelf = member.id === currentUser?.id;
                return (
                  <tr key={member.id} className="hover:bg-[#F4F9FF]">
                    <td className="px-4 py-3">
                      <p className="font-semibold text-[#102A43]">{member.name}</p>
                      <p className="text-xs text-[#486581]">{member.email}</p>
                    </td>
                    <td className="px-4 py-3 text-xs text-[#102A43]">
                      {member.role === 'admin' ? 'Administrator' : 'Anggota'}
                    </td>
                    <td className="px-4 py-3 text-xs font-semibold">
                      <span
                        className={
                          member.status === 'active' ? 'text-[#0369A1]' : 'text-[#B91C1C]'
                        }
                      >
                        {member.status === 'active' ? 'Aktif' : 'Ditangguhkan'}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right font-mono text-xs tabular-nums text-[#102A43]">
                      {member.activeLoansCount}
                    </td>
                    <td className="px-4 py-3 text-right">
                      {isSelf ? (
                        <span className="text-xs text-[#486581]">Akun Anda</span>
                      ) : (
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleToggleMemberStatus(member)}
                            className="rounded-xl border border-[#CBDDF0] px-2.5 py-1.5 text-xs font-semibold text-[#102A43] hover:bg-[#E0F2FE] cursor-pointer"
                          >
                            {member.status === 'active' ? 'Tangguhkan' : 'Aktifkan'}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleToggleMemberRole(member)}
                            className="rounded-xl border border-[#CBDDF0] px-2.5 py-1.5 text-xs font-medium text-[#486581] hover:bg-[#F0F9FF] cursor-pointer"
                          >
                            {member.role === 'admin' ? 'Jadikan Anggota' : 'Jadikan Admin'}
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}
              {filteredMembers.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-sm text-[#486581]">
                    Belum ada anggota terdaftar.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[#D4E4F4] bg-[#F4F9FF] text-xs text-[#486581]">
              <tr>
                <th className="px-4 py-3 font-semibold">Konten</th>
                <th className="px-4 py-3 font-semibold">Peminjam</th>
                <th className="px-4 py-3 font-semibold">Jatuh Tempo</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E6F0FA]">
              {filteredLoans.map((loan) => (
                <tr key={loan.id} className="hover:bg-[#F4F9FF]">
                  <td className="px-4 py-3 font-semibold text-[#102A43]">{loan.bookTitle}</td>
                  <td className="px-4 py-3">
                    <p className="text-xs font-semibold text-[#102A43]">{loan.userName}</p>
                    <p className="text-xs text-[#486581]">{loan.userEmail}</p>
                  </td>
                  <td className="px-4 py-3 font-mono text-xs tabular-nums text-[#486581]">
                    {new Date(loan.dueAt).toLocaleDateString('id-ID')}
                  </td>
                  <td className="px-4 py-3 text-xs font-semibold">
                    <span className={loan.status === 'active' ? 'text-[#B45309]' : 'text-[#0369A1]'}>
                      {loan.status === 'active' ? 'Dipinjam' : 'Dikembalikan'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    {loan.status === 'active' ? (
                      <button
                        type="button"
                        onClick={() => handleAdminReturnLoan(loan.id)}
                        className="inline-flex items-center gap-1 rounded-xl border border-[#CBDDF0] px-2.5 py-1.5 text-xs font-semibold text-[#102A43] hover:bg-[#E0F2FE] cursor-pointer"
                      >
                        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Tandai Dikembalikan</span>
                      </button>
                    ) : (
                      <span className="text-xs text-[#486581]">Selesai</span>
                    )}
                  </td>
                </tr>
              ))}
              {filteredLoans.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-sm text-[#486581]">
                    Belum ada catatan peminjaman.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>

      {/* Add / Edit Article Modal */}
      {bookModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="book-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#102A43]/45 p-4 backdrop-blur-[2px]"
        >
          <div className="my-8 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#D4E4F4] bg-[#F4F9FF] p-6 shadow-xl sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <h2
                id="book-modal-title"
                className="font-editorial text-2xl font-bold text-[#102A43]"
              >
                {editingBookId ? 'Edit Data Buku Digital' : 'Tambah Buku Digital Korea'}
              </h2>
              <button
                type="button"
                onClick={() => setBookModalOpen(false)}
                aria-label="Tutup form buku"
                className="rounded-xl p-1.5 text-[#486581] hover:bg-[#E0F2FE] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {bookFormError && (
              <div
                role="alert"
                className="mt-4 rounded-xl border border-[#FCA5A5] bg-[#FEF2F2] px-3.5 py-2.5 text-sm text-[#B91C1C]"
              >
                {bookFormError}
              </div>
            )}

            <form onSubmit={handleSaveBook} className="mt-5 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="book-title" className="block text-sm font-semibold text-[#102A43]">
                    Judul Buku
                  </label>
                  <input
                    id="book-title"
                    type="text"
                    required
                    value={bookForm.title}
                    onChange={(e) => setBookForm({ ...bookForm, title: e.target.value })}
                    className="mt-1 h-10 w-full rounded-xl border border-[#CBDDF0] bg-white px-3 text-sm focus:border-[#0284C7] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="book-author" className="block text-sm font-semibold text-[#102A43]">
                    Penulis / Kurator
                  </label>
                  <input
                    id="book-author"
                    type="text"
                    required
                    value={bookForm.author}
                    onChange={(e) => setBookForm({ ...bookForm, author: e.target.value })}
                    className="mt-1 h-10 w-full rounded-xl border border-[#CBDDF0] bg-white px-3 text-sm focus:border-[#0284C7] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label htmlFor="book-cat" className="block text-sm font-semibold text-[#102A43]">
                    Kategori
                  </label>
                  <select
                    id="book-cat"
                    value={bookForm.category}
                    onChange={(e) =>
                      setBookForm({ ...bookForm, category: e.target.value as BookCategory })
                    }
                    className="mt-1 h-10 w-full rounded-xl border border-[#CBDDF0] bg-white px-3 text-sm focus:border-[#0284C7] focus:outline-none"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="book-fmt" className="block text-sm font-semibold text-[#102A43]">
                    Format
                  </label>
                  <select
                    id="book-fmt"
                    value={bookForm.contentType}
                    onChange={(e) =>
                      setBookForm({ ...bookForm, contentType: e.target.value as ContentFormat })
                    }
                    className="mt-1 h-10 w-full rounded-xl border border-[#CBDDF0] bg-white px-3 text-sm focus:border-[#0284C7] focus:outline-none"
                  >
                    {FORMATS.map((f) => (
                      <option key={f} value={f}>
                        {f}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="book-korean" className="block text-sm font-semibold text-[#102A43]">
                    Istilah Hangul (Opsional)
                  </label>
                  <input
                    id="book-korean"
                    type="text"
                    value={bookForm.koreanName}
                    onChange={(e) => setBookForm({ ...bookForm, koreanName: e.target.value })}
                    placeholder="Contoh: 한복 (Hanbok)"
                    className="mt-1 h-10 w-full rounded-xl border border-[#CBDDF0] bg-white px-3 text-sm focus:border-[#0284C7] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="book-cover" className="block text-sm font-semibold text-[#102A43]">
                    Gambar Ilustrasi
                  </label>
                  <select
                    id="book-cover"
                    value={bookForm.coverUrl}
                    onChange={(e) => {
                      const preset = COVER_PRESETS.find((p) => p.url === e.target.value);
                      setBookForm({
                        ...bookForm,
                        coverUrl: e.target.value,
                        coverTone: preset?.tone || 'navy-sky',
                      });
                    }}
                    className="mt-1 h-10 w-full rounded-xl border border-[#CBDDF0] bg-white px-3 text-sm focus:border-[#0284C7] focus:outline-none"
                  >
                    {COVER_PRESETS.map((preset) => (
                      <option key={preset.url} value={preset.url}>
                        {preset.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="book-copies" className="block text-sm font-semibold text-[#102A43]">
                    Kuota Pinjam
                  </label>
                  <input
                    id="book-copies"
                    type="number"
                    min={1}
                    max={200}
                    value={bookForm.totalCopies}
                    onChange={(e) =>
                      setBookForm({ ...bookForm, totalCopies: Number(e.target.value) })
                    }
                    className="mt-1 h-10 w-full rounded-xl border border-[#CBDDF0] bg-white px-3 text-sm focus:border-[#0284C7] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <p className="text-sm font-semibold text-[#102A43]">Dukungan Aksesibilitas</p>
                <div className="mt-2 flex flex-wrap gap-3">
                  {ACCESSIBILITY_FEATURES.map((feat) => {
                    const checked = bookForm.accessibilityFeatures.includes(feat);
                    return (
                      <label
                        key={feat}
                        className="inline-flex items-center gap-2 text-sm text-[#334E68] cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => {
                            const next = checked
                              ? bookForm.accessibilityFeatures.filter((f) => f !== feat)
                              : [...bookForm.accessibilityFeatures, feat];
                            setBookForm({ ...bookForm, accessibilityFeatures: next });
                          }}
                          className="h-4 w-4 accent-[#0284C7]"
                        />
                        <span>{feat}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div>
                <label htmlFor="book-synopsis" className="block text-sm font-semibold text-[#102A43]">
                  Deskripsi Singkat
                </label>
                <textarea
                  id="book-synopsis"
                  rows={2}
                  required
                  value={bookForm.synopsis}
                  onChange={(e) => setBookForm({ ...bookForm, synopsis: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-[#CBDDF0] bg-white p-3 text-sm focus:border-[#0284C7] focus:outline-none"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="book-profile-facts" className="block text-sm font-semibold text-[#102A43]">
                    Profil Fakta (1 per baris: Label: Nilai)
                  </label>
                  <textarea
                    id="book-profile-facts"
                    rows={3}
                    value={bookForm.profileFactsText}
                    onChange={(e) => setBookForm({ ...bookForm, profileFactsText: e.target.value })}
                    placeholder="Asal: Seoul&#10;Era: Dinasti Joseon"
                    className="mt-1 w-full rounded-xl border border-[#CBDDF0] bg-white p-3 text-sm focus:border-[#0284C7] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="book-fun-facts" className="block text-sm font-semibold text-[#102A43]">
                    Fun Facts (1 fakta per baris)
                  </label>
                  <textarea
                    id="book-fun-facts"
                    rows={3}
                    value={bookForm.funFactsText}
                    onChange={(e) => setBookForm({ ...bookForm, funFactsText: e.target.value })}
                    placeholder="Tulis fakta unik baris per baris..."
                    className="mt-1 w-full rounded-xl border border-[#CBDDF0] bg-white p-3 text-sm focus:border-[#0284C7] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="book-src-label" className="block text-sm font-semibold text-[#102A43]">
                    Nama Sumber Referensi
                  </label>
                  <input
                    id="book-src-label"
                    type="text"
                    value={bookForm.sourceLabel}
                    onChange={(e) => setBookForm({ ...bookForm, sourceLabel: e.target.value })}
                    className="mt-1 h-10 w-full rounded-xl border border-[#CBDDF0] bg-white px-3 text-sm focus:border-[#0284C7] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="book-src-url" className="block text-sm font-semibold text-[#102A43]">
                    URL Referensi (https://...)
                  </label>
                  <input
                    id="book-src-url"
                    type="url"
                    value={bookForm.sourceUrl}
                    onChange={(e) => setBookForm({ ...bookForm, sourceUrl: e.target.value })}
                    className="mt-1 h-10 w-full rounded-xl border border-[#CBDDF0] bg-white px-3 text-sm focus:border-[#0284C7] focus:outline-none"
                  />
                </div>
              </div>

              {!editingBookId && (
                <div>
                  <label htmlFor="book-chapter" className="block text-sm font-semibold text-[#102A43]">
                    Isi Bab Pertama E-Book (untuk Digital Reader)
                  </label>
                  <textarea
                    id="book-chapter"
                    rows={3}
                    value={bookForm.chapterBody}
                    onChange={(e) => setBookForm({ ...bookForm, chapterBody: e.target.value })}
                    placeholder="Tulis isi bab pembuka buku agar dapat dibaca di Digital Reader..."
                    className="mt-1 w-full rounded-xl border border-[#CBDDF0] bg-white p-3 text-sm focus:border-[#0284C7] focus:outline-none"
                  />
                </div>
              )}

              <div className="flex justify-end gap-3 border-t border-[#D4E4F4] pt-4">
                <button
                  type="button"
                  onClick={() => setBookModalOpen(false)}
                  className="rounded-xl border border-[#CBDDF0] px-4 py-2.5 text-sm font-semibold text-[#102A43] hover:bg-[#E0F2FE] cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={bookSaving}
                  className="rounded-xl bg-[#102A43] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1E4068] disabled:opacity-60 cursor-pointer"
                >
                  {bookSaving ? 'Menyimpan...' : editingBookId ? 'Simpan Perubahan' : 'Simpan Buku'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
