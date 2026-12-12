# ANTIGRAVITY BUILD SPEC — 02: KINETIK ORBIT-04 FOOTWEAR

## Target Stack & Hydrogen-Safe Constraints
- Build a standalone Vite + React + Tailwind CSS (or single-file HTML/CSS/JS) footwear drop landing page in `02-kinetik-footwear/`.
- **CRITICAL:** Strictly light-mode concrete studio aesthetic (`#F4F4F0`). No dark-mode backgrounds, no purple gradients, no cluttered telemetry lines over the hero shoe. Keep state management simple and self-contained.
- Load Google Fonts: `Anton` (400) for ultra-condensed edge-to-edge display typography and `IBM Plex Mono` (400, 500, 700) for technical coordinates, sizes, and buttons.

## Visual Reference & Assets (`/public/assets/`)
- **Visual Design Reference:** `/public/assets/hero-keyframe-ref.jpg` (match the floating dark pill navbar, hairline architectural grid crosshairs, giant edge-to-edge `WALK LOUDER` wordmark, and sneaker overlapping cleanly in front of the letters).
- **Transparent Parallax Layers (Generate these 3 RGBA PNGs in Antigravity):**
  1. `sneaker-orbit-hero.png` — Metallic chrome & acid-lime Orbit-04 sneaker isolated on transparent background.
  2. `sneaker-orbit-heel.png` — Rear three-quarter angle of the Orbit-04 sneaker isolated on transparent background.
  3. `sole-exploded-plate.png` — Curved carbon fiber propulsion plate & acid-lime midsole isolated on transparent background.

## Color Tokens
- Studio Concrete Background: `#F4F4F0`
- Electric Acid Lime: `#CCFF00`
- Pitch Black Ink: `#0A0A0A`
- Floating Nav Pill: `#161616`
- Hairline Grid Stroke: `rgba(10, 10, 10, 0.12)`

## Page Sections & Interactive Mechanics
1. **Floating Top Pill Navbar:** Centered dark charcoal pill (`#161616`, `border-radius: 9999px`) featuring a geometric `K` SVG monogram + `KINETIK` left, `DROPS / ARCHIVE / LAB` center, and a bright `#CCFF00` pill badge `DROP 04 • LIVE` right.
2. **220vh Sticky 2.5D Pop-Out Hero Stage:**
   - **Plane 1 (Background):** `#F4F4F0` studio surface with subtle `1px` architectural grid lines and `+` registration crosshairs.
   - **Plane 2 (Midground Typography, `0.4x` scroll speed):** Massive edge-to-edge `Anton` wordmark `WALK LOUDER` (`font-size: 18vw`, `line-height: 0.85`, `#0A0A0A`) centered vertically across the viewport, plus micro-monospace coordinate stamp `SYSTEM 04 // ORBIT ARCHIVE // 47.3763° N, 8.5417° E` above right.
   - **Plane 3 (Foreground Shoe, `0.9x` scroll speed + 3D mouse tilt):** `sneaker-orbit-hero.png` positioned dead-center **in front of** the `WALK LOUDER` letters (`z-index: 20`) with realistic drop shadow (`drop-shadow(0 32px 40px rgba(10,10,10,0.28))`), scaling slightly and tilting dynamically as the user scrolls or moves the mouse.
   - **Plane 4 (Bottom HUD):** Bottom-left spec block (`KINETIK ORBIT-04 / LIMITED 500 PAIRS // 310G TECHNICAL SHELL`) and bottom-right interactive size selector (`US 8 / 9 / 10 / 11 / 12`) + bright `#CCFF00` CTA button `RESERVE PAIR — $185`.
3. **Scroll-Driven Chassis & Propulsion Breakdown:** Hairline-divided 2-column technical showcase featuring `sneaker-orbit-heel.png` and `sole-exploded-plate.png` floating on `#F4F4F0` with interactive hotspot toggles (Carbon Speed Plate, 310g Monofilament Mesh, Vibram-Style High-Abrasion Lugs).
4. **Drop 04 Reservation Drawer:** Clicking `RESERVE PAIR — $185` opens a crisp Swiss-brutalist slide-over reservation bag with size confirmation, pair counter (`412 / 500 CLAIMED`), and instant checkout simulation.
