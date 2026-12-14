import React, { useEffect, useRef, useState } from 'react';
import {
  AVAILABLE_SIZES,
  ORBIT_ARCHIVE,
  STUDIO_EDITIONS,
  StudioEdition,
  StudioEditionId,
  UsSize,
} from '../data/kinetikData';

interface ArchiveSectionProps {
  selectedSize: UsSize;
  onSelectSize: (size: UsSize) => void;
  activeEdition: StudioEdition;
  onSelectEdition: (id: StudioEditionId) => void;
  onReserve: () => void;
  claimedCount: number;
}

export const ArchiveSection: React.FC<ArchiveSectionProps> = ({
  selectedSize,
  onSelectSize,
  activeEdition,
  onSelectEdition,
  onReserve,
  claimedCount,
}) => {
  const [revealed, setRevealed] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08 }
    );
    observer.observe(el);

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setRevealed(true);
      return () => observer.disconnect();
    }

    let rafId = 0;
    let curOffset = 0;

    const tick = () => {
      if (ctaRef.current) {
        const rect = ctaRef.current.getBoundingClientRect();
        const vh = window.innerHeight || 900;
        const centerDist = (rect.top + rect.height * 0.5 - vh * 0.5) / vh;
        const target = Math.max(-1, Math.min(1, centerDist)) * -10;
        curOffset += (target - curOffset) * 0.1;
        ctaRef.current.style.transform = `translate3d(0, ${curOffset.toFixed(2)}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <section
        id="archive"
        ref={sectionRef}
        className="bg-[var(--k-bg)] py-16 sm:py-24 px-5 sm:px-10 lg:px-12 hairline-b transition-colors duration-200 overflow-x-clip"
      >
        <div className="max-w-[1400px] mx-auto">
          <div
            className={`flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 transition-all duration-700 k-ease-swiss ${
              revealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <div>
              <p className="text-xs font-bold tracking-[0.14em] text-[#0A0A0A]/75 mb-2">
                SERIES LEDGER // 2024–2026
              </p>
              <h2 className="font-anton text-[4rem] sm:text-[5rem] lg:text-[6.75rem] xl:text-[7.5rem] uppercase leading-[0.88] tracking-[-0.02em] text-[#0A0A0A]">
                ORBIT SERIES ARCHIVE
              </h2>
            </div>
            <div className="inline-block bg-[#0A0A0A] text-[var(--k-accent-dark)] border-[1.5px] border-[#0A0A0A] px-3 py-1.5 text-xs font-bold tracking-[0.1em] tabular-nums">
              DROP 04 ALLOCATION: {claimedCount} / 500 CLAIMED
            </div>
          </div>

          <div
            className={`overflow-x-auto border-[1.5px] border-[#0A0A0A] bg-[var(--k-bg)] transition-all duration-700 delay-100 k-ease-swiss ${
              revealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b-[1.5px] border-[#0A0A0A] bg-[#0A0A0A]/5 text-[11px] tracking-[0.12em] text-[#0A0A0A]">
                  <th className="py-4 px-4 font-bold">SILHOUETTE</th>
                  <th className="py-4 px-4 font-bold">YEAR</th>
                  <th className="py-4 px-4 font-bold">MASS</th>
                  <th className="py-4 px-4 font-bold">PROPULSION CORE</th>
                  <th className="py-4 px-4 font-bold">EDITION</th>
                  <th className="py-4 px-4 text-right font-bold">STATUS</th>
                </tr>
              </thead>
              <tbody>
                {ORBIT_ARCHIVE.map((row, idx) => {
                  const isActiveDrop = row.status === 'ACTIVE DROP';
                  return (
                    <tr
                      key={row.model}
                      className={`border-b-[1.5px] border-[#0A0A0A]/20 last:border-b-0 transition-all duration-500 k-ease-swiss ${
                        isActiveDrop ? '' : 'hover:bg-[#0A0A0A]/[0.03]'
                      } ${revealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'}`}
                      style={{
                        ...(isActiveDrop ? { backgroundColor: 'var(--k-tint)' } : undefined),
                        transitionDelay: revealed ? `${idx * 45}ms` : '0ms',
                      }}
                    >
                      <td className="py-4 px-4 font-bold">
                        {isActiveDrop ? activeEdition.archiveModel : row.model}
                      </td>
                      <td className="py-4 px-4 tabular-nums">{row.year}</td>
                      <td className="py-4 px-4 tabular-nums">{row.mass}</td>
                      <td className="py-4 px-4 text-[#0A0A0A]/85">
                        {isActiveDrop ? activeEdition.archiveCore : row.core}
                      </td>
                      <td className="py-4 px-4 tabular-nums">{row.edition}</td>
                      <td className="py-4 px-4 text-right">
                        <span
                          className={`inline-block text-[11px] font-bold tracking-[0.08em] px-2.5 py-1 rounded-none border-[1.5px] ${
                            isActiveDrop
                              ? 'bg-[var(--k-accent)] text-[var(--k-accent-ink)] border-[#0A0A0A] shadow-[2px_2px_0_#0A0A0A]'
                              : 'bg-transparent text-[#0A0A0A]/75 border-[#0A0A0A]/35'
                          }`}
                        >
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Direct Allocation CTA Strip */}
          <div
            ref={ctaRef}
            className="mt-12 p-6 sm:p-8 rounded-none bg-[#0A0A0A] text-[#F4F4F0] border-[1.5px] border-[#0A0A0A] shadow-[6px_6px_0_var(--k-accent)] flex flex-col xl:flex-row xl:items-center justify-between gap-6 will-change-transform"
          >
            <div>
              <div className="text-[11px] font-bold tracking-[0.14em] text-[var(--k-accent-dark)]">
                FINAL ALLOCATION WINDOW // {activeEdition.label}
              </div>
              <h3 className="mt-1 font-anton text-4xl sm:text-5xl lg:text-[3.5rem] uppercase tracking-[-0.01em] leading-[0.92]">
                CLAIM YOUR ORBIT-04 PAIR
              </h3>
              <p className="mt-2 text-xs text-[#F4F4F0]/80">
                Includes serialized chassis card, quick-toggle spare cords, and zero-cost sizing exchange.
              </p>
            </div>

            <div className="flex flex-col items-start xl:items-end gap-3">
              {/* Studio Colorway Selector alongside Size HUD */}
              <div
                role="radiogroup"
                aria-label="Select archive studio colorway edition"
                className="flex flex-wrap items-center gap-1.5 bg-[#161616] p-1 rounded-none border-[1.5px] border-white/25"
              >
                {STUDIO_EDITIONS.map((edition) => {
                  const active = edition.id === activeEdition.id;
                  return (
                    <button
                      key={edition.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => onSelectEdition(edition.id)}
                      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-none text-[11px] font-bold tracking-[0.08em] border-[1.5px] transition-all duration-150 whitespace-nowrap active:translate-y-[1px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F4F0] ${
                        active
                          ? 'border-white/40'
                          : 'border-transparent text-[#F4F4F0]/85 hover:text-[#F4F4F0] hover:bg-white/10'
                      }`}
                      style={
                        active
                          ? {
                              backgroundColor: edition.accent,
                              color: edition.accentInk,
                            }
                          : undefined
                      }
                    >
                      <span
                        aria-hidden="true"
                        className="w-2.5 h-2.5 rounded-none shrink-0 border-[1.5px]"
                        style={{
                          backgroundColor: active ? edition.accentInk : edition.accent,
                          borderColor: active ? edition.accentInk : 'rgba(244, 244, 240, 0.5)',
                        }}
                      />
                      <span>{edition.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div
                  role="radiogroup"
                  aria-label="Select US sneaker size"
                  className="inline-flex items-center bg-[#161616] rounded-none border-[1.5px] border-white/25 divide-x-[1.5px] divide-white/20"
                >
                  {AVAILABLE_SIZES.map((s) => {
                    const active = selectedSize === s;
                    return (
                      <button
                        key={s}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => onSelectSize(s)}
                        className={`px-3.5 py-2.5 rounded-none text-xs font-bold transition-colors duration-150 tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#F4F4F0] ${
                          active
                            ? 'bg-[var(--k-accent)] text-[var(--k-accent-ink)]'
                            : 'text-[#F4F4F0]/85 hover:text-[#F4F4F0] hover:bg-white/10'
                        }`}
                      >
                        {s.replace('US ', '')}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={onReserve}
                  className="bg-[var(--k-accent)] hover:bg-[#F4F4F0] text-[var(--k-accent-ink)] hover:text-[#0A0A0A] font-bold text-xs sm:text-sm tracking-[0.12em] px-6 py-3 rounded-none border-[1.5px] border-[var(--k-accent)] hover:border-[#F4F4F0] active:translate-y-[1px] transition-all duration-150 whitespace-nowrap tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F4F0]"
                >
                  RESERVE {selectedSize} — $185
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[var(--k-bg)] py-10 px-5 sm:px-10 lg:px-12 text-xs text-[#0A0A0A]/70 transition-colors duration-200">
        <div className="max-w-[1400px] mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="font-bold text-[#0A0A0A]">KINETIK FOOTWEAR LAB // ZURICH</div>
          <div className="flex flex-wrap gap-6 tabular-nums">
            <span>ORBIT-04 • {activeEdition.name} (500 PAIRS)</span>
            <span>47.3763° N, 8.5417° E</span>
            <span>© 2026 KINETIK</span>
          </div>
        </div>
      </footer>
    </>
  );
};
