export type SlideArchetype =
  | 'title'
  | 'overview'
  | 'comparison'
  | 'key-idea'
  | 'divider'
  | 'equation'
  | 'figure-mmi'
  | 'code-overview'
  | 'experiment'
  | 'simulator'
  | 'admin-sim'
  | 'conclusion'
  | 'future-work'
  | 'closing';

export type SceneMood = 'dark' | 'mist' | 'light';

export type StationKey =
  | 'hero'
  | 'atrium'
  | 'mon1'
  | 'comparison'
  | 'keyIdea'
  | 'mon2'
  | 'physics'
  | 'city'
  | 'pipeline'
  | 'triangulation'
  | 'admin'
  | 'mesh';

export type MainSectionId =
  | 'title'
  | 'intro'
  | 'methodology'
  | 'results'
  | 'conclusion'
  | 'future-work'
  | 'thank-you';

export interface MainSectionMeta {
  id: MainSectionId;
  code: string;
  label: string;
  mainSlideIndex: number;
  slideIndices: number[];
}

export interface CameraSpec {
  position: [number, number, number];
  target: [number, number, number];
  fov: number;
  arcLift?: number;
}

export interface SlideDefinition {
  id: string;
  index: number;
  hierarchyCode: string;
  isMainSlide: boolean;
  mainSectionId: MainSectionId;
  mainSectionLabel: string;
  parentIndex: number;
  subIndex?: number;
  subCount?: number;
  shortLabel: string;
  sectionTag: string;
  archetype: SlideArchetype;
  mood: SceneMood;
  title: string;
  subtitle?: string;
  sectionNumber?: string;
  stationKey: StationKey;
  stationPos: [number, number, number];
  camera: CameraSpec;
  panelSide: 'left' | 'right' | 'center' | 'split' | 'bottom-left';
  presenterNote: string;
}

export interface TeamMember {
  name: string;
  id: string;
}

export interface HistoricalQuake {
  id: string;
  name: string;
  year: number;
  category: 'Largest' | 'Deadliest';
  magnitude: number;
  region: string;
  lat: string;
  lon: string;
  depthKm: number;
  pgaG: number;
  frequencyHz: number;
  durationSec: number;
}

// Fixed world coordinates for the 12 physical 3D stations along the observatory curve
export const WORLD_STATIONS: Record<StationKey, [number, number, number]> = {
  hero: [0, 0, 0],
  atrium: [28, 0, -8],
  mon1: [54, 0, -24],
  comparison: [72, 0, -48],
  keyIdea: [68, 0, -78],
  mon2: [44, 0, -98],
  physics: [14, 0, -104],
  city: [-18, 0, -96],
  pipeline: [-42, 0, -72],
  triangulation: [-46, 0, -40],
  admin: [-106, 0, -18],
  mesh: [-32, 0, -10],
};

export const WORLD_ROUTE_ORDER: StationKey[] = [
  'hero',
  'atrium',
  'mon1',
  'comparison',
  'keyIdea',
  'mon2',
  'physics',
  'city',
  'pipeline',
  'triangulation',
  'admin',
  'mesh',
];

export const TEAM_MEMBERS: TeamMember[] = [
  { name: 'Akmel Seid Kebede', id: 'SIT-ST-2030-00035' },
  { name: 'Biniyam Dido Daro', id: 'SIT-ST-2030-00108' },
  { name: 'Dagaga Adisu Debela', id: 'SIT-ST-2030-00079' },
  { name: 'Dawit Getachew Tariku', id: 'SIT-ST-2030-00180' },
  { name: 'Ermiyas Mitiku Wolde', id: 'SIT-ST-2030-00216' },
  { name: 'Khalid Shamsudin Yusuf', id: 'SIT-ST-2030-00017' },
  { name: 'Meseret Addis Muse', id: 'SIT-ST-2030-00092' },
  { name: 'Muhammed Seid Sani', id: 'SIT-ST-2030-00122' },
  { name: 'Nimona Nega Kebede', id: 'SIT-ST-2030-00196' },
  { name: 'Zufan Hadush Desta', id: 'SIT-ST-2030-00167' },
];

export const HISTORICAL_QUAKES: HistoricalQuake[] = [
  {
    id: 'valdivia-1960',
    name: 'Valdivia Earthquake',
    year: 1960,
    category: 'Largest',
    magnitude: 9.5,
    region: 'Chile',
    lat: '38.14° S',
    lon: '73.41° W',
    depthKm: 33,
    pgaG: 1.0,
    frequencyHz: 1.2,
    durationSec: 28,
  },
  {
    id: 'alaska-1964',
    name: 'Great Alaska Earthquake',
    year: 1964,
    category: 'Largest',
    magnitude: 9.2,
    region: 'USA',
    lat: '61.02° N',
    lon: '147.65° W',
    depthKm: 25,
    pgaG: 0.85,
    frequencyHz: 1.5,
    durationSec: 24,
  },
  {
    id: 'tohoku-2011',
    name: 'Tōhoku Earthquake',
    year: 2011,
    category: 'Largest',
    magnitude: 9.1,
    region: 'Japan',
    lat: '38.30° N',
    lon: '142.37° E',
    depthKm: 29,
    pgaG: 0.9,
    frequencyHz: 2.1,
    durationSec: 22,
  },
  {
    id: 'tangshan-1976',
    name: 'Tangshan Earthquake',
    year: 1976,
    category: 'Deadliest',
    magnitude: 7.6,
    region: 'China',
    lat: '39.63° N',
    lon: '118.18° E',
    depthKm: 16,
    pgaG: 0.62,
    frequencyHz: 3.4,
    durationSec: 18,
  },
  {
    id: 'shaanxi-1556',
    name: 'Shaanxi Earthquake',
    year: 1556,
    category: 'Deadliest',
    magnitude: 8.0,
    region: 'China',
    lat: '34.50° N',
    lon: '109.70° E',
    depthKm: 20,
    pgaG: 0.72,
    frequencyHz: 2.8,
    durationSec: 20,
  },
];

export const COURSE_ADVISOR = 'Prof. Billign Solomon';
export const REPORT_DATE = 'December 22, 2026';
export const BREAKOUT_GROUP = 'Breakout Group — Physics';
export const SUBGROUP_NAME = 'Subgroup — Cost-Effective Seismometer';

export interface ExperimentalRound {
  round: number;
  pgaG: number;
  pgaCmS2: number;
  mmiShown: number;
  mmiCalc: number;
  diff: number;
}

export const EXPERIMENTAL_ROUNDS: ExperimentalRound[] = [
  { round: 1, pgaG: 0.0794, pgaCmS2: 77.9, mmiShown: 5.1, mmiCalc: 5.3, diff: 0.2 },
  { round: 2, pgaG: 0.1556, pgaCmS2: 152.6, mmiShown: 6.3, mmiCalc: 6.3, diff: 0.0 },
  { round: 3, pgaG: 0.0487, pgaCmS2: 47.8, mmiShown: 4.4, mmiCalc: 4.5, diff: 0.1 },
  { round: 4, pgaG: 0.2482, pgaCmS2: 243.4, mmiShown: 7.1, mmiCalc: 7.1, diff: 0.0 },
  { round: 5, pgaG: 0.3456, pgaCmS2: 338.9, mmiShown: 7.6, mmiCalc: 7.6, diff: 0.0 },
];

export const MMI_LADDER = [
  { pgaG: 0.002, roman: 'III', level: 3, label: 'Weak', experience: 'Not damaging; gently felt indoors' },
  { pgaG: 0.05, roman: 'V', level: 5, label: 'Moderate', experience: 'Very light damage possible' },
  { pgaG: 0.2, roman: 'VII', level: 7, label: 'Very strong', experience: 'Moderate damage to structures' },
  { pgaG: 0.5, roman: 'IX', level: 9, label: 'Violent', experience: 'Heavy damage across buildings' },
];

export const SENSOR_SPECS = [
  { label: 'Test device', value: 'TECNO SPARK 40 Pro+ (Android 15)' },
  { label: 'Sensor', value: 'LSM6DSO MEMS accelerometer' },
  { label: 'Max range', value: '78.45 m/s² (≈ 8 g)' },
  { label: 'Resolution', value: '0.0012 m/s² (≈ 0.00012 g)' },
  { label: 'Rest baseline', value: '0.0010 g (flat ceramic floor)' },
];

export const REFERENCES_SHORT = [
  'Wald et al. (1999) — Earthquake Spectra (PGA–MMI)',
  'Worden et al. (2012) — BSSA (ground-motion intensity)',
  'Kong et al. (2016) — MyShake, Science Advances',
  'USGS & STMicroelectronics LSM6DSO datasheet',
];

// Official SIT Project Format (Dec. 2026) organized into 7 Main Sections with Nested Sub-Slides:
// 01 Title | 02 INTRODUCTION (2.1, 2.2) | 03 Methodology (3.1, 3.2, 3.3 App Code)
// 04 Results (Analysis) (4.1, 4.2, 4.3) | 05 Conclusion | 06 Future Work | 07 THANK YOU!
export const SLIDES: SlideDefinition[] = [
  // ---- 01: TITLE (MAIN) ----
  {
    id: 'title',
    index: 0,
    hierarchyCode: '01',
    isMainSlide: true,
    mainSectionId: 'title',
    mainSectionLabel: 'Title',
    parentIndex: 0,
    shortLabel: 'Title',
    sectionTag: 'Title · SIT 2026',
    archetype: 'title',
    mood: 'dark',
    title: 'Cost-Effective Seismometer',
    subtitle: 'A smartphone-based seismic sensing and simulation platform grounded in classical mechanics',
    stationKey: 'hero',
    stationPos: WORLD_STATIONS.hero,
    camera: { position: [-4.5, 3.2, 13.5], target: [2.2, 2.0, 0], fov: 46, arcLift: 3 },
    panelSide: 'left',
    presenterNote:
      'Open with the physics question: specialised seismometers are expensive, yet modern phones carry MEMS accelerometers sensitive enough to observe vibration. Introduce our course advisor Prof. Billign Solomon and our group.',
  },

  // ---- 02: INTRODUCTION (MAIN — Pale Mist Template Page 2) ----
  {
    id: 'introduction',
    index: 1,
    hierarchyCode: '02',
    isMainSlide: true,
    mainSectionId: 'intro',
    mainSectionLabel: 'Introduction',
    parentIndex: 1,
    shortLabel: 'Introduction',
    sectionTag: 'INTRODUCTION',
    archetype: 'overview',
    mood: 'mist',
    title: 'INTRODUCTION',
    subtitle: 'Can an everyday smartphone turn classical mechanics into a practical seismic sensing & learning instrument?',
    stationKey: 'atrium',
    stationPos: WORLD_STATIONS.atrium,
    camera: { position: [22.5, 4.6, 5.5], target: [30.2, 1.8, -8], fov: 46, arcLift: 10 },
    panelSide: 'left',
    presenterNote:
      'Frame the problem and roadmap following the official SIT format: first our physics foundation (2.1–2.2), then methodology including gravity filtering, MMI conversion, and app code overview (3.1–3.3), then results & SIT Admin Building simulation (4.1–4.3), Conclusion, and Future Work.',
  },
  // ---- 2.1: sub-slide under Introduction ----
  {
    id: 'intro-principles',
    index: 2,
    hierarchyCode: '2.1',
    isMainSlide: false,
    mainSectionId: 'intro',
    mainSectionLabel: 'Introduction',
    parentIndex: 1,
    subIndex: 1,
    subCount: 2,
    shortLabel: 'Waves & F=ma',
    sectionTag: 'Introduction  ›  2.1',
    archetype: 'comparison',
    mood: 'light',
    title: 'Inertia (F = ma) vs. Magnitude & Intensity',
    stationKey: 'comparison',
    stationPos: WORLD_STATIONS.comparison,
    camera: { position: [62.0, 5.2, -32.5], target: [73.5, 2.0, -48], fov: 45, arcLift: 2.5 },
    panelSide: 'left',
    presenterNote:
      'Inside a MEMS accelerometer, a tiny proof mass on flexible supports lags behind sudden motion (Newton’s 1st law) and converts force (F = ma) into acceleration readings. Distinguish fault magnitude from local site intensity.',
  },
  // ---- 2.2: sub-slide under Introduction ----
  {
    id: 'intro-key-idea',
    index: 3,
    hierarchyCode: '2.2',
    isMainSlide: false,
    mainSectionId: 'intro',
    mainSectionLabel: 'Introduction',
    parentIndex: 1,
    subIndex: 2,
    subCount: 2,
    shortLabel: 'Key Limit',
    sectionTag: 'Introduction  ›  2.2',
    archetype: 'key-idea',
    mood: 'mist',
    title: 'Magnitude measures energy at the source — Intensity measures shaking where you stand.',
    subtitle:
      'Magnitude is logarithmic: +1 step means 10× wave amplitude and ≈ 32× released energy. One phone can estimate local intensity (MMI), never earthquake magnitude.',
    stationKey: 'keyIdea',
    stationPos: WORLD_STATIONS.keyIdea,
    camera: { position: [57.5, 4.4, -66.5], target: [70.2, 2.2, -78], fov: 44, arcLift: 2.2 },
    panelSide: 'left',
    presenterNote:
      'Emphasize the ≈ 32× energy jump per whole-number magnitude step (USGS). Clarify why estimating local MMI instead of claiming single-phone magnitude is honest physics.',
  },

  // ---- 03: METHODOLOGY (MAIN — Deep Teal Corner Motif Template Page 3) ----
  {
    id: 'methodology',
    index: 4,
    hierarchyCode: '03',
    isMainSlide: true,
    mainSectionId: 'methodology',
    mainSectionLabel: 'Methodology',
    parentIndex: 4,
    sectionNumber: '03',
    shortLabel: 'Methodology',
    sectionTag: 'Methodology',
    archetype: 'divider',
    mood: 'dark',
    title: 'Methodology',
    subtitle: 'Three-part workflow: (3.1) High-pass gravity separation math, (3.2) PGA-to-MMI intensity conversion, and (3.3) our Android app pipeline overview.',
    stationKey: 'mon1',
    stationPos: WORLD_STATIONS.mon1,
    camera: { position: [49.0, 4.0, -9.5], target: [51.0, 2.8, -24], fov: 46, arcLift: 11 },
    panelSide: 'right',
    presenterNote:
      'Introduce our three methodology pillars: separating gravity mathematically (~2 Hz cutoff), converting PGA to Modified Mercalli Intensity, and implementing the equations cleanly inside our smartphone app.',
  },
  // ---- 3.1: sub-slide under Methodology ----
  {
    id: 'method-gravity',
    index: 5,
    hierarchyCode: '3.1',
    isMainSlide: false,
    mainSectionId: 'methodology',
    mainSectionLabel: 'Methodology',
    parentIndex: 4,
    subIndex: 1,
    subCount: 3,
    shortLabel: 'Gravity Filter',
    sectionTag: 'Methodology  ›  3.1',
    archetype: 'equation',
    mood: 'light',
    title: 'Isolating shaking from gravity',
    subtitle:
      'A resting phone reads g ≈ 9.8 m/s². Subtracting a slow moving average removes tilts below ≈ 2 Hz while letting seismic motion pass.',
    stationKey: 'physics',
    stationPos: WORLD_STATIONS.physics,
    camera: { position: [20.5, 3.8, -91.5], target: [12.0, 2.3, -104], fov: 44, arcLift: 2.5 },
    panelSide: 'left',
    presenterNote:
      'Toggle Raw + Gravity, Gravity Only, and Isolated Shaking. Point to Figure 1: with α = 0.8 at 50 Hz, slow drifts below ~2 Hz are attenuated while faster seismic waves pass through.',
  },
  // ---- 3.2: sub-slide under Methodology ----
  {
    id: 'method-mmi',
    index: 6,
    hierarchyCode: '3.2',
    isMainSlide: false,
    mainSectionId: 'methodology',
    mainSectionLabel: 'Methodology',
    parentIndex: 4,
    subIndex: 2,
    subCount: 3,
    shortLabel: 'PGA to MMI',
    sectionTag: 'Methodology  ›  3.2',
    archetype: 'figure-mmi',
    mood: 'light',
    title: 'From peak acceleration to MMI',
    subtitle: 'Tap any intensity tier to trigger shake-table vibration and audio using the Wald et al. (1999) scale.',
    stationKey: 'city',
    stationPos: WORLD_STATIONS.city,
    camera: { position: [-8.5, 5.2, -82.0], target: [-19.5, 1.9, -96], fov: 45, arcLift: 2.4 },
    panelSide: 'right',
    presenterNote:
      'Walk through Eq. (5)–(7) and the worked example: 0.1556 g × 980.665 = 152.6 cm/s² -> MMI = 3.66·log10(152.6) − 1.66 = 6.3 (Strong). Tap tiers to shake the 3D city with sound.',
  },
  // ---- 3.3: sub-slide under Methodology (ONE SLIDE APP CODE OVERVIEW) ----
  {
    id: 'method-code',
    index: 7,
    hierarchyCode: '3.3',
    isMainSlide: false,
    mainSectionId: 'methodology',
    mainSectionLabel: 'Methodology',
    parentIndex: 4,
    subIndex: 3,
    subCount: 3,
    shortLabel: 'App Code',
    sectionTag: 'Methodology  ›  3.3',
    archetype: 'code-overview',
    mood: 'dark',
    title: 'One-Slide App Code Overview',
    subtitle: 'How our Android app executes the physics equations in real time (~50 Hz) across four modules: Live, Simulate, History, and Settings.',
    stationKey: 'pipeline',
    stationPos: WORLD_STATIONS.pipeline,
    camera: { position: [-30.0, 6.2, -57.5], target: [-43.2, 2.1, -72], fov: 45, arcLift: 2.5 },
    panelSide: 'left',
    presenterNote:
      'Keep this explanation crisp and concise: SensorManager streams accelerometer triples (x,y,z) at ~50 Hz; the α = 0.8 filter strips gravity; peak |a_linear,z| feeds Eq. 6 to compute MMI; exceeding the threshold triggers alerts and logs JSON history.',
  },

  // ---- 04: RESULTS (ANALYSIS) (MAIN — Deep Teal Corner Motif Template Page 4) ----
  {
    id: 'results',
    index: 8,
    hierarchyCode: '04',
    isMainSlide: true,
    mainSectionId: 'results',
    mainSectionLabel: 'Results (Analysis)',
    parentIndex: 8,
    sectionNumber: '04',
    shortLabel: 'Results',
    sectionTag: 'Results (Analysis)',
    archetype: 'divider',
    mood: 'dark',
    title: 'Results (Analysis)',
    subtitle: 'Sensor verification (4.1 Table 4 & Figure 6), synthetic wave & resonance modeling (4.2), and our SIT Administration Building earthquake test (4.3).',
    stationKey: 'mon2',
    stationPos: WORLD_STATIONS.mon2,
    camera: { position: [38.0, 4.2, -83.5], target: [41.5, 2.8, -98], fov: 46, arcLift: 12 },
    panelSide: 'right',
    presenterNote:
      'Transition into Results (Analysis): first our five measured rounds from Table 4, then our synthetic Gaussian wave simulator, and finally the full-scale SIT Administration Building concrete frame resonance model.',
  },
  // ---- 4.1: sub-slide under Results (Analysis) ----
  {
    id: 'results-experiment',
    index: 9,
    hierarchyCode: '4.1',
    isMainSlide: false,
    mainSectionId: 'results',
    mainSectionLabel: 'Results (Analysis)',
    parentIndex: 8,
    subIndex: 1,
    subCount: 3,
    shortLabel: 'Table 4 & Plot',
    sectionTag: 'Results & Analysis  ›  4.1',
    archetype: 'experiment',
    mood: 'dark',
    title: 'Measured data vs. Equation 6',
    subtitle:
      'Five rounds on a flat ceramic-floor chair (baseline 0.0010 g) using the LSM6DSO MEMS sensor.',
    stationKey: 'pipeline',
    stationPos: WORLD_STATIONS.pipeline,
    camera: { position: [-54.0, 5.2, -62.0], target: [-41.8, 2.0, -72], fov: 45, arcLift: 3.0 },
    panelSide: 'left',
    presenterNote:
      'Present Table 4 and Figure 6. Weakest round (0.0487 g) = 49× rest; strongest (0.3456 g) = 346× rest. Mean difference = 0.06 MMI (max 0.2). Note honestly: matching Eq. 6 checks arithmetic consistency, not calibrated reference accuracy.',
  },
  // ---- 4.2: sub-slide under Results (Analysis) ----
  {
    id: 'results-simulator',
    index: 10,
    hierarchyCode: '4.2',
    isMainSlide: false,
    mainSectionId: 'results',
    mainSectionLabel: 'Results (Analysis)',
    parentIndex: 8,
    subIndex: 2,
    subCount: 3,
    shortLabel: 'Wave Sim',
    sectionTag: 'Results & Analysis  ›  4.2',
    archetype: 'simulator',
    mood: 'dark',
    title: 'Wave envelope, resonance & simulation',
    subtitle:
      'One magnitude step multiplies PGA by √10 ≈ 3.2×. Trigger historical presets to hear & feel the live earthquake soundscape.',
    stationKey: 'triangulation',
    stationPos: WORLD_STATIONS.triangulation,
    camera: { position: [-32.5, 6.6, -24.5], target: [-47.5, 1.6, -40], fov: 45, arcLift: 2.5 },
    panelSide: 'left',
    presenterNote:
      'Point out Equation 9: at M6.0 (T = 15 s, f = 2 Hz, 30 cycles), the envelope peaks at μ = 6 s where sin(24π) = 0, so peak ±0.150 g swings occur at 5.875 s and 6.125 s. Trigger a preset to demonstrate live audio & wave rings.',
  },
  // ---- 4.3: sub-slide under Results (Analysis) ----
  {
    id: 'results-admin',
    index: 11,
    hierarchyCode: '4.3',
    isMainSlide: false,
    mainSectionId: 'results',
    mainSectionLabel: 'Results (Analysis)',
    parentIndex: 8,
    subIndex: 3,
    subCount: 3,
    shortLabel: 'SIT Admin Sim',
    sectionTag: 'Results & Analysis  ›  4.3',
    archetype: 'admin-sim',
    mood: 'dark',
    title: 'SIT Administration Building',
    subtitle:
      'Monolithic reinforced-concrete frame (no hollow blockets). Damped harmonic oscillator: T₁ ≈ 0.55 s (f₁ ≈ 1.82 Hz), ζ = 5%.',
    stationKey: 'admin',
    stationPos: WORLD_STATIONS.admin,
    camera: { position: [-110.0, 9.2, 16.5], target: [-101.0, 6.2, -18.0], fov: 46, arcLift: 6 },
    panelSide: 'left',
    presenterNote:
      'Connect the wave math directly to our campus building: trigger Light–Severe quakes (with synchronized concrete groan & rumble audio!), switch Night/Sunset lighting, and toggle RC X-Ray to watch base bending moments rise.',
  },

  // ---- 05: CONCLUSION (MAIN — Split Petrol Header + Pale Mist Template Page 6) ----
  {
    id: 'conclusion',
    index: 12,
    hierarchyCode: '05',
    isMainSlide: true,
    mainSectionId: 'conclusion',
    mainSectionLabel: 'Conclusion',
    parentIndex: 12,
    shortLabel: 'Conclusion',
    sectionTag: 'Conclusion',
    archetype: 'conclusion',
    mood: 'mist',
    title: 'Conclusion',
    subtitle: 'Key physics takeaways and honest experimental limitations.',
    stationKey: 'mesh',
    stationPos: WORLD_STATIONS.mesh,
    camera: { position: [-21.5, 4.8, 4.5], target: [-33.5, 2.0, -10], fov: 46, arcLift: 11 },
    panelSide: 'left',
    presenterNote:
      'Summarize clearly: classical mechanics (inertia, gravity separation, log₁₀ scaling, Gaussian envelopes) enables a phone to detect deliberate shaking and report consistent MMI estimates—while remaining honest that uncalibrated chair tests differ from true seismic networks.',
  },

  // ---- 06: FUTURE WORK (MAIN — Deep Teal Corner Motif Template Page 7) ----
  {
    id: 'future-work',
    index: 13,
    hierarchyCode: '06',
    isMainSlide: true,
    mainSectionId: 'future-work',
    mainSectionLabel: 'Future Work',
    parentIndex: 13,
    shortLabel: 'Future Work',
    sectionTag: 'Future Work',
    archetype: 'future-work',
    mood: 'dark',
    title: 'Future Work',
    subtitle: 'Roadmap from single-phone prototype to a calibrated, networked seismic observatory.',
    stationKey: 'mesh',
    stationPos: WORLD_STATIONS.mesh,
    camera: { position: [-42.0, 9.5, 10.0], target: [-31.0, 2.2, -10], fov: 48, arcLift: 7 },
    panelSide: 'center',
    presenterNote:
      'Outline the four next steps: rigid 3-axis mounting, calibration against a professional seismometer/shake table, validating event classification on real recordings, and crowdsourcing phones into a regional network like MyShake.',
  },

  // ---- 07: THANK YOU! (MAIN — Dark Petrol 4 Tangent Circles Band Template Page 8) ----
  {
    id: 'thank-you',
    index: 14,
    hierarchyCode: '07',
    isMainSlide: true,
    mainSectionId: 'thank-you',
    mainSectionLabel: 'Thank You',
    parentIndex: 14,
    shortLabel: 'Thank You',
    sectionTag: 'Department of Physics · SIT',
    archetype: 'closing',
    mood: 'dark',
    title: 'THANK YOU!',
    subtitle: `Course Advisor: ${COURSE_ADVISOR} · ${REPORT_DATE}`,
    stationKey: 'hero',
    stationPos: [0, 0, 26],
    camera: { position: [0, 26.0, 58.0], target: [-18.0, 1.5, -30.0], fov: 50, arcLift: 14 },
    panelSide: 'center',
    presenterNote:
      'Thank Prof. Billign Solomon and the audience. Invite questions on the physics derivations, the app code overview, Table 4 results, or the 3D SIT Administration Building resonance simulation.',
  },
];

// Derived Main-Section hierarchy for the grouped Control Dock & breadcrumb navigation
export const MAIN_SECTIONS: MainSectionMeta[] = [
  'title',
  'intro',
  'methodology',
  'results',
  'conclusion',
  'future-work',
  'thank-you',
].map((id) => {
  const members = SLIDES.filter((s) => s.mainSectionId === id);
  const first = members[0];
  return {
    id: id as MainSectionId,
    code: first.hierarchyCode,
    label: first.mainSectionLabel,
    mainSlideIndex: first.index,
    slideIndices: members.map((m) => m.index),
  };
});

export type AdminCameraAngle = 'front' | 'rear' | 'cantilever' | 'aerial';

// Relative to SIT Admin Building world anchor [-106, 0, -18]
export const ADMIN_CAMERA_ANGLES: Record<AdminCameraAngle, { label: string; spec: CameraSpec }> = {
  front: {
    label: 'Front Gate',
    spec: { position: [-110.0, 9.2, 16.5], target: [-101.0, 6.2, -18.0], fov: 46, arcLift: 6 },
  },
  rear: {
    label: 'Sunset Rear',
    spec: { position: [-104.0, 7.8, -48.5], target: [-109.0, 6.8, -18.0], fov: 46, arcLift: 8 },
  },
  cantilever: {
    label: 'Cantilever',
    spec: { position: [-131.5, 4.8, -6.0], target: [-117.5, 5.8, -18.0], fov: 48, arcLift: 5 },
  },
  aerial: {
    label: 'Aerial',
    spec: { position: [-82.0, 29.0, 22.0], target: [-108.0, 5.0, -18.0], fov: 48, arcLift: 10 },
  },
};

export const WORLD_OVERVIEW_CAMERA: CameraSpec = {
  position: [-14, 96, 62],
  target: [-16, 0, -44],
  fov: 52,
  arcLift: 12,
};
