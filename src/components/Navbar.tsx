import React from 'react';
import { ShoppingBag } from 'lucide-react';
import { StudioEdition } from '../data/kinetikData';

interface NavbarProps {
  bagCount: number;
  claimedCount: number;
  activeEdition: StudioEdition;
  onScrollTo: (id: string) => void;
  onOpenBag: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  bagCount,
  claimedCount,
  activeEdition,
  onScrollTo,
  onOpenBag,
}) => {
  return (
    <header className="fixed top-0 inset-x-0 z-50 px-3 sm:px-6 pt-4 sm:pt-5 pointer-events-none flex justify-center">
      <nav
        aria-label="Primary navigation"
        className="pointer-events-auto w-full max-w-[780px] bg-[#161616]/95 backdrop-blur-md text-[#F4F4F0] rounded-full px-4 sm:px-6 py-2.5 shadow-[0_14px_34px_rgba(10,10,10,0.22)] border border-white/10 flex items-center justify-between gap-3"
      >
        <a
          href="#drops"
          onClick={(e) => {
            e.preventDefault();
            onScrollTo('drops');
          }}
          className="inline-flex items-center gap-2.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F4F0] rounded-full px-1"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 32 32"
            className="w-5 h-5 text-[#F4F4F0] group-hover:text-[var(--k-accent-dark)] transition-colors duration-150 shrink-0"
            fill="currentColor"
          >
            <path d="M5 4h7v10l10-10h7L17 16l12 12h-7L12 18v10H5V4z" />
          </svg>
          <span className="font-anton text-xl sm:text-2xl tracking-wide leading-none">
            KINETIK
          </span>
        </a>

        <ul className="hidden sm:flex items-center gap-6 lg:gap-8 text-[12px] font-medium tracking-[0.14em] text-[#F4F4F0]/80">
          <li>
            <button
              type="button"
              onClick={() => onScrollTo('drops')}
              className="hover:text-[var(--k-accent-dark)] transition-colors duration-150 py-1 focus-visible:outline-none focus-visible:text-[var(--k-accent-dark)]"
            >
              DROPS
            </button>
          </li>
          <li>
            <button
              type="button"
              onClick={() => onScrollTo('lab')}
              className="hover:text-[var(--k-accent-dark)] transition-colors duration-150 py-1 focus-visible:outline-none focus-visible:text-[var(--k-accent-dark)]"
            >
              LAB
            </button>
          </li>
          <li>
            <button
              type="button"
              onClick={() => onScrollTo('archive')}
              className="hover:text-[var(--k-accent-dark)] transition-colors duration-150 py-1 focus-visible:outline-none focus-visible:text-[var(--k-accent-dark)]"
            >
              ARCHIVE
            </button>
          </li>
        </ul>

        <div className="flex items-center gap-2">
          {bagCount > 0 && (
            <button
              type="button"
              onClick={onOpenBag}
              aria-label={`Open reservation bag with ${bagCount} pair`}
              className="inline-flex items-center gap-1.5 bg-[#0A0A0A] border border-white/20 text-[#F4F4F0] text-[11px] font-bold px-3 py-1.5 rounded-full hover:border-[var(--k-accent-dark)] transition-colors duration-150 tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F4F0]"
            >
              <ShoppingBag className="w-3.5 h-3.5 text-[var(--k-accent-dark)]" />
              <span>{bagCount}</span>
            </button>
          )}

          <button
            type="button"
            onClick={onOpenBag}
            title={`${claimedCount} / 500 Pairs Claimed — ${activeEdition.label}`}
            className="inline-flex items-center gap-2 bg-[var(--k-accent)] hover:bg-[var(--k-accent-hover)] text-[var(--k-accent-ink)] font-bold text-[11px] sm:text-xs tracking-[0.08em] px-3.5 sm:px-4 py-1.5 rounded-full transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F4F0]"
          >
            <span
              className="w-2 h-2 rounded-full bg-[var(--k-accent-ink)] transition-colors duration-150"
              aria-hidden="true"
            />
            <span>DROP 04 • LIVE</span>
          </button>
        </div>
      </nav>
    </header>
  );
};
