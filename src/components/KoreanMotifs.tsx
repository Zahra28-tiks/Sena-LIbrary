import { ReactNode } from 'react';
import { motion } from 'motion/react';

interface RevealSectionProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function RevealSection({ children, className = '', delay = 0 }: RevealSectionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.45, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function KoreanHeroDecor({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Floating Four-Point Sparkle Top Right */}
      <motion.div
        animate={reducedMotion ? undefined : { y: [-4, 5, -4], rotate: [0, 8, 0] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-4 right-5 z-10 flex h-10 w-10 items-center justify-center rounded-2xl border border-[#BAE6FD] bg-white/90 shadow-sm backdrop-blur-xs"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5 text-[#0284C7]" fill="currentColor">
          <path d="M12 2L14.3 9.7L22 12L14.3 14.3L12 22L9.7 14.3L2 12L9.7 9.7L12 2Z" />
        </svg>
      </motion.div>

      {/* Floating Korean Open Book & Star Motif Bottom Left */}
      <motion.div
        animate={reducedMotion ? undefined : { y: [4, -5, 4], rotate: [-1.5, 1.5, -1.5] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-4 left-4 z-10 hidden sm:flex items-center gap-2.5 rounded-2xl border border-[#BAE6FD] bg-white/92 px-3.5 py-2.5 shadow-sm backdrop-blur-xs"
      >
        <svg viewBox="0 0 36 32" className="h-7 w-8 shrink-0" fill="none">
          <path
            d="M3 6.5C3 5.1 4.1 4 5.5 4H15C16.7 4 18 5.3 18 7V26.5C18 25.4 17.1 24.5 16 24.5H5.5C4.1 24.5 3 23.4 3 22V6.5Z"
            fill="#E0F2FE"
            stroke="#0284C7"
            strokeWidth="1.8"
          />
          <path
            d="M33 6.5C33 5.1 31.9 4 30.5 4H21C19.3 4 18 5.3 18 7V26.5C18 25.4 18.9 24.5 20 24.5H30.5C31.9 24.5 33 23.4 33 22V6.5Z"
            fill="#F0F9FF"
            stroke="#102A43"
            strokeWidth="1.8"
          />
          <path d="M7 10H14M7 14.5H13M22 10H29M23 14.5H29" stroke="#0369A1" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
        <div className="leading-tight">
          <p className="text-[11px] font-bold tracking-wide text-[#102A43]">한국 문화 도서관</p>
          <p className="text-[11px] text-[#0369A1]">Artikel · Profil · K-Pop</p>
        </div>
      </motion.div>

      {/* Subtle Floating Hangul & Star Accent Top Left */}
      <motion.div
        animate={reducedMotion ? undefined : { y: [-3, 4, -3] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-4 left-4 z-10 flex items-center gap-1.5 rounded-xl border border-[#7DD3FC]/70 bg-[#102A43]/90 px-3 py-1.5 text-xs font-semibold text-white shadow-xs backdrop-blur-xs"
      >
        <svg viewBox="0 0 20 20" className="h-3.5 w-3.5 text-[#38BDF8]" fill="currentColor">
          <path d="M10 1.5L12.1 7.9L18.5 10L12.1 12.1L10 18.5L7.9 12.1L1.5 10L7.9 7.9L10 1.5Z" />
        </svg>
        <span>Seoul · Busan · Jeju</span>
      </motion.div>
    </div>
  );
}

export function KoreanMotifDivider({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <div aria-hidden="true" className="flex items-center gap-2 text-[#0284C7]">
      <motion.svg
        animate={reducedMotion ? undefined : { rotate: [0, 90, 0], scale: [1, 1.08, 1] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        viewBox="0 0 24 24"
        className="h-4 w-4 text-[#0EA5E9]"
        fill="currentColor"
      >
        <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
      </motion.svg>
      <svg viewBox="0 0 28 18" className="h-4 w-6 text-[#102A43]" fill="none">
        <path
          d="M2 15C6 6 22 6 26 15"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M5 9.5C9.5 3.5 18.5 3.5 23 9.5"
          stroke="#0284C7"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
