import React, { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroStage } from './components/HeroStage';
import { ChassisBreakdown } from './components/ChassisBreakdown';
import { ArchiveSection } from './components/ArchiveAndLab';
import { ReservationDrawer, ReservedItem } from './components/ReservationDrawer';
import {
  STUDIO_EDITIONS,
  StudioEditionId,
  UsSize,
} from './data/kinetikData';

export function App() {
  const [selectedSize, setSelectedSize] = useState<UsSize>('US 10');
  const [editionId, setEditionId] = useState<StudioEditionId>('acid-chrome');
  const [bag, setBag] = useState<ReservedItem[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [claimedCount, setClaimedCount] = useState(412);

  const activeEdition =
    STUDIO_EDITIONS.find((ed) => ed.id === editionId) ?? STUDIO_EDITIONS[0];

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--k-bg', activeEdition.bg);
    root.style.setProperty('--k-accent', activeEdition.accent);
    root.style.setProperty('--k-accent-hover', activeEdition.accentHover);
    root.style.setProperty('--k-accent-ink', activeEdition.accentInk);
    root.style.setProperty('--k-accent-dark', activeEdition.accentOnDark);
    root.style.setProperty('--k-grid', activeEdition.gridLine);
    root.style.setProperty('--k-hairline', activeEdition.hairline);
    root.style.setProperty('--k-crosshair', activeEdition.crosshair);
    root.style.setProperty('--k-tint', activeEdition.surfaceTint);
    root.style.setProperty('--k-shoe-shadow', activeEdition.shoeFilter);
  }, [activeEdition]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleReserve = (
    size: UsSize = selectedSize,
    targetEditionId: StudioEditionId = editionId
  ) => {
    setBag((prev) => {
      const existing = prev.find(
        (i) => i.size === size && i.editionId === targetEditionId
      );
      if (existing) {
        return prev.map((i) =>
          i.size === size && i.editionId === targetEditionId
            ? { ...i, qty: i.qty + 1 }
            : i
        );
      }
      return [...prev, { size, editionId: targetEditionId, qty: 1, laceKit: true }];
    });
    setDrawerOpen(true);
  };

  const handleUpdateQty = (
    size: UsSize,
    targetEditionId: StudioEditionId,
    delta: number
  ) => {
    setBag((prev) =>
      prev
        .map((i) =>
          i.size === size && i.editionId === targetEditionId
            ? { ...i, qty: i.qty + delta }
            : i
        )
        .filter((i) => i.qty > 0)
    );
  };

  const bagCount = bag.reduce((s, i) => s + i.qty, 0);

  return (
    <div className="min-h-screen bg-[var(--k-bg)] text-[#0A0A0A] transition-colors duration-200">
      <Navbar
        bagCount={bagCount}
        claimedCount={claimedCount}
        activeEdition={activeEdition}
        onScrollTo={scrollTo}
        onOpenBag={() => setDrawerOpen(true)}
      />

      <main>
        <HeroStage
          selectedSize={selectedSize}
          onSelectSize={setSelectedSize}
          activeEdition={activeEdition}
          onSelectEdition={setEditionId}
          onReserve={() => handleReserve(selectedSize, editionId)}
        />

        <ChassisBreakdown activeEdition={activeEdition} />

        <ArchiveSection
          selectedSize={selectedSize}
          onSelectSize={setSelectedSize}
          activeEdition={activeEdition}
          onSelectEdition={setEditionId}
          onReserve={() => handleReserve(selectedSize, editionId)}
          claimedCount={claimedCount}
        />
      </main>

      <ReservationDrawer
        open={drawerOpen}
        items={bag}
        claimedCount={claimedCount}
        activeEdition={activeEdition}
        onClose={() => setDrawerOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemove={(size, targetEditionId) =>
          setBag((prev) =>
            prev.filter(
              (i) => !(i.size === size && i.editionId === targetEditionId)
            )
          )
        }
        onAddSize={(size) => handleReserve(size, editionId)}
        onConfirmOrder={(totalPairs) => {
          setClaimedCount((c) => Math.min(500, c + totalPairs));
          setBag([]);
        }}
      />
    </div>
  );
}

export default App;
