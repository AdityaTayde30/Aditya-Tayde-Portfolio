import {
  CloudRain,
  DoorOpen,
  Gamepad2,
  LayoutGrid,
  LogOut,
  Map as MapIcon,
  MonitorCog,
  Play,
  RotateCcw,
  Sparkles,
  Sun,
  UserCog,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { GraphicsQuality, LightingMode, WeatherMode } from '../three/MarathaFortScene';

export type TouchControlsMode = 'auto' | 'on' | 'off';

export function PauseMenu({
  lightingMode,
  weatherMode,
  graphicsQuality,
  touchMode,
  gateOpen,
  reducedMotion,
  isMuted,
  onResume,
  onOpenMap,
  onOpenCustomizer,
  onToggleGate,
  onCycleLighting,
  onCycleWeather,
  onChangeGraphics,
  onCycleTouchMode,
  onToggleMute,
  onToggleReducedMotion,
  onSwitchClassic,
  onResetProgress,
  onExitGame,
}: {
  lightingMode: LightingMode;
  weatherMode: WeatherMode;
  graphicsQuality: GraphicsQuality;
  touchMode: TouchControlsMode;
  gateOpen: boolean;
  reducedMotion: boolean;
  isMuted: boolean;
  onResume: () => void;
  onOpenMap: () => void;
  onOpenCustomizer: () => void;
  onToggleGate: () => void;
  onCycleLighting: () => void;
  onCycleWeather: () => void;
  onChangeGraphics: (q: GraphicsQuality) => void;
  onCycleTouchMode: () => void;
  onToggleMute: () => void;
  onToggleReducedMotion: () => void;
  onSwitchClassic: () => void;
  onResetProgress: () => void;
  onExitGame: () => void;
}) {
  return (
    <div className="fixed inset-0 z-40 overflow-y-auto flex items-center justify-center bg-black/75 p-4 backdrop-blur-md">
      <div className="w-full max-w-md rounded-2xl border border-gold/40 bg-basalt p-6 shadow-2xl space-y-4">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-saffron">
            Adityagad Command &amp; Settings
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold text-parchment">Exploration Paused</h2>
        </div>

        <div className="space-y-2">
          <button
            type="button"
            onClick={onResume}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-saffron px-4 py-3 text-sm font-bold text-obsidian transition hover:bg-gold"
          >
            <Play className="h-4 w-4" />
            Resume Fort Exploration
          </button>

          <button
            type="button"
            onClick={onOpenMap}
            className="flex w-full items-center justify-between rounded-xl border border-gold/25 bg-obsidian/80 px-4 py-2.5 text-sm font-semibold text-parchment transition hover:border-saffron"
          >
            <span className="flex items-center gap-2">
              <MapIcon className="h-4 w-4 text-saffron" />
              Open Kingdom World Map
            </span>
            <span className="text-xs text-gold">13 Locations</span>
          </button>

          <button
            type="button"
            onClick={onOpenCustomizer}
            className="flex w-full items-center justify-between rounded-xl border border-gold/25 bg-obsidian/80 px-4 py-2.5 text-sm font-semibold text-parchment transition hover:border-saffron"
          >
            <span className="flex items-center gap-2">
              <UserCog className="h-4 w-4 text-saffron" />
              Customize Warrior (Yoddha)
            </span>
            <span className="text-xs text-gold">Appearance</span>
          </button>

          <button
            type="button"
            onClick={onToggleGate}
            className="flex w-full items-center justify-between rounded-xl border border-gold/25 bg-obsidian/80 px-4 py-2.5 text-sm font-semibold text-parchment transition hover:border-saffron"
          >
            <span className="flex items-center gap-2">
              <DoorOpen className="h-4 w-4 text-gold" />
              Maha Dwar Gate
            </span>
            <span className="text-xs text-gold">{gateOpen ? 'Open' : 'Closed'}</span>
          </button>

          {/* Graphics Quality Selector */}
          <div className="flex items-center justify-between rounded-xl border border-gold/25 bg-obsidian/80 px-4 py-2.5">
            <span className="flex items-center gap-2 text-sm font-semibold text-parchment">
              <MonitorCog className="h-4 w-4 text-gold" />
              Graphics Quality
            </span>
            <div className="flex gap-1">
              {(['low', 'medium', 'high'] as GraphicsQuality[]).map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => onChangeGraphics(q)}
                  className={`rounded-md px-2.5 py-1 text-[11px] font-bold uppercase transition ${
                    graphicsQuality === q
                      ? 'bg-saffron text-obsidian'
                      : 'border border-gold/20 bg-basalt text-parchment/75 hover:border-saffron'
                  }`}
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={onCycleLighting}
            className="flex w-full items-center justify-between rounded-xl border border-gold/25 bg-obsidian/80 px-4 py-2.5 text-sm font-semibold text-parchment transition hover:border-saffron"
          >
            <span className="flex items-center gap-2">
              <Sun className="h-4 w-4 text-gold" />
              Lighting &amp; Day/Night
            </span>
            <span className="text-xs capitalize text-gold">{lightingMode}</span>
          </button>

          <button
            type="button"
            onClick={onCycleWeather}
            className="flex w-full items-center justify-between rounded-xl border border-gold/25 bg-obsidian/80 px-4 py-2.5 text-sm font-semibold text-parchment transition hover:border-saffron"
          >
            <span className="flex items-center gap-2">
              <CloudRain className="h-4 w-4 text-sky-300" />
              Kingdom Weather
            </span>
            <span className="text-xs capitalize text-gold">{weatherMode}</span>
          </button>

          <button
            type="button"
            onClick={onCycleTouchMode}
            className="flex w-full items-center justify-between rounded-xl border border-gold/25 bg-obsidian/80 px-4 py-2.5 text-sm font-semibold text-parchment transition hover:border-saffron"
          >
            <span className="flex items-center gap-2">
              <Gamepad2 className="h-4 w-4 text-saffron" />
              Mobile Touch Controls
            </span>
            <span className="text-xs uppercase text-gold">{touchMode}</span>
          </button>

          <button
            type="button"
            onClick={onToggleMute}
            className="flex w-full items-center justify-between rounded-xl border border-gold/25 bg-obsidian/80 px-4 py-2.5 text-sm font-semibold text-parchment transition hover:border-saffron"
          >
            <span className="flex items-center gap-2">
              {isMuted ? <VolumeX className="h-4 w-4 text-parchment/60" /> : <Volume2 className="h-4 w-4 text-saffron" />}
              Soundtrack &amp; Chimes
            </span>
            <span className="text-xs text-gold">{isMuted ? 'Muted' : 'On'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleReducedMotion}
            className="flex w-full items-center justify-between rounded-xl border border-gold/25 bg-obsidian/80 px-4 py-2.5 text-sm font-semibold text-parchment transition hover:border-saffron"
          >
            <span className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-gold" />
              Reduced Motion Mode
            </span>
            <span className="text-xs text-gold">{reducedMotion ? 'On' : 'Off'}</span>
          </button>

          <button
            type="button"
            onClick={onSwitchClassic}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-gold/35 bg-obsidian/80 px-4 py-2.5 text-sm font-semibold text-parchment transition hover:border-saffron hover:text-gold"
          >
            <LayoutGrid className="h-4 w-4 text-gold" />
            Recruiter Mode (Standard Portfolio)
          </button>

          <div className="flex gap-2 pt-1">
            <button
              type="button"
              onClick={onResetProgress}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-gold/25 bg-obsidian/70 px-3 py-2 text-xs font-semibold text-parchment/80 hover:border-saffron hover:text-gold"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Progress
            </button>
            <button
              type="button"
              onClick={onExitGame}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-red-500/35 bg-red-950/30 px-3 py-2 text-xs font-semibold text-red-200 transition hover:bg-red-950/60"
            >
              <LogOut className="h-3.5 w-3.5" />
              Title Gate
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
