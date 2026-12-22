import React, { useState } from 'react';
import {
  Play,
  Square,
  AlertTriangle,
  ArrowRight,
  Sun,
  Moon,
  Layers,
  CornerUpLeft,
  ChevronRight,
  Cpu,
  Filter,
  Activity,
  Bell,
} from 'lucide-react';
import {
  SlideDefinition,
  SLIDES,
  HISTORICAL_QUAKES,
  HistoricalQuake,
  MMI_LADDER,
  EXPERIMENTAL_ROUNDS,
  SENSOR_SPECS,
  REFERENCES_SHORT,
  COURSE_ADVISOR,
  REPORT_DATE,
  BREAKOUT_GROUP,
  SUBGROUP_NAME,
  TEAM_MEMBERS,
  ADMIN_CAMERA_ANGLES,
  AdminCameraAngle,
} from '../data/slides';
import {
  SitAstroidIcon,
  SitLogoMark,
  SitCornerMotif,
  SitFourCirclesBand,
} from './SitBrand';
import { LiveWaveformChart } from './LiveWaveformChart';
import { FrequencyResponsePlot, ExperimentMmiPlot } from './PhysicsPlots';
import {
  computeMmiFromPgaG,
  computePgaFromMagnitude,
  getDamageInfo,
  getMmiInfo,
} from '../utils/seismic';
import { GravityFilterView } from '../three/worldManager';
import { AdminTelemetry } from '../three/sitAdminBuilding';

interface SlideContentProps {
  slide: SlideDefinition;
  direction: 1 | -1;
  isSubTransition: boolean;
  filterView: GravityFilterView;
  onChangeFilterView: (v: GravityFilterView) => void;
  mmiTestPga: number;
  onSelectMmiTier: (pgaG: number) => void;
  simPresetId: string;
  simMag: number;
  simDur: number;
  simFreq: number;
  simActive: boolean;
  simStartTime: number;
  onSelectPreset: (q: HistoricalQuake) => void;
  onChangeSimMag: (v: number) => void;
  onChangeSimDur: (v: number) => void;
  onChangeSimFreq: (v: number) => void;
  onTriggerSim: () => void;
  onStopSim: () => void;
  onJumpToSlide: (idx: number) => void;
  adminXray: boolean;
  adminMood: 'night' | 'sunset';
  adminAngle: AdminCameraAngle;
  adminQuakeActive: boolean;
  adminQuakePreset: string;
  adminTelemetry: AdminTelemetry;
  onToggleAdminXray: () => void;
  onChangeAdminMood: (m: 'night' | 'sunset') => void;
  onChangeAdminAngle: (a: AdminCameraAngle) => void;
  onTriggerAdminQuake: (preset: 'light' | 'moderate' | 'strong' | 'extreme') => void;
  onStopAdminQuake: () => void;
}

const RunningHeader: React.FC<{
  dark: boolean;
  slide: SlideDefinition;
  onJumpToSlide: (idx: number) => void;
}> = ({ dark, slide, onJumpToSlide }) => (
  <div
    className={`flex items-center justify-between pb-2.5 mb-3.5 border-b text-[11px] tracking-[0.04em] ${
      dark
        ? 'border-white/12 text-[#A7C0C3]'
        : 'border-[#082A30]/12 text-[#3B5B61]'
    }`}
  >
    <div className="flex items-center gap-2 min-w-0">
      <SitLogoMark variant={dark ? 'dark' : 'light'} compact />
      <span aria-hidden="true" className="opacity-35">|</span>
      {slide.isMainSlide ? (
        <span className="truncate font-semibold text-[#FF7A47]">
          {slide.hierarchyCode} · {slide.mainSectionLabel}
        </span>
      ) : (
        <div className="flex items-center gap-1 min-w-0">
          <button
            type="button"
            onClick={() => onJumpToSlide(slide.parentIndex)}
            className="inline-flex items-center gap-1 hover:text-[#FF5A1F] transition-colors cursor-pointer truncate font-medium"
            title={`Return to ${slide.mainSectionLabel}`}
          >
            <CornerUpLeft className="w-3 h-3 shrink-0" />
            <span className="truncate">{slide.mainSectionLabel}</span>
          </button>
          <ChevronRight className="w-3 h-3 opacity-45 shrink-0" />
          <span className="font-mono font-semibold text-[#FF5A1F] shrink-0">
            {slide.hierarchyCode}
          </span>
        </div>
      )}
    </div>
    <span className="font-mono tabular-nums shrink-0 pl-3 text-[10.5px]">
      {slide.isMainSlide ? 'MAIN' : `SUB ${slide.subIndex}/${slide.subCount}`}
    </span>
  </div>
);

export const SlideContent: React.FC<SlideContentProps> = ({
  slide,
  direction,
  isSubTransition,
  filterView,
  onChangeFilterView,
  mmiTestPga,
  onSelectMmiTier,
  simPresetId,
  simMag,
  simDur,
  simFreq,
  simActive,
  simStartTime,
  onSelectPreset,
  onChangeSimMag,
  onChangeSimDur,
  onChangeSimFreq,
  onTriggerSim,
  onStopSim,
  onJumpToSlide,
  adminXray,
  adminMood,
  adminAngle,
  adminQuakeActive,
  adminQuakePreset,
  adminTelemetry,
  onToggleAdminXray,
  onChangeAdminMood,
  onChangeAdminAngle,
  onTriggerAdminQuake,
  onStopAdminQuake,
}) => {
  const [activeExpRound, setActiveExpRound] = useState<number | null>(2);

  // Visually distinct transition choreography:
  // Main <-> Main = sweeping horizontal 3D reveal
  // Main <-> Sub / Sub <-> Sub = tight nested vertical glide
  const animClass = isSubTransition
    ? direction === 1
      ? 'sub-enter-forward'
      : 'sub-enter-backward'
    : direction === 1
    ? 'slide-enter-forward'
    : 'slide-enter-backward';

  const simPga =
    simPresetId === 'custom'
      ? computePgaFromMagnitude(simMag)
      : HISTORICAL_QUAKES.find((q) => q.id === simPresetId)?.pgaG ??
        computePgaFromMagnitude(simMag);
  const simMmi = computeMmiFromPgaG(simPga);
  const simMmiInfo = getMmiInfo(simMmi);
  const simDamage = getDamageInfo(simMag);

  const subSlidesOfSection = SLIDES.filter(
    (s) => s.mainSectionId === slide.mainSectionId && !s.isMainSlide
  );

  const positionClass =
    slide.panelSide === 'center'
      ? 'left-1/2 -translate-x-1/2'
      : slide.panelSide === 'right'
      ? 'right-5 md:right-10 lg:right-14'
      : 'left-5 md:left-10 lg:left-14';

  const cardSurface =
    slide.mood === 'dark'
      ? 'bg-[rgba(7,31,37,0.9)] border-white/14 text-[#F2F6F6]'
      : slide.mood === 'mist'
      ? 'bg-[rgba(220,231,230,0.96)] border-[#082A30]/14 text-[#082A30]'
      : 'bg-[rgba(250,252,252,0.96)] border-[#082A30]/12 text-[#082A30]';

  // Subtle nested accent rail on sub-slides so hierarchy is unmistakable
  const subRailClass = !slide.isMainSlide ? 'border-l-[3px] border-l-[#FF5A1F]' : '';

  // =========================================================================
  // 01: TITLE SLIDE (Template Page 1: SIT logo + crosshairs + tangent circles)
  // =========================================================================
  if (slide.archetype === 'title') {
    return (
      <div
        key={slide.id}
        className={`fixed inset-0 z-20 flex items-center pointer-events-none ${animClass}`}
      >
        {/* Subtle crosshair horizontal rule matching template Page 1 */}
        <div
          aria-hidden="true"
          className="fixed left-0 right-0 top-[47%] h-px bg-[#DCE7E6]/20 pointer-events-none"
        />
        <SitFourCirclesBand
          side="right"
          className="fixed right-0 top-1/2 -translate-y-1/2 w-[360px] h-[300px] opacity-65 pointer-events-none hidden lg:block"
        />

        <div className="pointer-events-auto ml-6 md:ml-12 lg:ml-16 max-w-[560px] w-[calc(100vw-3rem)]">
          <div className="mb-7 stagger-1">
            <SitLogoMark variant="dark" />
          </div>
          <h1 className="font-display font-bold text-[#F2F6F6] text-[clamp(2.4rem,4.7vw,4.15rem)] leading-[1.04] tracking-[-0.025em] [text-wrap:balance] stagger-1">
            {slide.title}
          </h1>
          <p className="mt-3.5 text-[#FF6F3B] font-display font-medium text-base md:text-[1.15rem] leading-snug max-w-[44ch] stagger-2">
            {slide.subtitle}
          </p>

          <div className="mt-8 space-y-1.5 text-sm md:text-[15px] font-medium text-[#DCE7E6] stagger-3">
            <div>{BREAKOUT_GROUP}</div>
            <div>{SUBGROUP_NAME}</div>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3 text-xs text-[#B5CBCD] stagger-3">
            <span>Advisor: {COURSE_ADVISOR}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{REPORT_DATE}</span>
          </div>

          <div className="mt-7 stagger-4">
            <button
              type="button"
              onClick={() => onJumpToSlide(1)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#FF5A1F] hover:bg-[#E84D15] text-white text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Start presentation
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // 02: INTRODUCTION (Template Page 2: Pale mist canvas + bold orange title)
  // =========================================================================
  if (slide.archetype === 'overview') {
    return (
      <div
        key={slide.id}
        className={`pointer-events-auto fixed top-1/2 -translate-y-1/2 ${positionClass} max-w-[560px] w-[calc(100vw-2.5rem)] max-h-[calc(100vh-150px)] overflow-y-auto sit-scroll rounded-2xl border p-7 md:p-9 shadow-2xl ${cardSurface} ${animClass} z-20`}
      >
        <RunningHeader dark={false} slide={slide} onJumpToSlide={onJumpToSlide} />
        <h2 className="font-display font-extrabold text-[#FF5A1F] text-[clamp(1.9rem,3.4vw,2.75rem)] tracking-[0.02em] leading-none stagger-1">
          {slide.title}
        </h2>
        <p className="mt-3.5 text-[#143940] text-[15px] leading-relaxed stagger-2">
          {slide.subtitle}
        </p>

        <ul className="mt-5 space-y-2.5 text-[13.5px] text-[#0E3138] stagger-3">
          {[
            ['02', 'Introduction — Waves, inertia (F = ma) & magnitude limit'],
            ['03', 'Methodology — Gravity filter, MMI math & app code overview'],
            ['04', 'Results (Analysis) — Table 4, wave sim & SIT Admin Building'],
            ['05', 'Conclusion, Future Work & References'],
          ].map(([num, text]) => (
            <li key={num} className="flex items-start gap-3 pb-2 border-b border-[#082A30]/10 last:border-b-0">
              <span className="font-mono text-xs font-semibold text-[#FF5A1F] pt-0.5 shrink-0 tabular-nums">
                {num}
              </span>
              <span className="leading-snug">{text}</span>
            </li>
          ))}
        </ul>

        {/* Nested Sub-Slide Launcher */}
        <div className="mt-5 pt-4 border-t border-[#082A30]/12 stagger-4">
          <div className="text-[10.5px] font-semibold tracking-[0.06em] text-[#4B6B71] mb-2 uppercase">
            Sub-slides in Introduction
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {subSlidesOfSection.map((sub) => (
              <button
                key={sub.id}
                type="button"
                onClick={() => onJumpToSlide(sub.index)}
                className="text-left rounded-lg bg-white/80 hover:bg-[#082A30] hover:text-white border border-[#082A30]/12 px-3 py-2 transition-colors cursor-pointer group"
              >
                <div className="font-mono text-[10.5px] text-[#FF5A1F] font-semibold">
                  {sub.hierarchyCode}
                </div>
                <div className="text-xs font-semibold leading-snug">{sub.shortLabel}</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // 03 & 04: METHODOLOGY / RESULTS (ANALYSIS) MAIN DIVIDERS
  // (Template Pages 3 & 4: Interlocking geometric corner motif + orange line)
  // =========================================================================
  if (slide.archetype === 'divider') {
    return (
      <div
        key={slide.id}
        className={`pointer-events-auto fixed top-1/2 -translate-y-1/2 ${positionClass} max-w-[530px] w-[calc(100vw-2.5rem)] rounded-2xl border p-8 md:p-10 shadow-2xl bg-[rgba(10,58,66,0.92)] border-[#DCE7E6]/20 text-[#DCE7E6] ${animClass} z-20 overflow-hidden`}
      >
        <SitCornerMotif className="absolute top-0 left-0 w-32 h-32 opacity-75" />
        <div className="relative z-10 pt-10">
          <div className="font-mono text-xs tracking-[0.12em] text-[#FF7A47] font-semibold mb-2 stagger-1">
            MAIN SECTION {slide.hierarchyCode}
          </div>
          <h2 className="font-display font-bold text-[clamp(2rem,3.6vw,2.9rem)] leading-[1.08] tracking-[-0.02em] text-[#E6F1F0] stagger-1">
            {slide.title}
          </h2>
          {/* Exact crisp orange underline from Template Pages 3 & 4 */}
          <div className="mt-3.5 h-[2.5px] w-44 bg-[#FF5A1F] stagger-2" />
          {slide.subtitle && (
            <p className="mt-4 text-[#C5D8D9] text-sm md:text-[14.5px] leading-relaxed stagger-2">
              {slide.subtitle}
            </p>
          )}

          {/* Nested Sub-Slide Directory */}
          {subSlidesOfSection.length > 0 && (
            <div className="mt-6 space-y-2 stagger-3">
              <div className="text-[10px] font-semibold tracking-[0.08em] text-[#8FB0B4] uppercase">
                Nested sub-slides — dive in
              </div>
              {subSlidesOfSection.map((sub) => (
                <button
                  key={sub.id}
                  type="button"
                  onClick={() => onJumpToSlide(sub.index)}
                  className="w-full flex items-center justify-between gap-3 rounded-lg bg-white/7 hover:bg-[#FF5A1F] border border-white/12 hover:border-[#FF5A1F] px-3.5 py-2.5 text-left transition-colors cursor-pointer group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="font-mono text-xs font-bold text-[#FF7A47] group-hover:text-white tabular-nums shrink-0">
                      {sub.hierarchyCode}
                    </span>
                    <span className="text-xs sm:text-[13px] font-medium text-[#F2F6F6] truncate">
                      {sub.title}
                    </span>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-[#FF7A47] group-hover:text-white shrink-0" />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  // =========================================================================
  // 05: CONCLUSION (Template Page 6: Split dark petrol top bar + pale mist body)
  // =========================================================================
  if (slide.archetype === 'conclusion') {
    return (
      <div
        key={slide.id}
        className={`pointer-events-auto fixed top-1/2 -translate-y-1/2 ${positionClass} max-w-[600px] w-[calc(100vw-2.5rem)] max-h-[calc(100vh-150px)] overflow-y-auto sit-scroll rounded-2xl border border-[#082A30]/18 shadow-2xl overflow-hidden ${animClass} z-20`}
      >
        {/* Solid deep petrol header band matching Template Page 6 */}
        <div className="bg-[#0A3A42] px-7 pt-5 pb-5 border-b border-white/10">
          <RunningHeader dark slide={slide} onJumpToSlide={onJumpToSlide} />
          <h2 className="font-display font-bold text-[#FF5A1F] text-[clamp(2rem,3.4vw,2.65rem)] leading-none tracking-[-0.015em] stagger-1">
            {slide.title}
          </h2>
        </div>

        {/* Pale mist body matching Template Page 6 */}
        <div className="bg-[#DCE7E6] px-7 py-5 text-[#082A30] space-y-4">
          <p className="text-[14px] leading-relaxed font-medium text-[#103840] stagger-2">
            Classical mechanics — inertia (<span className="font-mono">F = ma</span>), discrete gravity separation (<span className="font-mono">α = 0.8</span>), logarithmic PGA–MMI scaling, and Gaussian wave envelopes — enables an everyday smartphone to detect deliberate shaking and produce internally consistent intensity estimates.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 stagger-3">
            <div className="rounded-xl bg-white/80 border border-[#082A30]/10 p-3.5">
              <div className="text-xs font-bold text-[#082A30] mb-1.5">Key achievements</div>
              <ul className="space-y-1 text-[11.5px] text-[#26474D] leading-snug">
                <li>• Real-time ~50 Hz filtering isolates shaking</li>
                <li>• Mean Table 4 arithmetic diff: <strong>0.06 MMI</strong></li>
                <li>• Weakest chair round = <strong>49× rest baseline</strong></li>
                <li>• Interactive 3D SIT Admin resonance twin</li>
              </ul>
            </div>
            <div className="rounded-xl bg-[#EDF3F2] border border-[#082A30]/10 p-3.5">
              <div className="text-xs font-bold text-[#082A30] mb-1.5">Honest limitations</div>
              <ul className="space-y-1 text-[11.5px] text-[#26474D] leading-snug">
                <li>• No reference calibration instrument used</li>
                <li>• Vertical channel dominated chair test</li>
                <li>• Filter weakens motion below ≈ 2 Hz</li>
                <li>• Single phone cannot size or locate quakes</li>
              </ul>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-[#082A30]/12 stagger-4">
            <span className="text-[11px] text-[#3B5B61]">
              Next section: calibrated sensors &amp; networked detection
            </span>
            <button
              type="button"
              onClick={() => onJumpToSlide(13)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF5A1F] hover:text-[#082A30] cursor-pointer whitespace-nowrap"
            >
              Future Work
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // 06: FUTURE WORK (Template Page 7: Deep teal + corner motif + centered orange title)
  // =========================================================================
  if (slide.archetype === 'future-work') {
    return (
      <div
        key={slide.id}
        className={`pointer-events-auto fixed top-1/2 -translate-y-1/2 ${positionClass} max-w-[680px] w-[calc(100vw-2.5rem)] max-h-[calc(100vh-150px)] overflow-y-auto sit-scroll rounded-2xl border border-[#DCE7E6]/20 bg-[rgba(10,58,66,0.93)] text-[#F2F6F6] p-7 md:p-8 shadow-2xl overflow-hidden ${animClass} z-20`}
      >
        <SitCornerMotif className="absolute top-0 left-0 w-28 h-28 opacity-75" />
        <div className="relative z-10">
          <RunningHeader dark slide={slide} onJumpToSlide={onJumpToSlide} />
          <h2 className="text-center font-display font-extrabold text-[#FF5A1F] text-[clamp(2rem,3.6vw,2.75rem)] tracking-[-0.015em] leading-none stagger-1">
            {slide.title}
          </h2>
          <p className="mt-2.5 text-center text-[#C5D8D9] text-sm max-w-[46ch] mx-auto stagger-2">
            {slide.subtitle}
          </p>

          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3 stagger-3">
            {[
              ['01', 'Rigid 3-axis mounting', 'Firmly mount test devices and record all three acceleration axes (X, Y, Z) simultaneously.'],
              ['02', 'Reference calibration', 'Compare smartphone readings side-by-side with a calibrated shake table or reference seismometer.'],
              ['03', 'Real-data classifier', 'Train and validate an event detector distinguishing genuine P/S waves from footsteps or vehicle bumps.'],
              ['04', 'Crowdsourced network', 'Link multiple phones together (like MyShake) to triangulate epicenters and estimate magnitude honestly.'],
            ].map(([num, head, body]) => (
              <div
                key={num}
                className="rounded-xl bg-[#072B31]/85 border border-white/12 p-4"
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-mono text-xs font-bold text-[#FF7A47]">{num}</span>
                  <h3 className="text-sm font-semibold text-white">{head}</h3>
                </div>
                <p className="text-[11.5px] text-[#BDD1D3] leading-relaxed">{body}</p>
              </div>
            ))}
          </div>

          <div className="mt-5 pt-3 border-t border-white/12 stagger-4">
            <div className="text-[10.5px] font-semibold text-[#FF7A47] mb-1.5">Key References</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-0.5 text-[10.5px] text-[#B5CBCD]">
              {REFERENCES_SHORT.map((ref) => (
                <div key={ref} className="truncate">• {ref}</div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // 07: THANK YOU! (Template Page 8: Dark petrol + 4 tangent circles band)
  // =========================================================================
  if (slide.archetype === 'closing') {
    return (
      <div
        key={slide.id}
        className={`pointer-events-auto fixed top-1/2 -translate-y-1/2 ${positionClass} max-w-[720px] w-[calc(100vw-2.5rem)] max-h-[calc(100vh-148px)] overflow-y-auto sit-scroll rounded-2xl border border-white/14 bg-[rgba(6,28,33,0.92)] p-7 md:p-9 shadow-2xl overflow-hidden ${animClass} z-20`}
      >
        <SitFourCirclesBand
          side="left"
          className="absolute -left-8 top-1/2 -translate-y-1/2 w-[260px] h-[220px] opacity-55"
        />
        <div className="relative z-10">
          <div className="flex items-center justify-between gap-4 border-y border-white/15 py-5 mb-5 stagger-1">
            <div>
              <h2 className="font-display font-extrabold text-[#DCE7E6] text-[clamp(2.2rem,4.5vw,3.4rem)] leading-none tracking-[0.02em]">
                {slide.title}
              </h2>
              <p className="mt-2 text-[#FF7A47] text-xs sm:text-sm font-medium">
                {slide.subtitle}
              </p>
            </div>
            <SitLogoMark variant="dark" compact />
          </div>

          <div className="stagger-2">
            <div className="text-[11px] font-semibold tracking-[0.06em] text-[#FF7A47] mb-2.5">
              Group Members · Shaggar Institute of Technology
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-1.5 text-[12px]">
              {TEAM_MEMBERS.map((m) => (
                <div
                  key={m.id}
                  className="flex items-center justify-between gap-2 border-b border-white/8 pb-1"
                >
                  <span className="text-[#F2F6F6] truncate">{m.name}</span>
                  <span className="font-mono text-[10.5px] text-[#9CB7BA] tabular-nums shrink-0">
                    {m.id}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-5 flex items-center justify-between text-[11px] text-[#9CB7BA] stagger-3">
            <span>Excellence in Science and Technology</span>
            <button
              type="button"
              onClick={() => onJumpToSlide(0)}
              className="text-[#FF7A47] hover:text-white font-medium transition-colors cursor-pointer"
            >
              Restart deck
            </button>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // SUB-SLIDES: 2.1, 2.2, 3.1, 3.2, 3.3 (App Code), 4.1, 4.2, 4.3 (SIT Admin)
  // =========================================================================
  const widthClass =
    slide.archetype === 'code-overview'
      ? 'max-w-[660px]'
      : slide.archetype === 'simulator'
      ? 'max-w-[565px]'
      : slide.archetype === 'comparison' || slide.archetype === 'experiment'
      ? 'max-w-[595px]'
      : slide.archetype === 'equation'
      ? 'max-w-[555px]'
      : 'max-w-[530px]';

  return (
    <div
      key={slide.id}
      className={`pointer-events-auto fixed top-1/2 -translate-y-1/2 ${positionClass} ${widthClass} w-[calc(100vw-2.5rem)] max-h-[calc(100vh-154px)] overflow-y-auto sit-scroll rounded-2xl border ${subRailClass} p-6 md:p-7 shadow-2xl ${cardSurface} ${animClass} z-20`}
    >
      <RunningHeader
        dark={slide.mood === 'dark'}
        slide={slide}
        onJumpToSlide={onJumpToSlide}
      />

      {slide.archetype === 'key-idea' ? (
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.08em] text-[#35565B] stagger-1">
            <SitAstroidIcon size={14} />
            <span>Key Idea · {slide.hierarchyCode}</span>
          </div>
          <h2 className="font-display font-bold text-[clamp(1.6rem,2.6vw,2.15rem)] leading-[1.18] tracking-[-0.02em] text-[#082A30] [text-wrap:balance] stagger-2">
            {slide.title}
          </h2>
          <p className="text-[#2C4B50] text-sm md:text-[15px] leading-relaxed max-w-[46ch] stagger-3">
            {slide.subtitle}
          </p>
        </div>
      ) : (
        <>
          <h2 className="font-display font-bold tracking-[-0.02em] leading-[1.12] [text-wrap:balance] text-[clamp(1.45rem,2.3vw,1.98rem)] stagger-1">
            {slide.title}
          </h2>
          {slide.subtitle && (
            <p
              className={`mt-1.5 text-[13.5px] leading-relaxed stagger-2 ${
                slide.mood === 'dark' ? 'text-[#B5CBCD]' : 'text-[#3B5B61]'
              }`}
            >
              {slide.subtitle}
            </p>
          )}
        </>
      )}

      {/* --- 2.1: INERTIA (F=ma) VS MAGNITUDE & INTENSITY --- */}
      {slide.archetype === 'comparison' && (
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 stagger-3">
          <div className="rounded-xl bg-[#EDF3F2] p-4 border border-[#082A30]/10">
            <h3 className="font-display font-bold text-sm text-[#082A30] mb-2 flex items-center gap-2">
              <SitAstroidIcon size={11} />
              MEMS inertia &amp; waves
            </h3>
            <div className="font-mono text-xs bg-white/75 rounded-md px-2.5 py-1.5 text-[#082A30] border border-[#082A30]/10 mb-2.5">
              <span className="text-[#FF5A1F] font-semibold">(1)</span>  F = ma
            </div>
            <ul className="space-y-1.5 text-[12.5px] text-[#1D4047] leading-snug">
              <li>• Crustal stress releases <strong>P, S,</strong> and <strong>surface waves</strong></li>
              <li>• Microscopic proof mass lags behind sudden motion (Newton’s 1st law)</li>
              <li>• Displacement converts directly into electrical acceleration output</li>
            </ul>
          </div>
          <div className="rounded-xl bg-[#F4F7F7] p-4 border border-[#082A30]/10">
            <h3 className="font-display font-bold text-sm text-[#082A30] mb-2.5">
              Magnitude vs. Intensity
            </h3>
            <ul className="space-y-2 text-[12.5px] text-[#2C4B50] leading-snug">
              <li>
                <strong className="text-[#082A30]">Magnitude (source):</strong> Energy released at the fault. +1 step = <strong>10× amplitude</strong>, <strong>≈ 32× energy</strong>.
              </li>
              <li>
                <strong className="text-[#082A30]">Intensity (local):</strong> Observed shaking at one site (MMI I–XII).
              </li>
              <li className="pt-1 border-t border-[#082A30]/10 text-[#3B5B61]">
                One phone estimates <em>intensity</em> where it sits — never source magnitude.
              </li>
            </ul>
          </div>
        </div>
      )}

      {/* --- 3.1: GRAVITY FILTER (EQS 2-4) + FIGURE 1 --- */}
      {slide.archetype === 'equation' && (
        <div className="mt-3.5 space-y-3 stagger-3">
          <div className="rounded-xl bg-[#EDF3F2] border border-[#082A30]/10 p-3 font-mono text-[11.5px] text-[#082A30] space-y-1">
            <div>
              <span className="text-[#FF5A1F] font-semibold">(2)</span> a_measured = a_ground + g
              <span className="text-[#4B6B71] text-[10.5px] ml-2">g ≈ 9.8 m/s²</span>
            </div>
            <div>
              <span className="text-[#FF5A1F] font-semibold">(3)</span> g_new = α·g_old + (1 − α)·a_measured
              <span className="text-[#4B6B71] text-[10.5px] ml-2">α = 0.8</span>
            </div>
            <div>
              <span className="text-[#FF5A1F] font-semibold">(4)</span> a_linear = a_measured − g_new
              <span className="text-[#4B6B71] text-[10.5px] ml-2">f = 1/T</span>
            </div>
          </div>

          <div className="flex items-center gap-1 p-1 rounded-lg bg-[#E4ECEB]">
            {(
              [
                ['raw', 'Raw + Gravity'],
                ['gravity', 'Gravity Only'],
                ['isolated', 'Isolated Shaking'],
              ] as [GravityFilterView, string][]
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => onChangeFilterView(key)}
                className={`flex-1 px-2 py-1.5 rounded-md text-[11.5px] font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  filterView === key
                    ? 'bg-[#082A30] text-white'
                    : 'text-[#2D4F55] hover:text-[#082A30]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <LiveWaveformChart mode="gravity" filterView={filterView} dark={false} height={82} />
          <FrequencyResponsePlot dark={false} />
        </div>
      )}

      {/* --- 3.2: PGA TO MMI (EQS 5-7) + INTERACTIVE SHAKE-TABLE CITY --- */}
      {slide.archetype === 'figure-mmi' && (
        <div className="mt-3.5 space-y-3 stagger-3">
          <div className="rounded-xl bg-[#EDF3F2] border border-[#082A30]/10 p-3 font-mono text-[11.5px] text-[#082A30] space-y-1">
            <div><span className="text-[#FF5A1F] font-semibold">(5)</span> PGA = max |a_linear,z(t)|</div>
            <div><span className="text-[#FF5A1F] font-semibold">(6)</span> MMI = 3.66 · log₁₀(PGA_cm/s²) − 1.66</div>
            <div><span className="text-[#FF5A1F] font-semibold">(7)</span> PGA_cm/s² = PGA_g × 980.665</div>
            <div className="pt-1 border-t border-[#082A30]/10 text-[10.5px] text-[#3B5B61]">
              Example: 0.1556 g = 152.6 cm/s² → <strong>MMI 6.3 (Strong)</strong>
            </div>
          </div>

          <div className="space-y-1.5">
            {MMI_LADDER.map((tier) => {
              const active = Math.abs(mmiTestPga - tier.pgaG) < 0.001;
              return (
                <button
                  key={tier.roman}
                  type="button"
                  onClick={() => onSelectMmiTier(tier.pgaG)}
                  className={`w-full text-left px-3.5 py-2 rounded-xl border transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                    active
                      ? 'bg-[#082A30] text-white border-[#082A30]'
                      : 'bg-[#EDF3F2] text-[#082A30] border-[#082A30]/10 hover:bg-[#DFE9E8]'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`font-display font-bold text-base w-8 tabular-nums shrink-0 ${
                        active ? 'text-[#FF6F3B]' : 'text-[#FF5A1F]'
                      }`}
                    >
                      {tier.roman}
                    </span>
                    <div className="min-w-0">
                      <div className="text-[13px] font-semibold truncate">{tier.label}</div>
                      <div
                        className={`text-[11px] truncate ${
                          active ? 'text-[#C2D4D6]' : 'text-[#4B6B71]'
                        }`}
                      >
                        {tier.experience}
                      </div>
                    </div>
                  </div>
                  <span className="font-mono text-xs tabular-nums shrink-0">
                    {tier.pgaG} g
                  </span>
                </button>
              );
            })}
          </div>
          <p className="text-[11px] text-[#4B6B71]">
            Wald et al. (1999) / Worden et al. (2012) relation fitted to intensities V–VIII.
          </p>
        </div>
      )}

      {/* --- 3.3: ONE-SLIDE APP CODE OVERVIEW (Under Methodology!) --- */}
      {slide.archetype === 'code-overview' && (
        <div className="mt-3.5 space-y-3 stagger-3">
          {/* 4-Stage Pipeline Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[10.5px]">
            {[
              { icon: Cpu, title: '1. Sensor Input', desc: 'LSM6DSO @ ~50 Hz' },
              { icon: Filter, title: '2. Gravity Filter', desc: 'Low/High-pass α = 0.8' },
              { icon: Activity, title: '3. PGA → MMI', desc: 'Eq. (6) log₁₀ scaling' },
              { icon: Bell, title: '4. Alert & Log', desc: 'Threshold + History' },
            ].map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="rounded-lg bg-white/6 border border-white/12 px-2.5 py-2"
              >
                <Icon className="w-3.5 h-3.5 text-[#FF7A47] mb-1" />
                <div className="font-semibold text-white leading-tight">{title}</div>
                <div className="text-[#9CB7BA] text-[10px] mt-0.5">{desc}</div>
              </div>
            ))}
          </div>

          {/* Concise, Readable Core Processing Logic (Kotlin / Android) */}
          <div className="rounded-xl bg-[#041418] border border-white/12 p-3.5 font-mono text-[10.8px] leading-[1.52] text-[#D9EAEB] overflow-x-auto sit-scroll">
            <div className="text-[#789BA0] mb-1">// 1. High-pass gravity isolation  (onSensorChanged @ ~50 Hz)</div>
            <div>
              <span className="text-[#FF7A47]">val</span> alpha = <span className="text-[#9FE6C3]">0.8f</span>
              <span className="text-[#6F9095]"> // cutoff ≈ 2 Hz</span>
            </div>
            <div>gravity[i] = alpha * gravity[i] + (<span className="text-[#9FE6C3]">1f</span> - alpha) * raw[i]</div>
            <div>linear[i]  = raw[i] - gravity[i]</div>

            <div className="text-[#789BA0] mt-2.5 mb-1">// 2. Peak Ground Acceleration → Modified Mercalli Intensity</div>
            <div>
              <span className="text-[#FF7A47]">val</span> pgaG    = max(abs(linear.z)) / <span className="text-[#9FE6C3]">9.80665</span>
            </div>
            <div>
              <span className="text-[#FF7A47]">val</span> pgaCmS2 = pgaG * <span className="text-[#9FE6C3]">980.665</span>
            </div>
            <div>
              <span className="text-[#FF7A47]">val</span> mmi     = <span className="text-[#9FE6C3]">3.66</span> * log10(pgaCmS2) - <span className="text-[#9FE6C3]">1.66</span>
            </div>

            <div className="text-[#789BA0] mt-2.5 mb-1">// 3. Synthetic wave &amp; alert dispatch</div>
            <div>
              a(t) = pgaStar * exp(-((t - mu).pow(<span className="text-[#9FE6C3]">2</span>)) / (<span className="text-[#9FE6C3]">2</span> * sigma.pow(<span className="text-[#9FE6C3]">2</span>))) * sin(<span className="text-[#9FE6C3]">2</span> * PI * f * t)
            </div>
            <div>
              <span className="text-[#FF7A47]">if</span> (pgaG &gt;= threshold) triggerAlertAndSave(pgaG, mmi)
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 text-[10.5px]">
            {[
              ['Live', 'Real-time trace'],
              ['Simulate', 'Eq. (8)–(9) presets'],
              ['History', 'Logged peak events'],
              ['Settings', 'Sensitivity threshold'],
            ].map(([tab, role]) => (
              <div
                key={tab}
                className="rounded-md bg-white/5 border border-white/10 px-2.5 py-1.5 text-center"
              >
                <div className="font-semibold text-[#FF7A47]">{tab}</div>
                <div className="text-[#A7C0C3] text-[10px]">{role}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* --- 4.1: EXPERIMENTAL RESULTS & TABLE 4 (Template Page 5 Deep Teal!) --- */}
      {slide.archetype === 'experiment' && (
        <div className="mt-3 space-y-3 stagger-3">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 text-[10.5px]">
            {SENSOR_SPECS.slice(1, 5).map((sp) => (
              <div
                key={sp.label}
                className={`rounded-lg bg-white/6 border border-white/12 px-2.5 py-1.5 ${
                  sp.label === 'Sensor' ? 'col-span-2 sm:col-span-1' : ''
                }`}
              >
                <div className="text-[#9CB7BA]">{sp.label}</div>
                <div className="font-mono font-semibold text-[#F2F6F6] truncate">{sp.value}</div>
              </div>
            ))}
          </div>

          <div className="overflow-x-auto rounded-lg border border-white/14">
            <table className="w-full text-[11px] font-mono tabular-nums text-left">
              <thead className="bg-[#041418] text-[#DCE7E6] text-[10px]">
                <tr>
                  <th className="py-1.5 px-2.5">Rnd</th>
                  <th className="py-1.5 px-2">PGA (g)</th>
                  <th className="py-1.5 px-2">cm/s²</th>
                  <th className="py-1.5 px-2">Shown</th>
                  <th className="py-1.5 px-2">Eq. 6</th>
                  <th className="py-1.5 px-2.5 text-right">Δ</th>
                </tr>
              </thead>
              <tbody>
                {EXPERIMENTAL_ROUNDS.map((r) => {
                  const sel = activeExpRound === r.round;
                  return (
                    <tr
                      key={r.round}
                      onClick={() => setActiveExpRound(r.round)}
                      onMouseEnter={() => setActiveExpRound(r.round)}
                      className={`border-t border-white/8 cursor-pointer transition-colors ${
                        sel
                          ? 'bg-[#FF5A1F]/28 text-white font-semibold'
                          : 'bg-white/4 text-[#D6E3E2] hover:bg-white/10'
                      }`}
                    >
                      <td className="py-1 px-2.5">R{r.round}</td>
                      <td className="py-1 px-2">{r.pgaG.toFixed(4)}</td>
                      <td className="py-1 px-2">{r.pgaCmS2.toFixed(1)}</td>
                      <td className="py-1 px-2 text-[#FF7A47]">{r.mmiShown.toFixed(1)}</td>
                      <td className="py-1 px-2">{r.mmiCalc.toFixed(1)}</td>
                      <td className="py-1 px-2.5 text-right">{r.diff.toFixed(1)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="rounded-xl bg-white p-1.5">
            <ExperimentMmiPlot activeRound={activeExpRound} onSelectRound={setActiveExpRound} />
          </div>

          <p className="text-[11px] text-[#B5CBCD] leading-snug">
            Weakest round (0.0487 g) = <strong className="text-white">49× rest</strong>; strongest (0.3456 g) = <strong className="text-white">346× rest</strong>. Agreement with Eq. 6 confirms arithmetic consistency — not calibrated accuracy.
          </p>
        </div>
      )}

      {/* --- 4.2: INTERACTIVE EARTHQUAKE SIMULATOR --- */}
      {slide.archetype === 'simulator' && (
        <div className="mt-3.5 space-y-3 stagger-3">
          <div className="flex flex-wrap gap-1.5">
            {HISTORICAL_QUAKES.map((q) => {
              const selected = simPresetId === q.id;
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => onSelectPreset(q)}
                  className={`px-2.5 py-1.5 rounded-md text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 border ${
                    selected
                      ? 'bg-[#FF5A1F] border-[#FF5A1F] text-white'
                      : 'bg-white/6 border-white/14 text-[#D6E3E2] hover:bg-white/12'
                  }`}
                >
                  {q.year} {q.region} · M{q.magnitude}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-3 gap-3 text-[11px]">
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-[#9CB7BA]">Magnitude</span>
                <span className="font-mono tabular-nums text-white">{simMag.toFixed(1)}</span>
              </div>
              <input
                type="range"
                min={1.0}
                max={9.5}
                step={0.1}
                value={simMag}
                onChange={(e) => onChangeSimMag(Number(e.target.value))}
                className="sit-slider sit-slider-dark"
              />
            </div>
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-[#9CB7BA]">Duration</span>
                <span className="font-mono tabular-nums text-white">{simDur}s</span>
              </div>
              <input
                type="range"
                min={3}
                max={40}
                step={1}
                value={simDur}
                onChange={(e) => onChangeSimDur(Number(e.target.value))}
                className="sit-slider sit-slider-dark"
              />
            </div>
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-[#9CB7BA]">Frequency</span>
                <span className="font-mono tabular-nums text-white">{simFreq.toFixed(1)} Hz</span>
              </div>
              <input
                type="range"
                min={0.5}
                max={10}
                step={0.1}
                value={simFreq}
                onChange={(e) => onChangeSimFreq(Number(e.target.value))}
                className="sit-slider sit-slider-dark"
              />
            </div>
          </div>

          <LiveWaveformChart
            mode="simulator"
            simActive={simActive}
            simPga={simPga}
            simFreqHz={simFreq}
            simDurationSec={simDur}
            simStartTime={simStartTime}
            dark={true}
            height={90}
          />

          <div className="grid grid-cols-3 gap-2 text-center bg-white/5 border border-white/10 rounded-xl p-2.5">
            <div>
              <div className="text-[10px] text-[#9CB7BA]">Est. PGA</div>
              <div className="font-mono font-semibold text-sm text-white tabular-nums">
                {simPga.toFixed(3)} g
              </div>
            </div>
            <div className="border-x border-white/10">
              <div className="text-[10px] text-[#9CB7BA]">Intensity</div>
              <div className="font-display font-bold text-sm text-[#FF6F3B] tabular-nums">
                MMI {simMmiInfo.roman} · {simMmiInfo.label}
              </div>
            </div>
            <div>
              <div className="text-[10px] text-[#9CB7BA]">Class</div>
              <div className="font-display font-semibold text-sm text-white">
                {simDamage.cls}
              </div>
            </div>
          </div>

          <div className="flex items-start gap-2.5 text-[11.5px] rounded-lg bg-[#FF5A1F]/16 border border-[#FF5A1F]/35 px-3 py-2 text-[#FFE8DE]">
            <AlertTriangle className="w-4 h-4 text-[#FF6F3B] shrink-0 mt-0.5" />
            <span>
              <strong>{simDamage.effect}.</strong> {simMmiInfo.alertText}
            </span>
          </div>

          <div className="flex items-center justify-between gap-3">
            {!simActive ? (
              <button
                type="button"
                onClick={onTriggerSim}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#FF5A1F] hover:bg-[#E84D15] text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                Trigger quake
              </button>
            ) : (
              <button
                type="button"
                onClick={onStopSim}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/15 hover:bg-white/22 text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Square className="w-3 h-3 fill-current" />
                Stop simulation
              </button>
            )}
            <span className="text-[10px] text-[#9CB7BA] font-mono">
              (8) 0.015·10^0.5(M−4) · (9) μ=0.4T, σ=0.25T
            </span>
          </div>
          <p className="text-[10.5px] text-[#9CB7BA] leading-snug border-t border-white/10 pt-2">
            Math note: at <span className="font-mono text-[#E6F0F0]">M6.0, T=15s, f=2Hz</span>, envelope peaks at <span className="font-mono">t=6s</span> where <span className="font-mono">sin(24π)=0</span>; max ±0.150g swings occur at <span className="font-mono">5.875s / 6.125s</span>.
          </p>
        </div>
      )}

      {/* --- 4.3: SIT ADMINISTRATION BUILDING 3D DIGITAL TWIN --- */}
      {slide.archetype === 'admin-sim' && (
        <div className="mt-3.5 space-y-3.5 stagger-3">
          <div>
            <div className="text-[10.5px] font-medium text-[#9CB7BA] mb-1.5">Camera viewpoint</div>
            <div className="grid grid-cols-4 gap-1 p-1 rounded-lg bg-white/8">
              {(Object.keys(ADMIN_CAMERA_ANGLES) as AdminCameraAngle[]).map((key) => {
                const active = adminAngle === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => onChangeAdminAngle(key)}
                    className={`px-2 py-1.5 rounded-md text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap truncate ${
                      active
                        ? 'bg-[#FF5A1F] text-white'
                        : 'text-[#C8D9DB] hover:text-white hover:bg-white/8'
                    }`}
                  >
                    {ADMIN_CAMERA_ANGLES[key].label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 p-1 rounded-lg bg-white/8 flex-1">
              <button
                type="button"
                onClick={() => onChangeAdminMood('night')}
                className={`flex-1 inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-md text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  adminMood === 'night'
                    ? 'bg-[#1D4E56] text-white'
                    : 'text-[#B5CBCD] hover:text-white'
                }`}
              >
                <Moon className="w-3.5 h-3.5" />
                Night
              </button>
              <button
                type="button"
                onClick={() => onChangeAdminMood('sunset')}
                className={`flex-1 inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-md text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  adminMood === 'sunset'
                    ? 'bg-[#FF5A1F] text-white'
                    : 'text-[#B5CBCD] hover:text-white'
                }`}
              >
                <Sun className="w-3.5 h-3.5" />
                Sunset
              </button>
            </div>

            <button
              type="button"
              onClick={onToggleAdminXray}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                adminXray
                  ? 'bg-[#FF5A1F] border-[#FF5A1F] text-white'
                  : 'bg-white/8 border-white/14 text-[#E6F0F0] hover:bg-white/14'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              RC X-Ray
            </button>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[10.5px] font-medium text-[#9CB7BA]">
                Simulate earthquake on concrete frame (with live audio)
              </span>
              {adminQuakeActive && (
                <button
                  type="button"
                  onClick={onStopAdminQuake}
                  className="inline-flex items-center gap-1 text-[10.5px] text-[#FF7A47] hover:text-white font-medium cursor-pointer"
                >
                  <Square className="w-2.5 h-2.5 fill-current" />
                  Stop
                </button>
              )}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
              {(
                [
                  ['light', 'Light', '0.08 g'],
                  ['moderate', 'Moderate', '0.25 g'],
                  ['strong', 'Strong', '0.55 g'],
                  ['extreme', 'Severe', '0.95 g'],
                ] as const
              ).map(([id, label, g]) => {
                const active = adminQuakeActive && adminQuakePreset === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => onTriggerAdminQuake(id)}
                    className={`px-2 py-2 rounded-lg border text-center transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#FF5A1F] border-[#FF5A1F] text-white'
                        : 'bg-white/6 border-white/14 text-[#E6F0F0] hover:bg-white/14'
                    }`}
                  >
                    <div className="text-[11px] font-semibold leading-none">{label}</div>
                    <div className="font-mono text-[10px] opacity-80 mt-1 tabular-nums">{g}</div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 text-center bg-white/5 border border-white/10 rounded-xl p-2.5">
            <div>
              <div className="text-[10px] text-[#9CB7BA]">Ground Accel</div>
              <div className="font-mono font-semibold text-sm text-white tabular-nums">
                {adminTelemetry.groundAccelG.toFixed(3)} g
              </div>
            </div>
            <div className="border-x border-white/10">
              <div className="text-[10px] text-[#9CB7BA]">Roof Drift</div>
              <div className="font-mono font-semibold text-sm text-[#FF6F3B] tabular-nums">
                {adminTelemetry.roofDriftCm.toFixed(1)} cm
              </div>
            </div>
            <div>
              <div className="text-[10px] text-[#9CB7BA]">Drift Ratio</div>
              <div className="font-mono font-semibold text-sm text-white tabular-nums">
                {adminTelemetry.driftPercent.toFixed(2)}%
              </div>
            </div>
          </div>

          <div
            className={`rounded-lg px-3 py-2 border text-[11.5px] leading-snug ${
              adminTelemetry.severity === 'critical'
                ? 'bg-[#FF3D1A]/20 border-[#FF3D1A]/50 text-[#FFE2DA]'
                : adminTelemetry.severity === 'high'
                ? 'bg-[#FF8C1A]/18 border-[#FF8C1A]/40 text-[#FFF0D8]'
                : 'bg-white/6 border-white/12 text-[#D6E3E2]'
            }`}
          >
            <strong>{adminTelemetry.statusLabel}.</strong> Standard monolithic reinforced concrete (T₁ ≈ 0.55 s, ζ = 5%, code life-safety drift ≈ 1.5%).
          </div>
        </div>
      )}
    </div>
  );
};
