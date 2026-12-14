import React, { useEffect, useRef } from 'react';
import {
  AVAILABLE_SIZES,
  STUDIO_EDITIONS,
  StudioEdition,
  StudioEditionId,
  UsSize,
} from '../data/kinetikData';

interface HeroStageProps {
  selectedSize: UsSize;
  onSelectSize: (size: UsSize) => void;
  activeEdition: StudioEdition;
  onSelectEdition: (id: StudioEditionId) => void;
  onReserve: () => void;
}

const Crosshair: React.FC<{ className?: string; delay?: string }> = ({
  className = '',
  delay = '120ms',
}) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    className={`k-crosshair-in w-5 h-5 pointer-events-none transition-colors duration-200 ${className}`}
    style={{ color: 'var(--k-crosshair)', animationDelay: delay }}
    stroke="currentColor"
    strokeWidth="1.75"
  >
    <line x1="12" y1="2" x2="12" y2="22" />
    <line x1="2" y1="12" x2="22" y2="12" />
  </svg>
);

const StudioGridLines: React.FC = () => (
  <div aria-hidden="true" className="pointer-events-none absolute inset-0">
    {/* 3 Vertical 1.5px Swiss Grid Hairlines */}
    {['25%', '50%', '75%'].map((pos, idx) => (
      <div
        key={`v-${pos}`}
        className="k-grid-y absolute top-0 bottom-0 w-[1.5px]"
        style={{
          left: pos,
          backgroundColor: 'var(--k-grid)',
          animationDelay: `${idx * 45}ms`,
        }}
      />
    ))}
    {/* 3 Horizontal 1.5px Swiss Grid Hairlines */}
    {['25%', '50%', '75%'].map((pos, idx) => (
      <div
        key={`h-${pos}`}
        className="k-grid-x absolute left-0 right-0 h-[1.5px]"
        style={{
          top: pos,
          backgroundColor: 'var(--k-grid)',
          animationDelay: `${idx * 45}ms`,
        }}
      />
    ))}
  </div>
);

export const HeroStage: React.FC<HeroStageProps> = ({
  selectedSize,
  onSelectSize,
  activeEdition,
  onSelectEdition,
  onReserve,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const typeRef = useRef<HTMLDivElement>(null);
  const shoeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let rafId = 0;
    let targetMX = 0;
    let targetMY = 0;
    let curMX = 0;
    let curMY = 0;
    let curProgress = 0;

    const handleMove = (e: PointerEvent) => {
      if (e.pointerType === 'coarse') return;
      targetMX = (e.clientX / (window.innerWidth || 1) - 0.5) * 2;
      targetMY = (e.clientY / (window.innerHeight || 1) - 0.5) * 2;
    };

    const tick = () => {
      curMX += (targetMX - curMX) * 0.08;
      curMY += (targetMY - curMY) * 0.08;

      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        const scrollable = Math.max(1, rect.height - window.innerHeight);
        const raw = Math.max(0, Math.min(1, -rect.top / scrollable));
        curProgress += (raw - curProgress) * 0.14;
      }

      // Plane 2: Midground wordmark counter-drifts horizontally & rises subtly on scroll
      if (typeRef.current) {
        const typeX = -curProgress * 44 + curMX * -10;
        const typeY = -curProgress * 38 + curMY * 8;
        const typeScale = 1 - curProgress * 0.045;
        typeRef.current.style.transform = `translate3d(${typeX.toFixed(2)}px, ${typeY.toFixed(2)}px, 0) scale(${typeScale.toFixed(4)})`;
      }

      // Plane 3: Foreground hero shoe mid-stride scale, pitch/roll rotation & counter-drift
      if (shoeRef.current) {
        const strideArc = Math.sin(curProgress * Math.PI) * -14;
        const shoeX = curProgress * 26 + curMX * 24;
        const shoeY = curProgress * 10 + strideArc + curMY * 16;
        const shoeScale = 1 + curProgress * 0.16;
        const shoeRotZ = -curProgress * 8.5;
        const rotY = -curProgress * 11 + curMX * 11;
        const rotX = curProgress * 6 - curMY * 8;
        shoeRef.current.style.transform = `perspective(1100px) translate3d(${shoeX.toFixed(2)}px, ${shoeY.toFixed(2)}px, 0) scale(${shoeScale.toFixed(4)}) rotateZ(${shoeRotZ.toFixed(2)}deg) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  const handleScrollToLab = () => {
    const el = document.getElementById('lab');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="drops"
      ref={sectionRef}
      className="relative h-[200vh] w-full bg-[var(--k-bg)] hairline-b transition-colors duration-200"
    >
      {/* Sticky Full-Viewport 2.5D Studio Stage */}
      <div className="sticky top-0 h-[100svh] w-full studio-grid-bg overflow-hidden flex flex-col justify-between px-5 sm:px-10 lg:px-12 pt-20 sm:pt-24 pb-5 sm:pb-8">
        <StudioGridLines />

        {/* Plane 1: Architectural Grid Registration Crosshairs */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <Crosshair className="absolute top-[25%] left-[25%]" delay="110ms" />
          <Crosshair className="absolute top-[25%] left-[75%]" delay="150ms" />
          <Crosshair className="hidden sm:block absolute top-[75%] left-[25%]" delay="190ms" />
          <Crosshair className="hidden sm:block absolute top-[75%] left-[75%]" delay="230ms" />
        </div>

        {/* Top Row: Scroll Indicator + Micro Coordinate Stamp */}
        <div className="relative z-10 w-full flex items-center justify-between gap-3 pt-1 sm:pt-2">
          <button
            type="button"
            onClick={handleScrollToLab}
            className="k-hud-in inline-flex items-center gap-1.5 text-[10px] sm:text-xs font-bold tracking-[0.12em] text-[#0A0A0A]/80 hover:text-[#0A0A0A] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A] px-1 py-0.5"
            style={{ animationDelay: '520ms' }}
          >
            <span className="hidden sm:inline">SCROLL TO DISSECT</span>
            <span className="sm:hidden">DISSECT</span>
            <span className="k-scroll-bob inline-block" aria-hidden="true">
              ↓
            </span>
          </button>

          <p
            className="k-hud-in text-[10px] sm:text-xs font-bold tracking-[0.06em] sm:tracking-[0.14em] text-[#0A0A0A] text-right tabular-nums"
            style={{ animationDelay: '260ms' }}
          >
            SYSTEM 04 // ORBIT ARCHIVE // 47.3763° N, 8.5417° E
          </p>
        </div>

        {/* Center Stage: Plane 2 Giant Type Behind Plane 3 Foreground Sneaker */}
        <div className="relative flex-1 flex items-center justify-center my-auto min-h-0">
          {/* Plane 2: Edge-to-Edge Anton Wordmark (z-10) */}
          <div
            ref={typeRef}
            className="relative z-10 w-full flex items-center justify-center will-change-transform select-none"
          >
            <h1 className="font-anton uppercase text-[#0A0A0A] text-[clamp(5.1rem,25vw,7rem)] sm:text-[clamp(5rem,19vw,19.5rem)] leading-[0.86] sm:leading-[0.82] tracking-[-0.025em] text-center sm:whitespace-nowrap">
              <span className="block sm:inline-block overflow-hidden align-bottom py-[0.03em]">
                <span
                  className="inline-block k-word-reveal"
                  style={{ animationDelay: '140ms' }}
                >
                  WALK
                </span>
              </span>{' '}
              <span className="block sm:inline-block overflow-hidden align-bottom py-[0.03em]">
                <span
                  className="inline-block k-word-reveal"
                  style={{ animationDelay: '210ms' }}
                >
                  LOUDER
                </span>
              </span>
            </h1>
          </div>

          {/* Plane 3: Foreground Orbit-04 Sneaker Overlapping Front of Letters (z-20) */}
          <div
            ref={shoeRef}
            className="pointer-events-none absolute z-20 w-[70vw] max-w-[310px] sm:w-[60vw] sm:max-w-[740px] lg:w-[50vw] lg:max-w-[820px] aspect-[4/3] flex items-center justify-center will-change-transform"
          >
            <div className="w-full h-full k-shoe-in">
              <img
                src="/assets/sneaker-orbit-hero.png"
                alt="KINETIK Orbit-04 metallic chrome and acid-lime running sneaker"
                className="w-full h-full object-contain select-none transition-[filter] duration-200"
                style={{
                  filter: activeEdition.shoeFilter,
                }}
              />
            </div>
          </div>
        </div>

        {/* Plane 4: Bottom HUD Spec Block + Colorway Edition Selector + Size HUD + Reserve CTA */}
        <div className="relative z-30 w-full flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-5">
          <div
            className="k-hud-in border-l-[4px] border-[#0A0A0A] pl-3.5 space-y-1 shrink-0"
            style={{ animationDelay: '340ms' }}
          >
            <h2 className="text-sm sm:text-base font-bold tracking-[0.08em] text-[#0A0A0A]">
              KINETIK ORBIT-04
            </h2>
            <p className="text-[11px] sm:text-xs font-bold tracking-[0.05em] sm:tracking-[0.08em] text-[#0A0A0A]/85 tabular-nums">
              LIMITED 500 PAIRS // 310G TECHNICAL SHELL
            </p>
            <p className="inline-block bg-[var(--k-accent)] text-[var(--k-accent-ink)] border-[1.5px] border-[#0A0A0A] px-2 py-0.5 text-[11px] font-bold tracking-[0.08em] transition-colors duration-200">
              {activeEdition.subSpec}
            </p>
          </div>

          <div className="flex flex-col items-start lg:items-end gap-2.5 sm:gap-3">
            <div className="k-hud-in" style={{ animationDelay: '400ms' }}>
              <button
                type="button"
                onClick={onReserve}
                className="bg-[var(--k-accent)] hover:bg-[#0A0A0A] text-[var(--k-accent-ink)] hover:text-[var(--k-accent-dark)] font-bold text-xs sm:text-sm tracking-[0.12em] px-6 sm:px-8 py-3.5 rounded-none border-[1.5px] border-[#0A0A0A] shadow-[5px_5px_0_#0A0A0A] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[3px_3px_0_#0A0A0A] active:translate-x-[4px] active:translate-y-[4px] active:shadow-[1px_1px_0_#0A0A0A] transition-all duration-150 whitespace-nowrap tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A] focus-visible:ring-offset-2"
              >
                RESERVE PAIR — $185
              </button>
            </div>

            <div
              className="k-hud-in flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-center lg:justify-end gap-2.5 sm:gap-3"
              style={{ animationDelay: '460ms' }}
            >
              {/* Studio Colorway / Edition Selector */}
              <div
                role="radiogroup"
                aria-label="Select studio colorway edition"
                className="flex flex-wrap items-center gap-1.5"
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
                      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-none text-[11px] font-bold tracking-[0.08em] border-[1.5px] transition-all duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A] active:translate-y-[1px] ${
                        active
                          ? 'border-[#0A0A0A] shadow-[3px_3px_0_#0A0A0A]'
                          : 'bg-[#F4F4F0]/90 text-[#0A0A0A] border-[#0A0A0A]/45 hover:border-[#0A0A0A] hover:bg-white hover:-translate-y-[1px]'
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
                        className="w-2.5 h-2.5 rounded-none shrink-0 border-[1.5px] transition-colors duration-150"
                        style={{
                          backgroundColor: active ? edition.accentInk : edition.accent,
                          borderColor: active ? edition.accentInk : '#0A0A0A',
                        }}
                      />
                      <span>{edition.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Size Selector */}
              <div
                role="radiogroup"
                aria-label="Select US sneaker size"
                className="inline-flex items-center border-[1.5px] border-[#0A0A0A] bg-[#F4F4F0]/95 divide-x-[1.5px] divide-[#0A0A0A] rounded-none text-xs font-bold tracking-[0.08em] shadow-[3px_3px_0_#0A0A0A]"
              >
                {AVAILABLE_SIZES.map((size, idx) => {
                  const active = size === selectedSize;
                  return (
                    <button
                      key={size}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => onSelectSize(size)}
                      className={`px-3 py-1.5 rounded-none transition-colors duration-150 tabular-nums active:bg-[#0A0A0A] active:text-[var(--k-accent-dark)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0A0A0A] ${
                        active
                          ? 'bg-[#0A0A0A] text-[var(--k-accent-dark)]'
                          : 'text-[#0A0A0A] hover:bg-[var(--k-accent)] hover:text-[var(--k-accent-ink)]'
                      }`}
                    >
                      {idx === 0 ? size : size.replace('US ', '')}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
