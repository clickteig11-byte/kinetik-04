import React, { useState } from 'react';
import { X, CheckCircle2, Plus, Minus, Trash2 } from 'lucide-react';
import {
  AVAILABLE_SIZES,
  STUDIO_EDITIONS,
  StudioEdition,
  StudioEditionId,
  UsSize,
} from '../data/kinetikData';

export interface ReservedItem {
  size: UsSize;
  editionId: StudioEditionId;
  qty: number;
  laceKit: boolean;
}

interface ReservationDrawerProps {
  open: boolean;
  items: ReservedItem[];
  claimedCount: number;
  activeEdition: StudioEdition;
  onClose: () => void;
  onUpdateQty: (size: UsSize, editionId: StudioEditionId, delta: number) => void;
  onRemove: (size: UsSize, editionId: StudioEditionId) => void;
  onAddSize: (size: UsSize) => void;
  onConfirmOrder: (totalPairs: number) => void;
}

export const ReservationDrawer: React.FC<ReservationDrawerProps> = ({
  open,
  items,
  claimedCount,
  activeEdition,
  onClose,
  onUpdateQty,
  onRemove,
  onAddSize,
  onConfirmOrder,
}) => {
  const [confirmedCode, setConfirmedCode] = useState<string | null>(null);
  const [email, setEmail] = useState('');

  if (!open) return null;

  const totalPairs = items.reduce((s, i) => s + i.qty, 0);
  const totalPrice = totalPairs * 185;

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (totalPairs === 0) return;
    onConfirmOrder(totalPairs);
    setConfirmedCode(`KNT-04-${claimedCount + 1}`);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Drop 04 Reservation Bag"
      className="k-backdrop-in fixed inset-0 z-50 bg-[#0A0A0A]/55 backdrop-blur-sm flex justify-end"
      onClick={onClose}
    >
      <div
        className="k-drawer-in w-full max-w-md h-full bg-[var(--k-bg)] border-l-[1.5px] border-[#0A0A0A] flex flex-col justify-between p-6 overflow-y-auto transition-colors duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <div className="flex items-center justify-between gap-4 pb-4 border-b-[1.5px] border-[#0A0A0A]">
            <div>
              <div className="text-[10px] font-bold tracking-[0.14em] text-[#0A0A0A]/75">
                DROP 04 // {activeEdition.label}
              </div>
              <h2 className="font-anton text-3xl uppercase text-[#0A0A0A]">
                ALLOCATION BAG
              </h2>
            </div>
            <button
              type="button"
              onClick={() => {
                setConfirmedCode(null);
                onClose();
              }}
              aria-label="Close reservation bag"
              className="w-10 h-10 rounded-none border-[1.5px] border-[#0A0A0A] flex items-center justify-center hover:bg-[#0A0A0A] hover:text-[var(--k-accent-dark)] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Live Allocation Meter */}
          <div className="mt-4 p-3.5 rounded-none bg-[#0A0A0A] text-[#F4F4F0] border-[1.5px] border-[#0A0A0A]">
            <div className="flex items-center justify-between text-xs font-bold tabular-nums mb-2">
              <span className="text-[var(--k-accent-dark)]">ORBIT-04 BATCH PROGRESS</span>
              <span>{claimedCount} / 500 CLAIMED</span>
            </div>
            <div className="w-full h-2 rounded-none bg-white/15 overflow-hidden">
              <div
                className="h-full bg-[var(--k-accent)] transition-[width] duration-300"
                style={{ width: `${Math.min(100, (claimedCount / 500) * 100)}%` }}
              />
            </div>
          </div>

          {confirmedCode ? (
            <div className="mt-8 p-6 rounded-none bg-[var(--k-accent)] border-[1.5px] border-[#0A0A0A] shadow-[5px_5px_0_#0A0A0A] text-[var(--k-accent-ink)]">
              <CheckCircle2 className="w-10 h-10 stroke-[2]" />
              <h3 className="mt-3 font-anton text-3xl uppercase">PAIR RESERVED</h3>
              <p className="mt-2 text-xs font-bold tracking-[0.06em] tabular-nums">
                SERIALIZED TICKET: {confirmedCode}
              </p>
              <p className="mt-2 text-xs leading-relaxed">
                Allocation locked ({activeEdition.label}). Dispatch notice and Zurich Lab inspection certificate sent{email ? ` to ${email}` : ''}.
              </p>
              <button
                type="button"
                onClick={() => {
                  setConfirmedCode(null);
                  onClose();
                }}
                className="mt-5 w-full bg-[#0A0A0A] text-[var(--k-accent-dark)] font-bold text-xs tracking-[0.1em] py-3 rounded-none border-[1.5px] border-[#0A0A0A] transition-colors duration-150"
              >
                RETURN TO STAGE
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="mt-10 p-6 border-[1.5px] border-dashed border-[#0A0A0A]/45 rounded-none text-center">
              <p className="text-xs font-bold tracking-[0.08em]">NO PAIRS SELECTED</p>
              <p className="mt-2 text-xs text-[#0A0A0A]/75">
                Choose a US size below to add Orbit-04 ({activeEdition.name}) to your reservation bag.
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                {AVAILABLE_SIZES.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => onAddSize(s)}
                    className="px-3 py-1.5 rounded-none border-[1.5px] border-[#0A0A0A] text-xs font-bold hover:bg-[var(--k-accent)] hover:text-[var(--k-accent-ink)] transition-colors duration-150 tabular-nums"
                  >
                    + {s}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <ul className="mt-5 space-y-3">
              {items.map((item) => {
                const itemEdition =
                  STUDIO_EDITIONS.find((ed) => ed.id === item.editionId) ?? activeEdition;
                return (
                  <li
                    key={`${item.editionId}-${item.size}`}
                    className="p-4 rounded-none bg-white border-[1.5px] border-[#0A0A0A] shadow-[3px_3px_0_#0A0A0A] flex items-center gap-4"
                  >
                    <div
                      className="w-20 h-16 rounded-none border-[1.5px] border-[#0A0A0A] p-1 flex items-center justify-center shrink-0"
                      style={{ backgroundColor: itemEdition.bg }}
                    >
                      <img
                        src="/assets/sneaker-orbit-hero.png"
                        alt={`KINETIK Orbit-04 ${itemEdition.name}`}
                        className="w-full h-full object-contain"
                        style={{ filter: itemEdition.plateFilter }}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="font-bold text-xs tracking-[0.06em]">
                          KINETIK ORBIT-04 ({item.size})
                        </span>
                        <span
                          className="text-[10px] font-bold tracking-[0.06em] px-1.5 py-0.5 rounded-none border-[1.5px] border-[#0A0A0A]"
                          style={{
                            backgroundColor: itemEdition.accent,
                            color: itemEdition.accentInk,
                          }}
                        >
                          {itemEdition.name}
                        </span>
                      </div>
                      <div className="text-[11px] text-[#0A0A0A]/70 mt-0.5">
                        {itemEdition.drawerSpec}
                      </div>
                      <div className="mt-2.5 flex items-center justify-between gap-2">
                        <div className="inline-flex items-center gap-2 border-[1.5px] border-[#0A0A0A] rounded-none px-2 py-0.5">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.size, item.editionId, -1)}
                            aria-label={`Decrease quantity for ${item.size} ${itemEdition.name}`}
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-bold tabular-nums">{item.qty}</span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.size, item.editionId, 1)}
                            aria-label={`Increase quantity for ${item.size} ${itemEdition.name}`}
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <span className="text-xs font-bold tabular-nums">${item.qty * 185}</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemove(item.size, item.editionId)}
                      aria-label={`Remove ${item.size} ${itemEdition.name}`}
                      className="text-[#0A0A0A]/55 hover:text-[#0A0A0A] transition-colors duration-150"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {!confirmedCode && items.length > 0 && (
          <form onSubmit={handleCheckout} className="pt-5 mt-6 border-t-[1.5px] border-[#0A0A0A] space-y-4">
            <div>
              <label htmlFor="kinetik-email" className="block text-[10px] font-bold tracking-[0.12em] mb-1.5">
                DISPATCH EMAIL (OPTIONAL)
              </label>
              <input
                id="kinetik-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="runner@kinetik.lab"
                className="w-full bg-white border-[1.5px] border-[#0A0A0A] rounded-none px-3.5 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-[#0A0A0A]"
              />
            </div>

            <div className="flex items-center justify-between text-sm font-bold tabular-nums">
              <span>TOTAL ({totalPairs} {totalPairs === 1 ? 'PAIR' : 'PAIRS'})</span>
              <span>${totalPrice}.00</span>
            </div>

            <button
              type="submit"
              className="w-full bg-[var(--k-accent)] hover:bg-[#0A0A0A] text-[var(--k-accent-ink)] hover:text-[var(--k-accent-dark)] font-bold text-xs tracking-[0.12em] py-4 rounded-none border-[1.5px] border-[#0A0A0A] shadow-[4px_4px_0_#0A0A0A] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[3px_3px_0_#0A0A0A] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A]"
            >
              CONFIRM DROP 04 RESERVATION →
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
