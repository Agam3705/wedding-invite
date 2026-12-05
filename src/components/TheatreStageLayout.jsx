import React from 'react';
import { Volume2, VolumeX, Sparkles, Calendar, Flame, Ticket } from 'lucide-react';
import { WEDDING_INFO } from '../data/weddingData';

const ACT_TABS = [
  { id: 1, label: 'Story', icon: Sparkles },
  { id: 2, label: 'Events', icon: Calendar },
  { id: 3, label: 'Diyas', icon: Flame },
  { id: 4, label: 'Pass', icon: Ticket },
];

/**
 * Mobile-First Full-Screen Scrollable Stage (collapses mobile browser URL bar on scroll)
 * wrapped in Desktop Theatre Mode (16:9 letterboxed stage with side ambient parallax on >= 768px)
 */
export function TheatreStageLayout({
  tilt,
  isGateOpen,
  currentAct,
  onSelectAct,
  isMuted,
  onToggleMute,
  children,
}) {
  const sidePx = (tilt?.x || 0) * 14;
  const sidePy = (tilt?.y || 0) * 10;

  return (
    <div className="relative w-full min-h-[100dvh] md:h-[100dvh] md:overflow-hidden flex items-start md:items-center justify-center bg-[#140303]">
      {/* Desktop Theatre Mode (16:9 Side Ambient Parallax Flanks) */}
      <div
        className="hidden md:block absolute inset-0 pointer-events-none overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 45%, #4A0404 0%, #240303 55%, #0E0101 100%)',
          }}
        />

        <div
          className="absolute inset-y-0 left-0 w-[calc(50%-225px)] flex flex-col items-center justify-center px-8 transition-transform duration-300 ease-out"
          style={{ transform: `translate3d(${sidePx}px, ${sidePy}px, 0)` }}
        >
          <div className="max-w-xs text-center opacity-80">
            <p className="font-devanagari text-xl text-[#C59B27] tracking-widest mb-2">
              ॥ शुभ विवाह ॥
            </p>
            <h1 className="font-display italic text-4xl gold-foil-text leading-tight">
              {WEDDING_INFO.bride}
              <span className="block text-2xl not-italic my-1">weds</span>
              {WEDDING_INFO.groom}
            </h1>
            <p className="mt-3 text-[11px] uppercase tracking-[0.28em] text-[#FAF5EB]/60">
              {WEDDING_INFO.dateDisplay}
            </p>
            <div className="mt-6 flex justify-center">
              <AmbientBrassDiya />
            </div>
          </div>
        </div>

        <div
          className="absolute inset-y-0 right-0 w-[calc(50%-225px)] flex flex-col items-center justify-center px-8 transition-transform duration-300 ease-out"
          style={{ transform: `translate3d(${sidePx * -1}px, ${sidePy * -1}px, 0)` }}
        >
          <div className="max-w-xs text-center opacity-80">
            <div className="w-24 h-24 mx-auto rounded-full border border-[#C59B27]/45 flex flex-col items-center justify-center bg-[#4A0404]/40 shadow-2xl">
              <span className="font-display italic text-3xl text-[#F6E29C]">S &amp; R</span>
              <span className="text-[9px] tracking-[0.22em] text-[#C59B27] mt-1">
                {WEDDING_INFO.shortDate}
              </span>
            </div>
            <p className="mt-5 font-display italic text-lg text-[#FAF5EB]/70">
              “The Royal Darbar”
            </p>
            <p className="mt-1 text-[11px] text-[#FAF5EB]/45">
              Ranchi, Jharkhand • Tilt cursor for gold foil shimmer
            </p>
            <div className="mt-6 flex justify-center">
              <AmbientBrassDiya />
            </div>
          </div>
        </div>
      </div>

      {/* Central 9:16 Stage (document-scrollable on mobile to collapse URL bar, inner-scrollable on desktop) */}
      <main
        className={`relative w-full max-w-[430px] ${
          isGateOpen ? 'min-h-[100dvh]' : 'h-[100dvh] overflow-hidden'
        } md:h-[min(94dvh,840px)] md:min-h-0 md:rounded-[34px] md:border-[3px] md:border-[#C59B27]/55 bg-[#FAF5EB] shadow-[0_24px_80px_rgba(0,0,0,0.85)] md:overflow-hidden flex flex-col`}
      >
        {/* Subtle Paper-Grain SVG Noise Overlay (opacity: 0.04) */}
        <div className="paper-grain-overlay fixed md:absolute" aria-hidden="true" />

        {/* Top Theatre Control Bar */}
        {isGateOpen && (
          <header className="sticky md:relative top-0 z-30 shrink-0 pt-safe px-4 py-2 flex items-center justify-between border-b border-[#C59B27]/25 bg-[#FAF5EB]/95 backdrop-blur-sm">
            <div className="flex items-center gap-2">
              <span className="w-7 h-7 rounded-full bg-[#4A0404] border border-[#C59B27] flex items-center justify-center font-display italic font-bold text-xs text-[#F6E29C]">
                S&amp;R
              </span>
              <div className="leading-none">
                <span className="block text-[10px] uppercase tracking-[0.2em] font-bold text-[#8E1616]">
                  The Royal Darbar
                </span>
                <span className="block text-[10px] text-[#2A140B]/65 mt-0.5">
                  31 Jan 2027 • Ranchi
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={onToggleMute}
                aria-label={isMuted ? 'Unmute Sitar & Bansuri score' : 'Mute soundscape'}
                title={isMuted ? 'Unmute Soundscape' : 'Mute Soundscape'}
                className="p-2 rounded-full border border-[#C59B27]/45 bg-[#FAF5EB] text-[#4A0404] active:scale-90 transition-transform cursor-pointer"
              >
                {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
              </button>
            </div>
          </header>
        )}

        {/* Active Acts Content Area */}
        <div className="relative flex-1 min-h-0 md:overflow-hidden">{children}</div>

        {/* Bottom 4-Act Royal Navigation Dock */}
        {isGateOpen && (
          <nav
            aria-label="Wedding Acts Navigation"
            className="sticky md:relative bottom-0 z-30 shrink-0 pb-safe px-3 pt-1.5 pb-2 border-t border-[#C59B27]/30 bg-[#FAF5EB]/95 backdrop-blur-md grid grid-cols-4 gap-1"
          >
            {ACT_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = currentAct === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onSelectAct(tab.id)}
                  className={`flex flex-col items-center justify-center py-1.5 rounded-xl transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#4A0404] text-[#F6E29C] shadow-sm'
                      : 'text-[#4A0404]/70 hover:bg-[#4A0404]/5'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-[10px] font-semibold mt-0.5 tracking-wide">
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </nav>
        )}
      </main>
    </div>
  );
}

function AmbientBrassDiya() {
  return (
    <div className="relative flex flex-col items-center">
      <div className="w-3 h-5 rounded-full bg-gradient-to-t from-[#E87A1E] via-[#FFB703] to-[#FFFBE0] blur-[0.5px] animate-flame shadow-[0_0_24px_rgba(255,183,3,0.75)]" />
      <div className="w-12 h-3 rounded-b-full bg-gradient-to-r from-[#8A6414] via-[#F6E29C] to-[#8A6414] -mt-0.5" />
      <div className="w-6 h-1.5 rounded-full bg-[#6D4B09] mt-0.5 opacity-80" />
    </div>
  );
}
