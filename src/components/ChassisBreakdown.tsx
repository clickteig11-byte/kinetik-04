import React, { useEffect, useRef, useState } from 'react';
import { StudioEdition, TECH_HOTSPOTS } from '../data/kinetikData';

interface ChassisBreakdownProps {
  activeEdition: StudioEdition;
}

export const ChassisBreakdown: React.FC<ChassisBreakdownProps> = ({ activeEdition }) => {
  const [activeId, setActiveId] = useState(TECH_HOTSPOTS[0].id);
  const [revealed, setRevealed] = useState(false);
  const active = TECH_HOTSPOTS.find((h) => h.id === activeId) ?? TECH_HOTSPOTS[0];

  const sectionRef = useRef<HTMLElement>(null);
  const heelImgRef = useRef<HTMLImageElement>(null);
  const soleImgRef = useRef<HTMLImageElement>(null);
  const rigImgRef = useRef<HTMLImageElement>(null);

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
    let curP = 0.5;

    const tick = () => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        const vh = window.innerHeight || 900;
        const total = rect.height + vh;
        const raw = Math.max(0, Math.min(1, (vh - rect.top) / Math.max(1, total)));
        curP += (raw - curP) * 0.12;

        // Centered around 0 at mid-section (curP = 0.45)
        const offset = (curP - 0.45) * 2;

        if (heelImgRef.current) {
          const y = offset * -14;
          const rot = offset * -2.5;
          const sc = 1 + Math.abs(offset) * 0.025;
          heelImgRef.current.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${sc.toFixed(4)})`;
        }

        if (soleImgRef.current) {
          const y = offset * 18;
          const rot = offset * 3;
          const sc = 1 + Math.max(0, -offset) * 0.04;
          soleImgRef.current.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${sc.toFixed(4)})`;
        }

        if (rigImgRef.current) {
          const y = offset * -18;
          rigImgRef.current.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0) scale(1.07)`;
        }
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
    <section
      id="lab"
      ref={sectionRef}
      className="bg-[var(--k-bg)] hairline-b scroll-mt-4 transition-colors duration-200 overflow-x-clip"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-10 lg:px-12 pt-24 pb-16 sm:pt-28 sm:pb-24">
        <div
          className={`flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 hairline-b transition-all duration-700 k-ease-swiss ${
            revealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div>
            <p className="text-xs font-bold tracking-[0.14em] text-[#0A0A0A]/75 mb-2">
              ZURICH LAB // STRUCTURAL DISSECTION — {activeEdition.label}
            </p>
            <h2 className="font-anton text-[4rem] sm:text-[5rem] lg:text-[6.75rem] xl:text-[7.75rem] uppercase leading-[0.88] tracking-[-0.02em] text-[#0A0A0A]">
              ENGINEERED FOR HARD IMPACT
            </h2>
          </div>
          <p className="text-xs sm:text-sm leading-relaxed text-[#0A0A0A]/85 max-w-[46ch]">
            Select any hardware layer below to inspect propulsion geometry, monofilament ventilation, and outsole lug architecture.
          </p>
        </div>

        {/* Hairline-Divided 2-Column Technical Showcase */}
        <div
          className={`grid grid-cols-1 lg:grid-cols-12 hairline-b transition-all duration-700 delay-100 k-ease-swiss ${
            revealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {/* Left Column: Interactive Angle + Exploded Plate Visuals */}
          <div className="lg:col-span-7 py-10 lg:pr-10 lg:hairline-r flex flex-col gap-8">
            <div className="relative grid grid-cols-1 sm:grid-cols-2 border-[1.5px] border-[#0A0A0A] studio-grid-bg overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 grid grid-cols-4 grid-rows-4"
              >
                {Array.from({ length: 16 }).map((_, i) => (
                  <div
                    key={i}
                    className={`${i % 4 !== 3 ? 'border-r-[1.5px]' : ''} ${i < 12 ? 'border-b-[1.5px]' : ''}`}
                    style={{ borderColor: 'var(--k-grid)' }}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() => setActiveId('mono-mesh')}
                className={`relative z-10 text-left p-5 transition-colors duration-150 border-b-[1.5px] sm:border-b-0 sm:border-r-[1.5px] border-[#0A0A0A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0A0A0A] ${
                  active.image !== 'heel' ? 'hover:bg-white/45' : ''
                }`}
                style={
                  active.image === 'heel'
                    ? { backgroundColor: 'var(--k-tint)' }
                    : undefined
                }
              >
                <div className="flex items-center justify-between text-[11px] font-bold tracking-[0.1em] mb-3 min-h-[26px]">
                  <span>FIG 01 // HEEL CAGE &amp; LUGS</span>
                  {active.image === 'heel' && (
                    <span className="bg-[var(--k-accent)] text-[var(--k-accent-ink)] px-2 py-0.5 rounded-none border-[1.5px] border-[#0A0A0A] shadow-[2px_2px_0_#0A0A0A]">
                      ACTIVE
                    </span>
                  )}
                </div>
                <div className="aspect-[4/3] flex items-center justify-center relative">
                  <img
                    ref={heelImgRef}
                    src="/assets/sneaker-orbit-heel.png"
                    alt="Rear three-quarter view of KINETIK Orbit-04 showing sculpted heel cage and acid-lime outsole lugs"
                    className="w-full h-full object-contain will-change-transform transition-[filter] duration-200"
                    style={{ filter: activeEdition.plateFilter }}
                  />
                </div>
              </button>

              <button
                type="button"
                onClick={() => setActiveId('carbon-plate')}
                className={`relative z-10 text-left p-5 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0A0A0A] ${
                  active.image !== 'sole' ? 'hover:bg-white/45' : ''
                }`}
                style={
                  active.image === 'sole'
                    ? { backgroundColor: 'var(--k-tint)' }
                    : undefined
                }
              >
                <div className="flex items-center justify-between text-[11px] font-bold tracking-[0.1em] mb-3 min-h-[26px]">
                  <span>FIG 02 // EXPLODED SOLE UNIT</span>
                  {active.image === 'sole' && (
                    <span className="bg-[var(--k-accent)] text-[var(--k-accent-ink)] px-2 py-0.5 rounded-none border-[1.5px] border-[#0A0A0A] shadow-[2px_2px_0_#0A0A0A]">
                      ACTIVE
                    </span>
                  )}
                </div>
                <div className="aspect-[4/3] flex items-center justify-center relative">
                  <img
                    ref={soleImgRef}
                    src="/assets/sole-exploded-plate.png"
                    alt="Exploded 3K carbon fiber propulsion plate above translucent acid-lime midsole unit"
                    className="w-full h-full object-contain will-change-transform transition-[filter] duration-200"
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
                    className={`text-left p-4 rounded-none border-[1.5px] border-[#0A0A0A] transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A] active:translate-y-[1px] ${
                      isSelected
                        ? 'bg-[#0A0A0A] text-[#F4F4F0] shadow-[4px_4px_0_var(--k-accent)]'
                        : 'bg-[var(--k-bg)] text-[#0A0A0A] hover:bg-white hover:-translate-y-[1px] hover:shadow-[3px_3px_0_#0A0A0A]'
                    }`}
                  >
                    <div
                      className={`text-[10px] font-bold tracking-[0.12em] tabular-nums ${
                        isSelected ? 'text-[var(--k-accent-dark)]' : 'text-[#0A0A0A]/65'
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
            <div key={active.id} className="k-telemetry-swap">
              <span className="inline-block bg-[var(--k-accent)] text-[var(--k-accent-ink)] text-xs font-bold tracking-[0.1em] px-3 py-1.5 rounded-none border-[1.5px] border-[#0A0A0A] shadow-[3px_3px_0_#0A0A0A] tabular-nums">
                {active.metric}
              </span>
              <h3 className="mt-5 font-anton text-4xl sm:text-5xl uppercase leading-none text-[#0A0A0A]">
                {active.title}
              </h3>
              <p className="mt-4 text-xs sm:text-sm leading-relaxed text-[#0A0A0A]/85">
                {active.summary}
              </p>

              <dl className="mt-8 border-t-[1.5px] border-[#0A0A0A]">
                {active.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="py-3.5 border-b-[1.5px] border-[#0A0A0A]/25 flex items-center justify-between gap-4 text-xs"
                  >
                    <dt className="font-bold tracking-[0.1em] text-[#0A0A0A]/65">{spec.label}</dt>
                    <dd className="font-bold text-[#0A0A0A] text-right tabular-nums">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="p-4 rounded-none border-[1.5px] border-[#0A0A0A] bg-[#0A0A0A] text-[#F4F4F0] shadow-[4px_4px_0_var(--k-accent)] flex items-center justify-between gap-4 text-xs">
              <span className="font-bold tracking-[0.06em]">WIND-TUNNEL &amp; GRANITE TRACTION VERIFIED</span>
              <span className="text-[var(--k-accent-dark)] font-bold whitespace-nowrap tabular-nums">ISO-9400 PASS</span>
            </div>
          </div>
        </div>

        {/* Zurich Lab Material & Torsion Rig Editorial Spread */}
        <div
          className={`grid grid-cols-1 lg:grid-cols-12 pt-10 gap-8 lg:gap-0 items-stretch transition-all duration-700 delay-200 k-ease-swiss ${
            revealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="lg:col-span-7 lg:pr-10 lg:hairline-r">
            <div className="border-[1.5px] border-[#0A0A0A] bg-[var(--k-bg)] shadow-[5px_5px_0_#0A0A0A]">
              <div className="px-4 py-2.5 border-b-[1.5px] border-[#0A0A0A] flex items-center justify-between gap-4 text-[11px] font-bold tracking-[0.1em] text-[#0A0A0A]">
                <span>FIG 03 // ZURICH TORSION &amp; GRANITE RIG</span>
                <span className="tabular-nums text-[#0A0A0A]/70">47.3763° N, 8.5417° E</span>
              </div>
              <div className="aspect-[16/9] overflow-hidden bg-[#E8E8E4]">
                <img
                  ref={rigImgRef}
                  src="/assets/zurich-lab-rig.jpg"
                  alt="KINETIK Orbit-04 sneaker mounted inside a machined brushed aluminum and poured concrete torsion test rig in the Zurich studio"
                  className="w-full h-full object-cover will-change-transform"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 lg:pl-10 flex flex-col justify-between gap-6">
            <div>
              <span className="inline-block bg-[#0A0A0A] text-[var(--k-accent-dark)] text-[11px] font-bold tracking-[0.12em] px-2.5 py-1 rounded-none border-[1.5px] border-[#0A0A0A]">
                RIG-04 // BENCHMARK TELEMETRY
              </span>
              <h3 className="mt-4 font-anton text-4xl sm:text-5xl uppercase leading-[0.92] text-[#0A0A0A]">
                TESTED TO 1,200 KM GRANITE ABRASION
              </h3>
              <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#0A0A0A]/85">
                Every Orbit-04 chassis undergoes multi-axis heel-lock torque and wet alpine granite wear cycles inside our Zurich concrete bay before batch serialization.
              </p>
            </div>

            <dl className="border-t-[1.5px] border-[#0A0A0A]">
              <div className="py-3 border-b-[1.5px] border-[#0A0A0A]/25 flex items-center justify-between gap-4 text-xs">
                <dt className="font-bold tracking-[0.1em] text-[#0A0A0A]/65">TORSION RIG</dt>
                <dd className="font-bold text-[#0A0A0A] text-right">CNC 6061-T6 Aluminum</dd>
              </div>
              <div className="py-3 border-b-[1.5px] border-[#0A0A0A]/25 flex items-center justify-between gap-4 text-xs">
                <dt className="font-bold tracking-[0.1em] text-[#0A0A0A]/65">TEST SURFACE</dt>
                <dd className="font-bold text-[#0A0A0A] text-right">Wet Alpine Granite / Pumice</dd>
              </div>
              <div className="py-3 border-b-[1.5px] border-[#0A0A0A]/25 flex items-center justify-between gap-4 text-xs">
                <dt className="font-bold tracking-[0.1em] text-[#0A0A0A]/65">CYCLE COUNT</dt>
                <dd className="font-bold text-[#0A0A0A] text-right tabular-nums">500,000 Flex Cycles @ -12°C</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
};

