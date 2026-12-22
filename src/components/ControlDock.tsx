import React from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Compass,
  FileText,
  Volume2,
  VolumeX,
  Maximize2,
  Minimize2,
  Eye,
  EyeOff,
} from 'lucide-react';
import { MAIN_SECTIONS, SLIDES } from '../data/slides';

interface ControlDockProps {
  currentIndex: number;
  overviewMode: boolean;
  notesOpen: boolean;
  audioEnabled: boolean;
  hideSlideCard: boolean;
  dockCollapsed: boolean;
  isFullscreen: boolean;
  onPrev: () => void;
  onNext: () => void;
  onJump: (idx: number) => void;
  onToggleOverview: () => void;
  onToggleNotes: () => void;
  onToggleAudio: () => void;
  onToggleHideSlide: () => void;
  onToggleDock: () => void;
  onToggleFullscreen: () => void;
}

/**
 * Two-tier hierarchical control dock:
 * - Main row displays the 7 official template sections (Title, Intro, Method, Results, Conclusion, Future, Thanks).
 * - Whenever the active section contains sub-slides, a sleek compact nested bar appears right above it
 *   showing exact sub-slide codes (e.g. 3.1, 3.2, 3.3) so Main vs Sub navigation is unmistakable.
 */
export const ControlDock: React.FC<ControlDockProps> = ({
  currentIndex,
  overviewMode,
  notesOpen,
  audioEnabled,
  hideSlideCard,
  dockCollapsed,
  isFullscreen,
  onPrev,
  onNext,
  onJump,
  onToggleOverview,
  onToggleNotes,
  onToggleAudio,
  onToggleHideSlide,
  onToggleDock,
  onToggleFullscreen,
}) => {
  const activeSlide = SLIDES[currentIndex];
  const activeSection = MAIN_SECTIONS.find((m) => m.id === activeSlide.mainSectionId);
  const hasSubSlides = Boolean(activeSection && activeSection.slideIndices.length > 1);

  return (
    <div
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center pointer-events-none"
      style={{ maxWidth: 'min(980px, 95vw)' }}
    >
      {/* Nested Sub-Slide Bar (only visible when inside a section that has sub-slides!) */}
      {!dockCollapsed && !overviewMode && hasSubSlides && activeSection && (
        <div className="pointer-events-auto mb-1.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[rgba(10,44,52,0.94)] border border-[#FF5A1F]/40 shadow-xl">
          <span className="text-[10px] font-mono text-[#FF7A47] uppercase tracking-[0.06em] pr-1.5 border-r border-white/12 whitespace-nowrap">
            {activeSection.label}
          </span>
          {activeSection.slideIndices.map((sIdx) => {
            const s = SLIDES[sIdx];
            const isActive = sIdx === currentIndex;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => onJump(sIdx)}
                title={`${s.hierarchyCode} ${s.shortLabel}`}
                className={`h-6 px-2 rounded-md text-[10.5px] font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 tabular-nums ${
                  isActive
                    ? 'bg-[#FF5A1F] text-white'
                    : 'text-[#CFE0E2] hover:text-white hover:bg-white/10'
                }`}
              >
                <span className="font-mono">{s.isMainSlide ? 'Overview' : s.hierarchyCode}</span>
                {!s.isMainSlide && <span className="hidden sm:inline ml-1 opacity-90">{s.shortLabel}</span>}
              </button>
            );
          })}
        </div>
      )}

      {/* Collapse / Expand toggle tab */}
      <button
        type="button"
        onClick={onToggleDock}
        title={dockCollapsed ? 'Show Controls' : 'Hide Controls'}
        className="pointer-events-auto inline-flex items-center gap-1.5 px-3 py-1 rounded-t-lg bg-[rgba(6,28,33,0.92)] border border-b-0 border-white/14 text-[11px] font-medium text-[#C8D9DB] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
      >
        {dockCollapsed ? (
          <>
            <ChevronUp className="w-3.5 h-3.5" />
            <span>Controls</span>
          </>
        ) : (
          <>
            <ChevronDown className="w-3.5 h-3.5" />
            <span>Hide</span>
          </>
        )}
      </button>

      {/* Main Dock Bar (7 Official Template Sections) */}
      <div
        className={`pointer-events-auto w-full rounded-xl bg-[rgba(6,28,33,0.92)] border border-white/14 shadow-2xl px-3 py-2 flex items-center gap-2 transition-transform duration-300 ease-out ${
          dockCollapsed
            ? 'translate-y-[120%] opacity-0 pointer-events-none h-0 py-0 overflow-hidden'
            : 'translate-y-0 opacity-100'
        }`}
      >
        {/* Prev / Next */}
        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={onPrev}
            disabled={currentIndex === 0 && !overviewMode}
            title="Previous slide (←)"
            className="w-8 h-8 rounded-lg inline-flex items-center justify-center bg-white/6 hover:bg-white/14 disabled:opacity-30 text-white transition-colors cursor-pointer disabled:cursor-default"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onNext}
            disabled={currentIndex === SLIDES.length - 1 && !overviewMode}
            title="Next slide (→ or Space)"
            className="w-8 h-8 rounded-lg inline-flex items-center justify-center bg-[#FF5A1F] hover:bg-[#E84D15] disabled:opacity-35 text-white transition-colors cursor-pointer disabled:cursor-default"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <span className="h-5 w-px bg-white/12 shrink-0" aria-hidden="true" />

        {/* 7 Official Main Section Tabs */}
        <div className="flex items-center gap-1 overflow-x-auto no-scrollbar px-0.5 min-w-0">
          {MAIN_SECTIONS.map((sec) => {
            const active = !overviewMode && sec.id === activeSlide.mainSectionId;
            const subCount = sec.slideIndices.length - 1;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => onJump(sec.mainSlideIndex)}
                title={`${sec.code} ${sec.label}${subCount > 0 ? ` (${subCount} sub-slides)` : ''}`}
                className={`h-7 px-2.5 rounded-md text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 tabular-nums inline-flex items-center gap-1 ${
                  active
                    ? 'bg-[#FF5A1F] text-white'
                    : 'text-[#B5CBCD] hover:text-white hover:bg-white/8'
                }`}
              >
                <span className="font-mono">{sec.code}</span>
                <span className="hidden md:inline">{sec.label}</span>
                {subCount > 0 && (
                  <span
                    className={`font-mono text-[9.5px] ${
                      active ? 'text-white/85' : 'text-[#FF7A47]'
                    }`}
                  >
                    +{subCount}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <span className="h-5 w-px bg-white/12 shrink-0" aria-hidden="true" />

        {/* Utility Mode Buttons */}
        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={onToggleOverview}
            title="3D World Overview (O)"
            className={`h-8 px-2.5 rounded-lg inline-flex items-center gap-1.5 text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              overviewMode
                ? 'bg-[#FF5A1F] text-white'
                : 'bg-white/6 text-[#D6E3E2] hover:bg-white/14 hover:text-white'
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            <span className="hidden md:inline">World</span>
          </button>

          <button
            type="button"
            onClick={onToggleHideSlide}
            title={hideSlideCard ? 'Show slide text (H)' : '3D Zen view (H)'}
            className={`w-8 h-8 rounded-lg inline-flex items-center justify-center transition-colors cursor-pointer ${
              hideSlideCard
                ? 'bg-[#FF5A1F] text-white'
                : 'bg-white/6 text-[#D6E3E2] hover:bg-white/14 hover:text-white'
            }`}
          >
            {hideSlideCard ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
          </button>

          <button
            type="button"
            onClick={onToggleNotes}
            title="Presenter Notes (N)"
            className={`w-8 h-8 rounded-lg inline-flex items-center justify-center transition-colors cursor-pointer ${
              notesOpen
                ? 'bg-[#FF5A1F] text-white'
                : 'bg-white/6 text-[#D6E3E2] hover:bg-white/14 hover:text-white'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={onToggleAudio}
            title={audioEnabled ? 'Mute earthquake & sound effects' : 'Enable earthquake & sound effects'}
            className={`w-8 h-8 rounded-lg inline-flex items-center justify-center transition-colors cursor-pointer ${
              audioEnabled
                ? 'bg-white/18 text-[#FF7A47]'
                : 'bg-white/6 text-[#D6E3E2] hover:bg-white/14 hover:text-white'
            }`}
          >
            {audioEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
          </button>

          <button
            type="button"
            onClick={onToggleFullscreen}
            title="Toggle fullscreen (F)"
            className="w-8 h-8 rounded-lg inline-flex items-center justify-center bg-white/6 text-[#D6E3E2] hover:bg-white/14 hover:text-white transition-colors cursor-pointer"
          >
            {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>
    </div>
  );
};
