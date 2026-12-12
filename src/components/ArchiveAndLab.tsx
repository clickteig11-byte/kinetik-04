import React from 'react';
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
  return (
    <>
      <section
        id="archive"
        className="bg-[var(--k-bg)] py-16 sm:py-24 px-5 sm:px-10 lg:px-12 hairline-b transition-colors duration-200"
      >
        <div className="max-w-[1400px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold tracking-[0.14em] text-[#0A0A0A]/65 mb-2">
                SERIES LEDGER // 2024–2026
              </p>
              <h2 className="font-anton text-5xl sm:text-6xl uppercase leading-[0.94] text-[#0A0A0A]">
                ORBIT SERIES ARCHIVE
              </h2>
            </div>
            <div className="text-xs font-bold tracking-[0.1em] text-[#0A0A0A] tabular-nums">
              DROP 04 ALLOCATION: {claimedCount} / 500 CLAIMED
            </div>
          </div>

          <div className="overflow-x-auto border-t border-b border-[#0A0A0A]/20">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[#0A0A0A]/20 text-[11px] tracking-[0.12em] text-[#0A0A0A]/60">
                  <th className="py-4 pr-4 font-bold">SILHOUETTE</th>
                  <th className="py-4 px-4 font-bold">YEAR</th>
                  <th className="py-4 px-4 font-bold">MASS</th>
                  <th className="py-4 px-4 font-bold">PROPULSION CORE</th>
                  <th className="py-4 px-4 font-bold">EDITION</th>
                  <th className="py-4 pl-4 text-right font-bold">STATUS</th>
                </tr>
              </thead>
              <tbody>
                {ORBIT_ARCHIVE.map((row) => {
                  const isActiveDrop = row.status === 'ACTIVE DROP';
                  return (
                    <tr
                      key={row.model}
                      className="border-b border-[#0A0A0A]/12 last:border-b-0 transition-colors duration-200"
                      style={
                        isActiveDrop
                          ? { backgroundColor: 'var(--k-tint)' }
                          : undefined
                      }
                    >
                      <td className="py-4 pr-4 font-bold">
                        {isActiveDrop ? activeEdition.archiveModel : row.model}
                      </td>
                      <td className="py-4 px-4 tabular-nums">{row.year}</td>
                      <td className="py-4 px-4 tabular-nums">{row.mass}</td>
                      <td className="py-4 px-4 text-[#0A0A0A]/80">
                        {isActiveDrop ? activeEdition.archiveCore : row.core}
                      </td>
                      <td className="py-4 px-4 tabular-nums">{row.edition}</td>
                      <td className="py-4 pl-4 text-right">
                        <span
                          className={`inline-block text-[11px] font-bold px-2.5 py-1 rounded ${
                            isActiveDrop
                              ? 'bg-[var(--k-accent)] text-[var(--k-accent-ink)] border border-[#0A0A0A]'
                              : 'bg-[#0A0A0A]/10 text-[#0A0A0A]/70'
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
          <div className="mt-12 p-6 sm:p-8 rounded-2xl bg-[#161616] text-[#F4F4F0] flex flex-col xl:flex-row xl:items-center justify-between gap-6">
            <div>
              <div className="text-[11px] font-bold tracking-[0.14em] text-[var(--k-accent-dark)]">
                FINAL ALLOCATION WINDOW // {activeEdition.label}
              </div>
              <h3 className="mt-1 font-anton text-3xl sm:text-4xl uppercase">
                CLAIM YOUR ORBIT-04 PAIR
              </h3>
              <p className="mt-1 text-xs text-[#F4F4F0]/75">
                Includes serialized chassis card, quick-toggle spare cords, and zero-cost sizing exchange.
              </p>
            </div>

            <div className="flex flex-col items-start xl:items-end gap-3">
              {/* Studio Colorway Selector alongside Size HUD */}
              <div
                role="radiogroup"
                aria-label="Select archive studio colorway edition"
                className="flex flex-wrap items-center gap-1 bg-[#0A0A0A] p-1 rounded-xl border border-white/15"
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
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-bold tracking-[0.06em] transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F4F0] ${
                        active
                          ? ''
                          : 'text-[#F4F4F0]/80 hover:text-[#F4F4F0] hover:bg-white/10'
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
                        className="w-2 h-2 rounded-full shrink-0 border"
                        style={{
                          backgroundColor: active ? edition.accentInk : edition.accent,
                          borderColor: active ? edition.accentInk : 'rgba(244, 244, 240, 0.35)',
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
                  className="flex items-center gap-1 bg-[#0A0A0A] p-1 rounded-xl border border-white/15"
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
                        className={`px-3 py-2 rounded-lg text-xs font-bold transition-colors duration-150 tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F4F0] ${
                          active
                            ? 'bg-[var(--k-accent)] text-[var(--k-accent-ink)]'
                            : 'text-[#F4F4F0]/80 hover:text-[#F4F4F0]'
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
                  className="bg-[var(--k-accent)] hover:bg-[#F4F4F0] text-[var(--k-accent-ink)] hover:text-[#0A0A0A] font-bold text-xs sm:text-sm tracking-[0.1em] px-6 py-3.5 rounded-xl transition-colors duration-150 whitespace-nowrap tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F4F0]"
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
