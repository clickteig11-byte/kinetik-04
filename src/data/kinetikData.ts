export type UsSize = 'US 8' | 'US 9' | 'US 10' | 'US 11' | 'US 12';

export const AVAILABLE_SIZES: UsSize[] = ['US 8', 'US 9', 'US 10', 'US 11', 'US 12'];

export type StudioEditionId = 'acid-chrome' | 'cobalt-lab' | 'signal-concrete';

export interface StudioEdition {
  id: StudioEditionId;
  code: string;
  name: string;
  label: string;
  bg: string;
  accent: string;
  accentHover: string;
  accentInk: string;
  accentOnDark: string;
  gridLine: string;
  hairline: string;
  crosshair: string;
  surfaceTint: string;
  heroImage: string;
  shoeFilter: string;
  plateFilter: string;
  subSpec: string;
  drawerSpec: string;
  archiveModel: string;
  archiveCore: string;
}

export const STUDIO_EDITIONS: StudioEdition[] = [
  {
    id: 'acid-chrome',
    code: '01',
    name: 'ACID CHROME',
    label: '01 // ACID CHROME',
    bg: '#F4F4F0',
    accent: '#CCFF00',
    accentHover: '#D8FF33',
    accentInk: '#0A0A0A',
    accentOnDark: '#CCFF00',
    gridLine: 'rgba(10, 10, 10, 0.14)',
    hairline: 'rgba(10, 10, 10, 0.28)',
    crosshair: 'rgba(10, 10, 10, 0.55)',
    surfaceTint: 'rgba(204, 255, 0, 0.28)',
    heroImage: '/assets/sneaker-orbit-hero.png',
    shoeFilter: 'drop-shadow(0 32px 40px rgba(10, 10, 10, 0.28))',
    plateFilter: 'drop-shadow(0 22px 26px rgba(10, 10, 10, 0.24))',
    subSpec: '01 // HIGH-SPEED TRAIL SYSTEM',
    drawerSpec: '310g Chrome / Acid-Lime + Reflective Laces',
    archiveModel: 'ORBIT-04 ACID CHROME',
    archiveCore: '3K Twill Carbon Plate + Acid Lugs',
  },
  {
    id: 'cobalt-lab',
    code: '02',
    name: 'COBALT LAB',
    label: '02 // COBALT LAB',
    bg: '#EEF2F7',
    accent: '#2563EB',
    accentHover: '#1D4ED8',
    accentInk: '#F4F4F0',
    accentOnDark: '#60A5FA',
    gridLine: 'rgba(37, 99, 235, 0.16)',
    hairline: 'rgba(15, 35, 80, 0.28)',
    crosshair: 'rgba(37, 99, 235, 0.60)',
    surfaceTint: 'rgba(37, 99, 235, 0.14)',
    heroImage: '/assets/sneaker-orbit-cobalt.png',
    shoeFilter:
      'drop-shadow(0 0 28px rgba(37, 99, 235, 0.22)) drop-shadow(0 32px 40px rgba(10, 22, 48, 0.26))',
    plateFilter:
      'drop-shadow(0 0 20px rgba(37, 99, 235, 0.18)) drop-shadow(0 22px 26px rgba(10, 22, 48, 0.22))',
    subSpec: '02 // COBALT LAB — WET-GRIP EDITION',
    drawerSpec: '310g Chrome / Cobalt Studio Rim + Reflective Laces',
    archiveModel: 'ORBIT-04 COBALT LAB',
    archiveCore: '3K Twill Carbon Plate + Cobalt Spec',
  },
  {
    id: 'signal-concrete',
    code: '03',
    name: 'SIGNAL CONCRETE',
    label: '03 // SIGNAL CONCRETE',
    bg: '#F6F2EA',
    accent: '#FF4D1C',
    accentHover: '#E03D10',
    accentInk: '#0A0A0A',
    accentOnDark: '#FF7852',
    gridLine: 'rgba(195, 55, 18, 0.15)',
    hairline: 'rgba(42, 22, 12, 0.28)',
    crosshair: 'rgba(205, 58, 18, 0.58)',
    surfaceTint: 'rgba(255, 77, 28, 0.14)',
    heroImage: '/assets/sneaker-orbit-concrete.png',
    shoeFilter:
      'drop-shadow(0 0 28px rgba(255, 77, 28, 0.20)) drop-shadow(0 32px 40px rgba(32, 14, 8, 0.25))',
    plateFilter:
      'drop-shadow(0 0 20px rgba(255, 77, 28, 0.16)) drop-shadow(0 22px 26px rgba(32, 14, 8, 0.22))',
    subSpec: '03 // SIGNAL CONCRETE — PUMICE TRIAL',
    drawerSpec: '310g Chrome / Signal Vermilion Rim + Reflective Laces',
    archiveModel: 'ORBIT-04 SIGNAL CONCRETE',
    archiveCore: '3K Twill Carbon Plate + Signal Spec',
  },
];

export interface TechHotspot {
  id: string;
  code: string;
  title: string;
  metric: string;
  summary: string;
  specs: { label: string; value: string }[];
  image: 'heel' | 'sole';
}

export const TECH_HOTSPOTS: TechHotspot[] = [
  {
    id: 'carbon-plate',
    code: '01 // PROPULSION CORE',
    title: 'Carbon Speed Plate',
    metric: '91.4% ENERGY RETURN',
    summary:
      'Dual-forked 1.4mm aerospace twill carbon shank curves upward at the metatarsal rocker for explosive toe-off without sacrificing rocky trail torsional flex.',
    specs: [
      { label: 'WEAVE', value: '3K Aerospace Twill Carbon' },
      { label: 'STIFFNESS', value: '142 N/mm Forefoot' },
      { label: 'WEIGHT', value: '24g Plate Mass' },
    ],
    image: 'sole',
  },
  {
    id: 'mono-mesh',
    code: '02 // UPPER CHASSIS',
    title: '310g Monofilament Mesh',
    metric: '18.2 L/SEC AIRFLOW',
    summary:
      'Open-cell hydrophobic monofilament weave reinforced with welded metallic TPU ribs locks down the midfoot while dumping heat and water instantly.',
    specs: [
      { label: 'TENSILE', value: '640 N Tear Resistance' },
      { label: 'CAGE', value: 'Injected Chrome Heel Counter' },
      { label: 'LACING', value: 'Quick-Toggle Kevlar Cord' },
    ],
    image: 'heel',
  },
  {
    id: 'acid-lugs',
    code: '03 // OUTSOLE TRACTION',
    title: 'Vibram-Style High-Abrasion Lugs',
    metric: '5.5MM MULTI-DIR GRIP',
    summary:
      'Translucent high-durometer rubber traction pods wrap a nitrogen-infused supercritical EVA frame for confident braking on wet granite and city asphalt.',
    specs: [
      { label: 'COMPOUND', value: '62A Wet-Grip Elastomer' },
      { label: 'STACK HEIGHT', value: '34mm Heel / 28mm Forefoot' },
      { label: 'DROP', value: '6mm Performance Offset' },
    ],
    image: 'heel',
  },
];

export interface ArchiveEntry {
  model: string;
  year: string;
  mass: string;
  core: string;
  edition: string;
  status: 'ARCHIVED' | 'ACTIVE DROP';
}

export const ORBIT_ARCHIVE: ArchiveEntry[] = [
  {
    model: 'ORBIT-01 PROTOTYPE',
    year: '2024',
    mass: '358G',
    core: 'Dual-Density EVA + Nylon Shank',
    edition: '150 PAIRS',
    status: 'ARCHIVED',
  },
  {
    model: 'ORBIT-02 CONCRETE',
    year: '2025',
    mass: '334G',
    core: 'Full-Length Pebax Frame',
    edition: '300 PAIRS',
    status: 'ARCHIVED',
  },
  {
    model: 'ORBIT-03 NIGHT RUN',
    year: '2025',
    mass: '322G',
    core: 'Split Carbon Truss + Kevlar',
    edition: '400 PAIRS',
    status: 'ARCHIVED',
  },
  {
    model: 'ORBIT-04 ACID CHROME',
    year: '2026',
    mass: '310G',
    core: '3K Twill Carbon Plate + Acid Lugs',
    edition: '500 PAIRS',
    status: 'ACTIVE DROP',
  },
];
