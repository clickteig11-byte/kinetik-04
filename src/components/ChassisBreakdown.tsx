import React, { useState } from 'react';
import { StudioEdition, TECH_HOTSPOTS } from '../data/kinetikData';

interface ChassisBreakdownProps {
  activeEdition: StudioEdition;
}

export const ChassisBreakdown: React.FC<ChassisBreakdownProps> = ({ activeEdition }) => {
  const [activeId, setActiveId] = useState(TECH_HOTSPOTS[0].id);
  const active = TECH_HOTSPOTS.find((h) => h.id === activeId) ?? TECH_HOTSPOTS[0];

  return (
    <section
      id="lab"
      className="bg-[var(--k-bg)] hairline-b scroll-mt-4 transition-colors duration-200"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-10 lg:px-12 pt-24 pb-16 sm:pt-28 sm:pb-24">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 hairline-b">
          <div>
            <p className="text-xs font-bold tracking-[0.14em] text-[#0A0A0A]/65 mb-2">
              ZURICH LAB // STRUCTURAL DISSECTION — {activeEdition.label}
            </p>
            <h2 className="font-anton text-5xl sm:text-6xl lg:text-7xl uppercase leading-[0.94] text-[#0A0A0A]">
              ENGINEERED FOR HARD IMPACT
            </h2>
          </div>
          <p className="text-xs sm:text-sm leading-relaxed text-[#0A0A0A]/80 max-w-[46ch]">
            Select any hardware layer below to inspect propulsion geometry, monofilament ventilation, and outsole lug architecture.
          </p>
        </div>

        {/* Hairline-Divided 2-Column Technical Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 hairline-b">
          {/* Left Column: Interactive Angle + Exploded Plate Visuals */}
          <div className="lg:col-span-7 py-10 lg:pr-10 lg:hairline-r flex flex-col gap-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 border border-[var(--k-hairline)] studio-grid-bg">
              <button
                type="button"
                onClick={() => setActiveId('mono-mesh')}
                className="text-left p-5 transition-colors duration-150 border-b sm:border-b-0 sm:border-r border-[var(--k-hairline)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0A0A0A]"
                style={
                  active.image === 'heel'
                    ? { backgroundColor: 'var(--k-tint)' }
                    : undefined
                }
              >
                <div className="flex items-center justify-between text-[11px] font-bold tracking-[0.1em] mb-3 min-h-[24px]">
                  <span>FIG 01 // HEEL CAGE &amp; LUGS</span>
                  {active.image === 'heel' && (
                    <span className="bg-[var(--k-accent)] text-[var(--k-accent-ink)] px-2 py-0.5 rounded border border-[#0A0A0A]/25">
                      ACTIVE
                    </span>
                  )}
                </div>
                <div className="aspect-[4/3] flex items-center justify-center relative">
                  <img
                    src="/assets/sneaker-orbit-heel.png"
                    alt="Rear three-quarter view of KINETIK Orbit-04 showing sculpted heel cage and acid-lime outsole lugs"
                    className="w-full h-full object-contain transition-[filter] duration-200"
                    style={{ filter: activeEdition.plateFilter }}
                  />
                </div>
              </button>

              <button
                type="button"
                onClick={() => setActiveId('carbon-plate')}
                className="text-left p-5 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0A0A0A]"
                style={
                  active.image === 'sole'
                    ? { backgroundColor: 'var(--k-tint)' }
                    : undefined
                }
              >
                <div className="flex items-center justify-between text-[11px] font-bold tracking-[0.1em] mb-3 min-h-[24px]">
                  <span>FIG 02 // EXPLODED SOLE UNIT</span>
                  {active.image === 'sole' && (
                    <span className="bg-[var(--k-accent)] text-[var(--k-accent-ink)] px-2 py-0.5 rounded border border-[#0A0A0A]/25">
                      ACTIVE
                    </span>
                  )}
                </div>
                <div className="aspect-[4/3] flex items-center justify-center relative">
                  <img
                    src="/assets/sole-exploded-plate.png"
                    alt="Exploded 3K carbon fiber propulsion plate above translucent acid-lime midsole unit"
                    className="w-full h-full object-contain transition-[filter] duration-200"
                    style={{ filter: activeEdition.plateFilter }}
                  />
                </div>
              </button>
            </div>

            {/* Hotspot Selector Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3" role="tablist" aria-label="Chassis hotspots">
              {TECH_HOTSPOTS.map((spot) => {
                const isSelected = spot.id === active.id;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveId(spot.id)}
                    className={`text-left p-4 rounded-xl border transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A] ${
                      isSelected
                        ? 'bg-[#0A0A0A] text-[#F4F4F0] border-[#0A0A0A]'
                        : 'bg-[var(--k-bg)] text-[#0A0A0A] border-[#0A0A0A]/20 hover:border-[#0A0A0A]'
                    }`}
                  >
                    <div
                      className={`text-[10px] font-bold tracking-[0.12em] ${
                        isSelected ? 'text-[var(--k-accent-dark)]' : 'text-[#0A0A0A]/60'
                      }`}
                    >
                      {spot.code}
                    </div>
                    <div className="mt-1 font-bold text-xs sm:text-sm">{spot.title}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Live Engineering Readout */}
          <div className="lg:col-span-5 py-10 lg:pl-10 flex flex-col justify-between gap-8">
            <div>
              <span className="inline-block bg-[var(--k-accent)] text-[var(--k-accent-ink)] text-xs font-bold tracking-[0.1em] px-3 py-1 rounded border border-[#0A0A0A]/20">
                {active.metric}
              </span>
              <h3 className="mt-4 font-anton text-4xl sm:text-5xl uppercase leading-none text-[#0A0A0A]">
                {active.title}
              </h3>
              <p className="mt-4 text-xs sm:text-sm leading-relaxed text-[#0A0A0A]/80">
                {active.summary}
              </p>

              <dl className="mt-8 border-t border-[#0A0A0A]/15">
                {active.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="py-3.5 border-b border-[#0A0A0A]/15 flex items-center justify-between gap-4 text-xs"
                  >
                    <dt className="font-bold tracking-[0.1em] text-[#0A0A0A]/60">{spec.label}</dt>
                    <dd className="font-bold text-[#0A0A0A] text-right">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="p-4 rounded-xl bg-[#0A0A0A] text-[#F4F4F0] flex items-center justify-between gap-4 text-xs">
              <span>WIND-TUNNEL &amp; GRANITE TRACTION VERIFIED</span>
              <span className="text-[var(--k-accent-dark)] font-bold whitespace-nowrap">ISO-9400 PASS</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
