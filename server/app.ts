import crypto from 'crypto';
import dotenv from 'dotenv';
import express, { Express, NextFunction, Request, Response } from 'express';
import {
  borrowBook,
  createBook,
  createSessionToken,
  createUser,
  deleteBook,
  ensurePasscodeAdminUser,
  getAdminOverview,
  getBookById,
  getEnvAdminPasscode,
  getLoansForUser,
  getUserByEmail,
  getUserById,
  hasClaimedAdmin,
  listBooks,
  recordBookRead,
  renewLoan,
  returnLoan,
  toPublicUser,
  toggleFavorite,
  updateBook,
  updateMemberByAdmin,
  updateUserPreferences,
  verifyPassword,
  verifySessionToken,
} from './db.ts';
import { getKPopGroupById, listKPopGroups } from './kpopGroups.ts';
import {
  AccessibilityFeature,
  BookCategory,
  ContentFormat,
  ProfileFactItem,
  PublicUser,
  ReferenceSource,
} from '../src/types/library.ts';

dotenv.config();

interface AuthenticatedRequest extends Request {
  authUser?: PublicUser;
}

const VALID_CATEGORIES: BookCategory[] = [
  'K-Pop dan Entertainment',
  'Korean Food',
  'Culture and Traditions',
  'Korean Language',
  'History',
  'Tourism',
  'Lifestyle',
  'Interesting Facts',
];

const VALID_FORMATS: ContentFormat[] = [
  'Buku Digital',
  'Monograf',
  'Ensiklopedia',
  'Buku Panduan',
];

const VALID_ACCESSIBILITY: AccessibilityFeature[] = [
  'Ramah Disleksia',
  'Teks Besar',
  'Struktur Bab Jelas',
  'Ringkasan Suara',
];

function extractBearerToken(req: Request): string | null {
  const header = req.headers.authorization;
  if (!header || typeof header !== 'string') return null;
  if (!header.startsWith('Bearer ')) return null;
  return header.slice(7).trim();
}

function attachAuthIfPresent(req: AuthenticatedRequest, _res: Response, next: NextFunction): void {
  const token = extractBearerToken(req);
  if (token) {
    const claims = verifySessionToken(token);
    if (claims) {
      const user = getUserById(claims.sub);
      if (user && user.status === 'active') {
        req.authUser = toPublicUser(user);
      }
    }
  }
  next();
}

function requireAuth(req: AuthenticatedRequest, res: Response, next: NextFunction): void {
  const token = extractBearerToken(req);
  if (!token) {
    res.status(401).json({ error: 'Silakan masuk terlebih dahulu untuk mengakses fitur ini.' });
    return;
  }
  const claims = verifySessionToken(token);
  if (!claims) {
    res.status(401).json({ error: 'Sesi Anda telah berakhir. Silakan masuk kembali.' });
    return;
  }
  const user = getUserById(claims.sub);
  if (!user) {
    res.status(401).json({ error: 'Akun tidak ditemukan.' });
    return;
  }
  if (user.status === 'suspended') {
    res.status(403).json({ error: 'Akun anggota ini sedang ditangguhkan oleh administrator.' });
    return;
  }
  req.authUser = toPublicUser(user);
  next();
}

function requireAdmin(req: AuthenticatedRequest, res: Response, next: NextFunction): void {
  requireAuth(req, res, () => {
    if (req.authUser?.role !== 'admin') {
      res.status(403).json({ error: 'Akses khusus administrator.' });
      return;
    }
    next();
  });
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidHttpUrl(url: string): boolean {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function isValidCoverUrl(url: string): boolean {
  if (!url) return false;
  if (url.startsWith('/src/assets/')) return true;
  return isValidHttpUrl(url);
}

function sanitizeProfileFacts(raw: unknown): ProfileFactItem[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter(
      (item): item is { label: string; value: string } =>
        Boolean(item) &&
        typeof item.label === 'string' &&
        typeof item.value === 'string' &&
        item.label.trim().length > 0 &&
        item.value.trim().length > 0
    )
    .slice(0, 8)
    .map((item) => ({ label: item.label.trim(), value: item.value.trim() }));
}

function sanitizeFunFacts(raw: unknown): string[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((f): f is string => typeof f === 'string' && f.trim().length > 0)
    .slice(0, 10)
    .map((f) => f.trim());
}

function sanitizeSources(raw: unknown): ReferenceSource[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter(
      (s): s is { label: string; url: string } =>
        Boolean(s) &&
        typeof s.label === 'string' &&
        typeof s.url === 'string' &&
        s.label.trim().length > 0 &&
        isValidHttpUrl(s.url.trim())
    )
    .slice(0, 6)
    .map((s) => ({ label: s.label.trim(), url: s.url.trim() }));
}

export function createApiApp(): Express {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.post('/api/auth/register', (req, res) => {
    const { name, email, password, accessibilityPrefs } = req.body ?? {};
    if (typeof name !== 'string' || name.trim().length < 2 || name.trim().length > 80) {
      res.status(400).json({ error: 'Nama lengkap minimal 2 karakter dan maksimal 80 karakter.' });
      return;
    }
    if (typeof email !== 'string' || !isValidEmail(email.trim())) {
      res.status(400).json({ error: 'Format alamat email tidak valid.' });
      return;
    }
    if (typeof password !== 'string' || password.length < 6 || password.length > 100) {
      res.status(400).json({ error: 'Kata sandi minimal 6 karakter.' });
      return;
    }

    if (getUserByEmail(email)) {
      res.status(409).json({ error: 'Alamat email ini sudah terdaftar. Silakan masuk.' });
      return;
    }

    const user = createUser({
      name,
      email,
      password,
      role: 'member',
      accessibilityPrefs: typeof accessibilityPrefs === 'object' ? accessibilityPrefs : undefined,
    });
    const token = createSessionToken({ id: user.id, role: user.role });
    res.status(201).json({ token, user });
  });

  app.post('/api/auth/login', (req, res) => {
    const { email, password } = req.body ?? {};
    if (typeof email !== 'string' || typeof password !== 'string' || !email.trim() || !password) {
      res.status(400).json({ error: 'Masukkan email dan kata sandi Anda.' });
      return;
    }

    const user = getUserByEmail(email);
    if (!user || !verifyPassword(password, user.passwordHash, user.salt)) {
      res.status(401).json({ error: 'Email atau kata sandi tidak sesuai.' });
      return;
    }

    if (user.status === 'suspended') {
      res.status(403).json({ error: 'Akun anggota ini sedang ditangguhkan. Hubungi administrator.' });
      return;
    }

    const token = createSessionToken({ id: user.id, role: user.role });
    res.json({ token, user: toPublicUser(user) });
  });

  app.get('/api/auth/me', requireAuth, (req: AuthenticatedRequest, res) => {
    const loans = getLoansForUser(req.authUser!.id);
    res.json({ user: req.authUser, loans });
  });

  app.patch('/api/auth/preferences', requireAuth, (req: AuthenticatedRequest, res) => {
    const { fontSize, lineHeight, theme, fontFamily, readingGuide } = req.body ?? {};
    const sanitized: Record<string, unknown> = {};
    if (typeof fontSize === 'number' && fontSize >= 14 && fontSize <= 28) sanitized.fontSize = fontSize;
    if (typeof lineHeight === 'number' && lineHeight >= 1.4 && lineHeight <= 2.4) sanitized.lineHeight = lineHeight;
    if (theme === 'light-blue' || theme === 'white' || theme === 'night-navy') sanitized.theme = theme;
    if (fontFamily === 'serif' || fontFamily === 'sans') sanitized.fontFamily = fontFamily;
    if (typeof readingGuide === 'boolean') sanitized.readingGuide = readingGuide;

    const updated = updateUserPreferences(req.authUser!.id, sanitized);
    if (!updated) {
      res.status(404).json({ error: 'Pengguna tidak ditemukan.' });
      return;
    }
    res.json({ user: updated });
  });

  app.get('/api/admin/bootstrap-status', (_req, res) => {
    const envPasscode = getEnvAdminPasscode();
    const envPasscodeConfigured = envPasscode.length > 0;
    const adminExists = hasClaimedAdmin();
    res.json({
      envPasscodeConfigured,
      adminClaimed: adminExists,
      needsInitialClaim: !envPasscodeConfigured && !adminExists,
    });
  });

  app.post('/api/admin/claim', (req, res) => {
    const envPasscode = getEnvAdminPasscode();
    if (envPasscode.length > 0 || hasClaimedAdmin()) {
      res.status(409).json({ error: 'Akun administrator sudah diaktifkan sebelumnya.' });
      return;
    }

    const { name, email, password } = req.body ?? {};
    if (typeof name !== 'string' || name.trim().length < 2) {
      res.status(400).json({ error: 'Nama administrator minimal 2 karakter.' });
      return;
    }
    if (typeof email !== 'string' || !isValidEmail(email.trim())) {
      res.status(400).json({ error: 'Masukkan alamat email administrator yang valid.' });
      return;
    }
    if (typeof password !== 'string' || password.length < 6) {
      res.status(400).json({ error: 'Kata sandi administrator minimal 6 karakter.' });
      return;
    }
    if (getUserByEmail(email)) {
      res.status(409).json({ error: 'Email sudah digunakan oleh akun lain.' });
      return;
    }

    const admin = createUser({ name, email, password, role: 'admin' });
    const token = createSessionToken({ id: admin.id, role: 'admin' });
    res.status(201).json({ token, user: admin });
  });

  app.post('/api/admin/passcode-login', (req, res) => {
    const expected = getEnvAdminPasscode();
    if (!expected) {
      res.status(400).json({ error: 'Passcode lingkungan belum dikonfigurasi.' });
      return;
    }
    const { passcode } = req.body ?? {};
    if (typeof passcode !== 'string' || !passcode) {
      res.status(400).json({ error: 'Masukkan passcode administrator.' });
      return;
    }

    const a = Buffer.from(passcode);
    const b = Buffer.from(expected);
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
      res.status(401).json({ error: 'Passcode administrator tidak sesuai.' });
      return;
    }

    const adminUser = ensurePasscodeAdminUser();
    const token = createSessionToken({ id: adminUser.id, role: 'admin' });
    res.json({ token, user: toPublicUser(adminUser) });
  });

  app.get('/api/books', (req, res) => {
    const q = typeof req.query.q === 'string' ? req.query.q : undefined;
    const category = typeof req.query.category === 'string' ? req.query.category : undefined;
    const contentType = typeof req.query.contentType === 'string' ? req.query.contentType : undefined;
    const availability = typeof req.query.availability === 'string' ? req.query.availability : undefined;
    const accessibility = typeof req.query.accessibility === 'string' ? req.query.accessibility : undefined;
    const sort = typeof req.query.sort === 'string' ? req.query.sort : undefined;

    const books = listBooks({ q, category, contentType, availability, accessibility, sort });
    res.json({ books });
  });

  app.get('/api/books/:id', (req, res) => {
    const book = getBookById(req.params.id);
    if (!book) {
      res.status(404).json({ error: 'Konten tidak ditemukan dalam perpustakaan.' });
      return;
    }
    res.json({ book });
  });

  app.get('/api/kpop-groups', (_req, res) => {
    res.json({ groups: listKPopGroups() });
  });

  app.get('/api/kpop-groups/:id', (req, res) => {
    const group = getKPopGroupById(req.params.id);
    if (!group) {
      res.status(404).json({ error: 'Profil grup K-Pop tidak ditemukan.' });
      return;
    }
    res.json({ group });
  });

  app.post('/api/books/:id/read', attachAuthIfPresent, (req: AuthenticatedRequest, res) => {
    const chapterIndex =
      typeof req.body?.chapterIndex === 'number' ? req.body.chapterIndex : undefined;
    const book = recordBookRead(req.params.id, req.authUser?.id, chapterIndex);
    if (!book) {
      res.status(404).json({ error: 'Konten tidak ditemukan.' });
      return;
    }
    res.json({ ok: true, readCount: book.readCount });
  });

  app.post('/api/books', requireAdmin, (req: AuthenticatedRequest, res) => {
    const {
      title,
      author,
      category,
      contentType,
      koreanName,
      year,
      isbn,
      publisher,
      language,
      pages,
      totalCopies,
      coverUrl,
      coverTone,
      accessibilityFeatures,
      synopsis,
      profileFacts,
      funFacts,
      sources,
      featured,
      chapters,
    } = req.body ?? {};

    if (typeof title !== 'string' || title.trim().length < 2) {
      res.status(400).json({ error: 'Judul buku wajib diisi (minimal 2 karakter).' });
      return;
    }
    if (typeof author !== 'string' || author.trim().length < 2) {
      res.status(400).json({ error: 'Nama penulis wajib diisi.' });
      return;
    }
    const safeCategory: BookCategory = VALID_CATEGORIES.includes(category)
      ? category
      : 'Interesting Facts';
    const safeFormat: ContentFormat = VALID_FORMATS.includes(contentType)
      ? contentType
      : 'Buku Digital';
    const safeYear = typeof year === 'number' && year >= 1900 && year <= 2100 ? year : 2026;
    const safePages = typeof pages === 'number' && pages >= 1 ? pages : 18;
    const safeCopies = typeof totalCopies === 'number' && totalCopies >= 1 ? Math.min(totalCopies, 200) : 5;
    const safeCover =
      typeof coverUrl === 'string' && isValidCoverUrl(coverUrl)
        ? coverUrl
        : '/src/assets/images/korea_hanok_heritage_1797462309490.jpg';

    const safeFeatures: AccessibilityFeature[] = Array.isArray(accessibilityFeatures)
      ? accessibilityFeatures.filter((f: AccessibilityFeature) => VALID_ACCESSIBILITY.includes(f))
      : ['Teks Besar', 'Struktur Bab Jelas'];

    const safeChapters =
      Array.isArray(chapters) && chapters.length > 0
        ? chapters.map((ch: { title?: string; paragraphs?: string[] }, idx: number) => ({
            id: `ch-${idx + 1}`,
            title: typeof ch.title === 'string' && ch.title.trim() ? ch.title.trim() : `Bagian ${idx + 1}`,
            estimatedMinutes: 3,
            paragraphs:
              Array.isArray(ch.paragraphs) && ch.paragraphs.length > 0
                ? ch.paragraphs.filter((p) => typeof p === 'string' && p.trim().length > 0)
                : [typeof synopsis === 'string' && synopsis.trim() ? synopsis.trim() : 'Isi artikel tersedia untuk dibaca.'],
          }))
        : [
            {
              id: 'ch-1',
              title: 'Bagian 1: Pengantar',
              estimatedMinutes: 3,
              paragraphs: [
                typeof synopsis === 'string' && synopsis.trim()
                  ? synopsis.trim()
                  : 'Konten Korea Selatan ini telah ditambahkan ke SENA LIBRARY dan siap dijelajahi.',
              ],
            },
          ];

    const safeProfileFacts = sanitizeProfileFacts(profileFacts);
    const safeFunFacts = sanitizeFunFacts(funFacts);
    const safeSources = sanitizeSources(sources);

    const created = createBook({
      title: title.trim(),
      author: author.trim(),
      category: safeCategory,
      contentType: safeFormat,
      koreanName: typeof koreanName === 'string' && koreanName.trim() ? koreanName.trim() : undefined,
      year: safeYear,
      isbn: typeof isbn === 'string' && isbn.trim() ? isbn.trim() : `KR-${Math.floor(100 + Math.random() * 899)}`,
      publisher: typeof publisher === 'string' && publisher.trim() ? publisher.trim() : 'SENA Korea Desk',
      language: typeof language === 'string' && language.trim() ? language.trim() : 'Bahasa Indonesia',
      pages: safePages,
      totalCopies: safeCopies,
      availableCopies: safeCopies,
      coverUrl: safeCover,
      coverTone:
        coverTone === 'navy-sky' ||
        coverTone === 'sky-ice' ||
        coverTone === 'cobalt-cloud' ||
        coverTone === 'ocean-breeze'
          ? coverTone
          : 'navy-sky',
      accessibilityFeatures: safeFeatures.length > 0 ? safeFeatures : ['Teks Besar'],
      synopsis:
        typeof synopsis === 'string' && synopsis.trim()
          ? synopsis.trim()
          : 'Artikel dan profil budaya Korea Selatan di SENA LIBRARY.',
      profileFacts:
        safeProfileFacts.length > 0
          ? safeProfileFacts
          : [
              { label: 'Kategori', value: safeCategory },
              { label: 'Format', value: safeFormat },
            ],
      funFacts: safeFunFacts,
      sources: safeSources,
      featured: Boolean(featured),
      chapters: safeChapters.map((ch, idx) => ({
        ...ch,
        title: ch.title.startsWith('Bagian ')
          ? ch.title.replace(/^Bagian /, 'Bab ')
          : ch.title || `Bab ${idx + 1}`,
      })),
    });

    res.status(201).json({ book: created });
  });

  app.patch('/api/books/:id', requireAdmin, (req: AuthenticatedRequest, res) => {
    const body = req.body ?? {};
    const patch: Record<string, unknown> = {};
    if (typeof body.title === 'string' && body.title.trim()) patch.title = body.title.trim();
    if (typeof body.author === 'string' && body.author.trim()) patch.author = body.author.trim();
    if (VALID_CATEGORIES.includes(body.category)) patch.category = body.category;
    if (VALID_FORMATS.includes(body.contentType)) patch.contentType = body.contentType;
    if (typeof body.koreanName === 'string') patch.koreanName = body.koreanName.trim() || undefined;
    if (typeof body.year === 'number' && body.year >= 1900 && body.year <= 2100) patch.year = body.year;
    if (typeof body.isbn === 'string' && body.isbn.trim()) patch.isbn = body.isbn.trim();
    if (typeof body.publisher === 'string' && body.publisher.trim()) patch.publisher = body.publisher.trim();
    if (typeof body.pages === 'number' && body.pages >= 1) patch.pages = body.pages;
    if (typeof body.totalCopies === 'number' && body.totalCopies >= 1) patch.totalCopies = body.totalCopies;
    if (typeof body.synopsis === 'string' && body.synopsis.trim()) patch.synopsis = body.synopsis.trim();
    if (typeof body.featured === 'boolean') patch.featured = body.featured;
    if (typeof body.coverUrl === 'string' && isValidCoverUrl(body.coverUrl)) patch.coverUrl = body.coverUrl;
    if (Array.isArray(body.profileFacts)) patch.profileFacts = sanitizeProfileFacts(body.profileFacts);
    if (Array.isArray(body.funFacts)) patch.funFacts = sanitizeFunFacts(body.funFacts);
    if (Array.isArray(body.sources)) patch.sources = sanitizeSources(body.sources);
    if (Array.isArray(body.accessibilityFeatures)) {
      patch.accessibilityFeatures = body.accessibilityFeatures.filter((f: AccessibilityFeature) =>
        VALID_ACCESSIBILITY.includes(f)
      );
    }

    const updated = updateBook(req.params.id, patch);
    if (!updated) {
      res.status(404).json({ error: 'Artikel tidak ditemukan.' });
      return;
    }
    res.json({ book: updated });
  });

  app.delete('/api/books/:id', requireAdmin, (req: AuthenticatedRequest, res) => {
    const result = deleteBook(req.params.id);
    if (!result.ok) {
      res.status(400).json({ error: result.error });
      return;
    }
    res.json({ ok: true });
  });

  app.post('/api/favorites/:bookId', requireAuth, (req: AuthenticatedRequest, res) => {
    const result = toggleFavorite(req.authUser!.id, req.params.bookId);
    if (!result) {
      res.status(404).json({ error: 'Artikel atau pengguna tidak ditemukan.' });
      return;
    }
    res.json(result);
  });

  app.get('/api/loans', requireAuth, (req: AuthenticatedRequest, res) => {
    const loans = getLoansForUser(req.authUser!.id);
    res.json({ loans });
  });

  app.post('/api/loans', requireAuth, (req: AuthenticatedRequest, res) => {
    const { bookId } = req.body ?? {};
    if (typeof bookId !== 'string' || !bookId) {
      res.status(400).json({ error: 'ID konten wajib disertakan.' });
      return;
    }
    const result = borrowBook(req.authUser!.id, bookId);
    if (!result.ok) {
      res.status(400).json({ error: result.error });
      return;
    }
    res.status(201).json({ loan: result.loan, book: result.book });
  });

  app.post('/api/loans/:id/renew', requireAuth, (req: AuthenticatedRequest, res) => {
    const result = renewLoan(req.params.id, req.authUser!.id);
    if (!result.ok) {
      res.status(400).json({ error: result.error });
      return;
    }
    res.json({ loan: result.loan });
  });

  app.post('/api/loans/:id/return', requireAuth, (req: AuthenticatedRequest, res) => {
    const result = returnLoan(req.params.id, req.authUser!.id, req.authUser!.role);
    if (!result.ok) {
      res.status(400).json({ error: result.error });
      return;
    }
    res.json({ loan: result.loan, book: result.book });
  });

  app.get('/api/admin/overview', requireAdmin, (_req: AuthenticatedRequest, res) => {
    res.json(getAdminOverview());
  });

  app.patch('/api/admin/members/:id', requireAdmin, (req: AuthenticatedRequest, res) => {
    const { status, role } = req.body ?? {};
    const result = updateMemberByAdmin(req.params.id, req.authUser!.id, { status, role });
    if (!result.ok) {
      res.status(400).json({ error: result.error });
      return;
    }
    res.json({ member: result.member });
  });

  return app;
}
