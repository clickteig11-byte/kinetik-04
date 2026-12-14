import React, { useEffect, useState } from 'react';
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
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[var(--k-bg)]/85 backdrop-blur-md border-b-[1.5px] border-[#0A0A0A]/15'
          : 'bg-transparent border-b-[1.5px] border-transparent'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-12 h-16 sm:h-20 flex items-center justify-between gap-4 text-[#0A0A0A]"
      >
        <a
          href="#drops"
          onClick={(e) => {
            e.preventDefault();
            onScrollTo('drops');
          }}
          className="inline-flex items-center gap-2.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A] px-1 py-0.5"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 32 32"
            className="w-5 h-5 sm:w-6 sm:h-6 text-[#0A0A0A] transition-transform duration-200 group-hover:scale-105 shrink-0"
            fill="currentColor"
          >
            <path d="M5 4h7v10l10-10h7L17 16l12 12h-7L12 18v10H5V4z" />
          </svg>
          <span className="font-anton text-2xl sm:text-[1.7rem] tracking-wide leading-none">
            KINETIK
          </span>
        </a>

        <ul className="hidden sm:flex items-center gap-8 lg:gap-12 text-[12px] font-bold tracking-[0.16em] text-[#0A0A0A]/80">
          <li>
            <button
              type="button"
              onClick={() => onScrollTo('drops')}
              className="hover:text-[#0A0A0A] transition-colors duration-150 py-1 border-b-2 border-transparent hover:border-[#0A0A0A] focus-visible:outline-none focus-visible:border-[#0A0A0A]"
            >
              DROPS
            </button>
          </li>
          <li>
            <button
              type="button"
              onClick={() => onScrollTo('lab')}
              className="hover:text-[#0A0A0A] transition-colors duration-150 py-1 border-b-2 border-transparent hover:border-[#0A0A0A] focus-visible:outline-none focus-visible:border-[#0A0A0A]"
            >
              LAB
            </button>
          </li>
          <li>
            <button
              type="button"
              onClick={() => onScrollTo('archive')}
              className="hover:text-[#0A0A0A] transition-colors duration-150 py-1 border-b-2 border-transparent hover:border-[#0A0A0A] focus-visible:outline-none focus-visible:border-[#0A0A0A]"
            >
              ARCHIVE
            </button>
          </li>
        </ul>

        <div className="flex items-center gap-2.5">
          {bagCount > 0 && (
            <button
              type="button"
              onClick={onOpenBag}
              aria-label={`Open reservation bag with ${bagCount} pair`}
              className="inline-flex items-center gap-1.5 bg-[#0A0A0A] text-[var(--k-accent-dark)] border-[1.5px] border-[#0A0A0A] text-[11px] font-bold px-3 py-1.5 rounded-none shadow-[3px_3px_0_var(--k-accent)] hover:translate-x-[1px] hover:translate-y-[1px] transition-all duration-150 tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A]"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>{bagCount}</span>
            </button>
          )}

          <button
            type="button"
            onClick={onOpenBag}
            title={`${claimedCount} / 500 Pairs Claimed — ${activeEdition.label}`}
            className="inline-flex items-center gap-2 bg-[var(--k-accent)] hover:bg-[#0A0A0A] text-[var(--k-accent-ink)] hover:text-[var(--k-accent-dark)] font-bold text-[11px] sm:text-xs tracking-[0.1em] px-3.5 sm:px-4 py-1.5 rounded-none border-[1.5px] border-[#0A0A0A] shadow-[3px_3px_0_#0A0A0A] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0_#0A0A0A] transition-all duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A]"
          >
            <span
              className="w-2 h-2 rounded-none bg-current transition-colors duration-150"
              aria-hidden="true"
            />
            <span>DROP 04 • LIVE</span>
          </button>
        </div>
      </nav>
    </header>
  );
};

