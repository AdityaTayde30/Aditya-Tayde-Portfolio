import { useState } from 'react';
import {
  CloudRain,
  Compass,
  HelpCircle,
  LayoutGrid,
  Map as MapIcon,
  Moon,
  Pause,
  ScrollText,
  Sparkles,
  Sun,
  Sunset,
  UserCog,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  COLLECTIBLE_SCROLLS,
  CollectibleScroll,
  FORT_LOCATIONS,
  SectionId,
} from '../data/portfolio';
import { LightingMode, PlayerRadarState, WeatherMode } from '../three/MarathaFortScene';

export function GameHud({
  zoneName,
  nearestId,
  visitedIds,
  collectedScrollIds,
  scrollToast,
  lightingMode,
  weatherMode,
  isMuted,
  radarState,
  onCycleLighting,
  onCycleWeather,
  onToggleMute,
  onOpenWorldMap,
  onOpenCustomizer,
  onOpenNoticeBoard,
  onPause,
  onOpenClassic,
  onInteract,
}: {
  zoneName: string;
  nearestId: SectionId | null;
  visitedIds: Set<SectionId>;
  collectedScrollIds: Set<string>;
  scrollToast: CollectibleScroll | null;
  lightingMode: LightingMode;
  weatherMode: WeatherMode;
  isMuted: boolean;
  radarState: PlayerRadarState;
  onCycleLighting: () => void;
  onCycleWeather: () => void;
  onToggleMute: () => void;
  onOpenWorldMap: () => void;
  onOpenCustomizer: () => void;
  onOpenNoticeBoard: () => void;
  onPause: () => void;
  onOpenClassic: () => void;
  onInteract: (id: SectionId) => void;
}) {
  const [showHelp, setShowHelp] = useState(false);

  const nearestLoc = nearestId ? FORT_LOCATIONS.find((l) => l.id === nearestId) ?? null : null;
  const firstMissionDone = visitedIds.has('resume');
  const visitedCount = visitedIds.size;
  const totalCount = FORT_LOCATIONS.length;

  // Map full Adityagad + Shantivan + Peth Village world bounds onto SVG [0..100]
  const toMapX = (v: number) => Math.max(4, Math.min(96, ((v + 40) / 86) * 100));
  const toMapY = (v: number) => Math.max(4, Math.min(96, ((v + 36) / 106) * 100));
  const playerMapX = toMapX(radarState.x);
  const playerMapY = toMapY(radarState.z);
  const deg = (-radarState.yaw * 180) / Math.PI;

  return (
    <div className="pointer-events-none fixed inset-0 z-20 flex flex-col justify-between p-2.5 sm:p-5">
      {/* Top Bar */}
      <div className="flex flex-wrap items-start justify-between gap-2.5">
        {/* Left: Kingdom Identity, Mission Progress & Knowledge Scrolls */}
        <div className="pointer-events-auto flex flex-col gap-2 max-w-[240px] sm:max-w-xs">
          <div className="flex items-center gap-2.5 rounded-xl border border-gold/35 bg-obsidian/75 px-3 py-2 backdrop-blur-md shadow-lg">
            <div className="flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-lg bg-saffron/20 text-saffron border border-saffron/40">
              <Compass className="h-4 w-4 sm:h-5 sm:w-5" />
            </div>
            <div className="min-w-0">
              <div className="font-display text-[11px] sm:text-sm font-bold tracking-wider text-gold truncate">
                ADITYAGAD
              </div>
              <div className="text-[10px] sm:text-[11px] text-parchment/75 truncate">{zoneName}</div>
            </div>
          </div>

          <div className="rounded-xl border border-gold/25 bg-obsidian/75 px-3 py-2 backdrop-blur-md space-y-1.5">
            <div className="flex items-center justify-between text-[10px] sm:text-[11px]">
              <span className="font-semibold uppercase tracking-wider text-gold">Journey</span>
              <span className="font-bold text-saffron">
                {visitedCount}/{totalCount} Halls &bull; {collectedScrollIds.size}/{COLLECTIBLE_SCROLLS.length} Scrolls
              </span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-basalt">
              <div
                className="h-full bg-gradient-to-r from-saffron to-gold transition-all duration-300"
                style={{ width: `${(visitedCount / totalCount) * 100}%` }}
              />
            </div>
            <button
              type="button"
              onClick={() => onInteract(firstMissionDone ? 'projects' : 'resume')}
              className="hidden sm:block w-full text-left text-[11px] text-parchment/85 hover:text-gold transition"
            >
              {firstMissionDone
                ? '✓ Dastavej Mahal visited — Explore Ranniti Sabha & Village'
                : '★ First Mission: Visit Dastavej Mahal (Resume Keep)'}
            </button>
          </div>
        </div>

        {/* Center Top Toast when collecting a Knowledge Scroll */}
        {scrollToast && (
          <div className="pointer-events-auto mx-auto max-w-sm rounded-xl border border-gold bg-obsidian/92 px-4 py-2.5 shadow-2xl backdrop-blur-md text-center">
            <div className="flex items-center justify-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-saffron">
              <Sparkles className="h-3.5 w-3.5" />
              Knowledge Scroll Collected
            </div>
            <div className="font-display text-xs font-bold text-parchment mt-0.5">{scrollToast.title}</div>
            <div className="text-[11px] text-parchment/80 mt-0.5 line-clamp-2">{scrollToast.fact}</div>
          </div>
        )}

        {/* Right: Open-World Controls + Live Interactive Mini-Map */}
        <div className="pointer-events-auto flex flex-col items-end gap-2">
          <div className="flex flex-wrap items-center justify-end gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={onOpenWorldMap}
              className="inline-flex items-center gap-1.5 rounded-xl border border-gold/35 bg-obsidian/75 px-2.5 py-2 text-xs font-semibold text-parchment backdrop-blur-md transition hover:border-saffron hover:text-gold"
              title="Kingdom World Map & Fast Travel"
            >
              <MapIcon className="h-4 w-4 text-saffron" />
              <span className="hidden sm:inline">World Map</span>
            </button>

            <button
              type="button"
              onClick={onOpenNoticeBoard}
              className="inline-flex items-center gap-1.5 rounded-xl border border-gold/35 bg-obsidian/75 px-2.5 py-2 text-xs font-semibold text-parchment backdrop-blur-md transition hover:border-saffron hover:text-gold"
              title="Royal Notice Board (Rajpatra)"
            >
              <ScrollText className="h-4 w-4 text-gold" />
              <span className="hidden md:inline">Notice Board</span>
            </button>

            <button
              type="button"
              onClick={onOpenCustomizer}
              className="inline-flex items-center gap-1.5 rounded-xl border border-gold/35 bg-obsidian/75 px-2.5 py-2 text-xs font-semibold text-parchment backdrop-blur-md transition hover:border-saffron hover:text-gold"
              title="Customize Warrior Appearance"
              aria-label="Customize Warrior"
            >
              <UserCog className="h-4 w-4 text-saffron" />
              <span className="hidden lg:inline">Warrior</span>
            </button>

            <button
              type="button"
              onClick={onCycleLighting}
              className="inline-flex items-center gap-1.5 rounded-xl border border-gold/35 bg-obsidian/75 px-2.5 py-2 text-xs font-semibold text-parchment backdrop-blur-md transition hover:border-saffron hover:text-gold"
              title="Cycle Time of Day (Auto / Sunrise / Noon / Sunset / Night)"
              aria-label="Cycle Time of Day"
            >
              {lightingMode === 'night' ? (
                <Moon className="h-4 w-4 text-sky-300" />
              ) : lightingMode === 'sunset' ? (
                <Sunset className="h-4 w-4 text-saffron" />
              ) : (
                <Sun className="h-4 w-4 text-gold" />
              )}
              <span className="hidden md:inline capitalize">{lightingMode}</span>
            </button>

            <button
              type="button"
              onClick={onCycleWeather}
              className="inline-flex items-center gap-1.5 rounded-xl border border-gold/35 bg-obsidian/75 px-2.5 py-2 text-xs font-semibold text-parchment backdrop-blur-md transition hover:border-saffron hover:text-gold"
              title="Cycle Weather (Clear / Rain / Fog)"
              aria-label="Cycle Weather"
            >
              <CloudRain className="h-4 w-4 text-sky-300" />
              <span className="hidden lg:inline capitalize">{weatherMode}</span>
            </button>

            <button
              type="button"
              onClick={onToggleMute}
              className="inline-flex items-center justify-center rounded-xl border border-gold/35 bg-obsidian/75 p-2 text-parchment backdrop-blur-md transition hover:border-saffron hover:text-gold"
              title={isMuted ? 'Unmute Ambient Music' : 'Mute Ambient Music'}
              aria-label={isMuted ? 'Unmute Ambient Music' : 'Mute Ambient Music'}
            >
              {isMuted ? <VolumeX className="h-4 w-4 text-parchment/60" /> : <Volume2 className="h-4 w-4 text-saffron" />}
            </button>

            <button
              type="button"
              onClick={() => setShowHelp(true)}
              className="inline-flex items-center justify-center rounded-xl border border-gold/35 bg-obsidian/75 p-2 text-parchment backdrop-blur-md transition hover:border-saffron hover:text-gold"
              title="Controls & Help Guide"
              aria-label="Help and Controls"
            >
              <HelpCircle className="h-4 w-4 text-gold" />
            </button>

            <button
              type="button"
              onClick={onOpenClassic}
              className="inline-flex items-center gap-1.5 rounded-xl border border-gold/45 bg-obsidian/80 px-2.5 py-2 text-xs font-semibold text-gold backdrop-blur-md transition hover:border-saffron hover:bg-saffron hover:text-obsidian"
              title="Switch to Recruiter Mode (Conventional Portfolio)"
            >
              <LayoutGrid className="h-4 w-4" />
              <span className="hidden sm:inline">Recruiter Mode</span>
            </button>

            <button
              type="button"
              onClick={onPause}
              className="inline-flex items-center gap-1.5 rounded-xl border border-gold/35 bg-obsidian/75 px-2.5 py-2 text-xs font-semibold text-parchment backdrop-blur-md transition hover:border-saffron hover:text-gold"
              title="Settings & Pause Menu (ESC)"
            >
              <Pause className="h-4 w-4 text-gold" />
              <span className="hidden sm:inline">Settings</span>
            </button>
          </div>

          {/* Live Interactive Adityagad + Shantivan + Peth Village Mini-Map */}
          <button
            type="button"
            onClick={onOpenWorldMap}
            title="Live Kingdom Mini-Map — Click to Fast Travel"
            aria-label="Fort Mini-Map"
            className="hidden sm:flex flex-col items-center rounded-xl border border-gold/35 bg-obsidian/80 p-2 backdrop-blur-md shadow-xl transition hover:border-saffron"
          >
            <svg viewBox="0 0 100 100" className="h-24 w-24 md:h-28 md:w-28 rounded-lg bg-[#161914]">
              {/* Citadel walls */}
              <rect
                x={toMapX(-30.2)}
                y={toMapY(-30.2)}
                width={toMapX(30.2) - toMapX(-30.2)}
                height={toMapY(30.2) - toMapY(-30.2)}
                fill="none"
                stroke="#8f8377"
                strokeWidth="2.2"
                rx="2"
              />
              {/* Moat canal */}
              <line x1="6" y1={toMapY(38)} x2="94" y2={toMapY(38)} stroke="#1f4959" strokeWidth="3.8" />
              {/* Stone Bridge + Village Street */}
              <line x1={toMapX(0)} y1={toMapY(30)} x2={toMapX(0)} y2={toMapY(68)} stroke="#6e6358" strokeWidth="3" />

              {/* Building pins */}
              {FORT_LOCATIONS.map((loc) => {
                const mx = toMapX(loc.position[0]);
                const my = toMapY(loc.position[2]);
                const visited = visitedIds.has(loc.id);
                const isNear = nearestId === loc.id;
                return (
                  <circle
                    key={loc.id}
                    cx={mx}
                    cy={my}
                    r={isNear ? 3.5 : 2.3}
                    fill={isNear ? '#ff9d3b' : visited ? '#55c47a' : '#d4a84f'}
                    stroke="#0c0d10"
                    strokeWidth="0.8"
                  />
                );
              })}

              {/* Player directional indicator */}
              <g transform={`translate(${playerMapX}, ${playerMapY}) rotate(${deg})`}>
                <polygon points="0,-5 3.6,3.8 -3.6,3.8" fill="#ffffff" stroke="#e87a1e" strokeWidth="1" />
              </g>
            </svg>
            <span className="mt-1 text-[9px] font-semibold uppercase tracking-widest text-gold/85">
              Mini-Map (Tap)
            </span>
          </button>
        </div>
      </div>

      {/* Bottom Bar (Desktop Hint + Center Prompt) */}
      <div className="flex items-end justify-between gap-4">
        <div className="hidden lg:flex flex-col gap-1 rounded-xl border border-gold/25 bg-obsidian/75 px-3.5 py-2.5 text-[11px] text-parchment/80 backdrop-blur-md">
          <div>
            <kbd className="rounded bg-basalt px-1.5 py-0.5 text-gold border border-gold/25">WASD</kbd> /{' '}
            <kbd className="rounded bg-basalt px-1.5 py-0.5 text-gold border border-gold/25">Arrows</kbd> Move
            &bull; <kbd className="rounded bg-basalt px-1.5 py-0.5 text-gold border border-gold/25">Shift</kbd> Run
            &bull; <kbd className="rounded bg-basalt px-1.5 py-0.5 text-gold border border-gold/25">Space</kbd> Jump
          </div>
          <div>
            <kbd className="rounded bg-basalt px-1.5 py-0.5 text-gold border border-gold/25">Drag</kbd> Camera
            &bull; <kbd className="rounded bg-basalt px-1.5 py-0.5 text-gold border border-gold/25">E</kbd> Interact
            &bull; <kbd className="rounded bg-basalt px-1.5 py-0.5 text-gold border border-gold/25">ESC</kbd> Settings
          </div>
        </div>

        {nearestLoc && (
          <div className="pointer-events-auto mx-auto hidden md:block">
            <button
              type="button"
              onClick={() => onInteract(nearestLoc.id)}
              className="flex items-center gap-3 rounded-xl border border-gold bg-obsidian/90 px-5 py-3 shadow-2xl backdrop-blur-md transition hover:border-saffron"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-md bg-saffron text-xs font-extrabold text-obsidian">
                E
              </span>
              <div className="text-left">
                <div className="font-display text-xs font-bold uppercase tracking-wider text-gold">
                  Enter {nearestLoc.fortName}
                </div>
                <div className="text-xs text-parchment/80">{nearestLoc.portfolioTitle}</div>
              </div>
            </button>
          </div>
        )}

        <div className="hidden lg:block w-36" />
      </div>

      {/* Help & Control Instructions Modal */}
      {showHelp && (
        <div
          className="pointer-events-auto fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setShowHelp(false)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-gold/40 bg-basalt p-6 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-gold/20 pb-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-saffron">Explorer Codex</p>
                <h3 className="font-display text-xl font-bold text-parchment">Controls &amp; Exploration Help</h3>
              </div>
              <button
                type="button"
                onClick={() => setShowHelp(false)}
                className="rounded-lg border border-gold/30 p-1.5 text-parchment hover:border-saffron"
                aria-label="Close Help"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs text-parchment/85 leading-relaxed">
              <div className="rounded-xl border border-gold/20 bg-obsidian/70 p-3">
                <div className="font-semibold text-gold mb-1">Desktop Controls</div>
                Walk / Move: <strong>WASD</strong> or <strong>Arrow Keys</strong> &bull; Sprint: <strong>Shift</strong> &bull; Jump: <strong>Space</strong>
                <br />
                Rotate Camera: <strong>Click &amp; Drag</strong> &bull; Zoom: <strong>Scroll Wheel</strong> &bull; Open Hall: <strong>E</strong> &bull; Settings: <strong>ESC</strong>
              </div>
              <div className="rounded-xl border border-gold/20 bg-obsidian/70 p-3">
                <div className="font-semibold text-gold mb-1">Mobile &amp; Tablet Controls (Portrait &amp; Landscape)</div>
                Move: <strong>Bottom-Left Virtual Joystick</strong> &bull; Camera Rotation: <strong>Swipe Right Side of Screen</strong>
                <br />
                Buttons: <strong>Walk/Run</strong> toggle, <strong>Jump</strong>, and <strong>Interact</strong> near any building.
              </div>
              <div className="rounded-xl border border-gold/20 bg-obsidian/70 p-3">
                <div className="font-semibold text-gold mb-1">Secrets &amp; Open World Features</div>
                Explore beyond the working <strong>Maha Dwar</strong> gate across the stone moat bridge to discover <strong>Shantivan Garden</strong> and <strong>Peth Village</strong>, collect all <strong>6 Knowledge Scrolls</strong>, check the <strong>Royal Notice Board</strong>, and find the hidden <strong>Gupt Bhuyar</strong> archway along the east fortress wall!
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
