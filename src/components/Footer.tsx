import { Sparkles } from 'lucide-react';
import { NavView } from './Navbar.tsx';

interface FooterProps {
  reducedMotion: boolean;
  onToggleReducedMotion: () => void;
  onNavigate: (view: NavView) => void;
}

export function Footer({ reducedMotion, onToggleReducedMotion, onNavigate }: FooterProps) {
  return (
    <footer className="mt-20 border-t border-[#D4E4F4] bg-[#E8F3FF]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <p className="font-editorial text-xl font-bold text-[#102A43]">SENA LIBRARY</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#334E68]">
              Perpustakaan digital tematik Korea Selatan yang menyediakan koleksi e-book, monograf
              K-Pop Corner, peminjaman daring, dan ruang baca ramah untuk semua kalangan.
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold text-[#102A43]">Navigasi Cepat</p>
            <ul className="mt-3 space-y-2 text-sm text-[#334E68]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="hover:text-[#0369A1] hover:underline cursor-pointer"
                >
                  Beranda & K-Pop Corner
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('catalog')}
                  className="hover:text-[#0369A1] hover:underline cursor-pointer"
                >
                  Katalog Buku Digital
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('favorites')}
                  className="hover:text-[#0369A1] hover:underline cursor-pointer"
                >
                  Rak Buku Favorit
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('loans')}
                  className="hover:text-[#0369A1] hover:underline cursor-pointer"
                >
                  Pinjaman & Bacaan
                </button>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold text-[#102A43]">Aksesibilitas & Kenyamanan</p>
            <p className="mt-3 text-sm leading-relaxed text-[#334E68]">
              Setiap buku digital dilengkapi Digital Reader dengan pengaturan huruf besar, tema biru
              lembut hingga mode malam navy, panduan fokus baris, dan fitur buku suara.
            </p>
            <button
              type="button"
              onClick={onToggleReducedMotion}
              aria-pressed={reducedMotion}
              className={`mt-4 inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                reducedMotion
                  ? 'border-[#0284C7] bg-[#102A43] text-white'
                  : 'border-[#BAE6FD] bg-white text-[#102A43] hover:bg-[#F0F9FF]'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5 text-[#0EA5E9]" aria-hidden="true" />
              <span>
                {reducedMotion ? 'Mode Kurangi Animasi: Aktif' : 'Kurangi Animasi (Reduced Motion)'}
              </span>
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[#C5DCF2] pt-6 text-xs text-[#334E68] sm:flex-row sm:items-center">
          <p>© 2026 SENA LIBRARY. Ensiklopedia & Perpustakaan Digital Korea Selatan.</p>
          <p>Terbuka 24 Jam · Ramah Semua Usia</p>
        </div>
      </div>
    </footer>
  );
}
