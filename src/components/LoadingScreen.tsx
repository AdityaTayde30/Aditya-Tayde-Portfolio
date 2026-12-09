import { useState } from 'react';
import { motion } from 'framer-motion';
import { LayoutGrid, Play, RotateCcw, SlidersHorizontal, Sun, Volume2, VolumeX, X } from 'lucide-react';
import { GraphicsQuality, LightingMode } from '../three/MarathaFortScene';

export function LoadingScreen({
  progress,
  webglSupported,
  hasSavedGame,
  graphicsQuality,
  lightingMode,
  isMuted,
  onStartGame,
  onStartNewGame,
  onChangeGraphics,
  onCycleLighting,
  onToggleMute,
  onOpenClassic,
}: {
  progress: number;
  webglSupported: boolean;
  hasSavedGame: boolean;
  graphicsQuality: GraphicsQuality;
  lightingMode: LightingMode;
  isMuted: boolean;
  onStartGame: () => void;
  onStartNewGame: () => void;
  onChangeGraphics: (q: GraphicsQuality) => void;
  onCycleLighting: () => void;
  onToggleMute: () => void;
  onOpenClassic: () => void;
}) {
  const [optionsOpen, setOptionsOpen] = useState(false);
  const ready = progress >= 100;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-b from-obsidian via-basalt to-obsidian p-6">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(232,122,30,0.12),transparent_60%)] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="relative w-full max-w-md rounded-2xl border border-gold/30 bg-basalt/80 px-8 py-10 text-center shadow-2xl backdrop-blur-xl"
      >
        {/* Simple Name */}
        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-wider text-parchment">
          ADITYA TAYDE
        </h1>
        <p className="mt-1.5 font-display text-xs uppercase tracking-[0.28em] text-gold/85">
          Adityagad
        </p>

        {/* Minimal thin loading line while 3D assets prepare */}
        {!ready && (
          <div className="mt-6 h-1 w-full overflow-hidden rounded-full bg-obsidian">
            <div
              className="h-full bg-gradient-to-r from-saffron to-gold transition-all duration-200"
              style={{ width: `${Math.min(100, progress)}%` }}
            />
          </div>
        )}

        {/* Simple Start + Options Actions */}
        {!optionsOpen ? (
          <div className="mt-8 flex flex-col gap-3">
            {webglSupported ? (
              <button
                type="button"
                disabled={!ready}
                onClick={onStartGame}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-saffron px-6 py-3.5 text-sm font-bold tracking-wider uppercase text-obsidian shadow-lg transition hover:bg-gold disabled:opacity-50"
              >
                <Play className="h-4 w-4" />
                {ready ? 'Start' : 'Loading...'}
              </button>
            ) : (
              <button
                type="button"
                onClick={onOpenClassic}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-saffron px-6 py-3.5 text-sm font-bold tracking-wider uppercase text-obsidian shadow-lg transition hover:bg-gold"
              >
                <LayoutGrid className="h-4 w-4" />
                Open Portfolio
              </button>
            )}

            <button
              type="button"
              onClick={() => setOptionsOpen(true)}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-gold/35 bg-obsidian/75 px-6 py-3 text-sm font-semibold tracking-wider uppercase text-parchment transition hover:border-saffron hover:text-gold"
            >
              <SlidersHorizontal className="h-4 w-4 text-gold" />
              Options
            </button>
          </div>
        ) : (
          <div className="mt-7 space-y-2.5 text-left">
            <div className="flex items-center justify-between border-b border-gold/20 pb-2">
              <span className="text-xs font-bold uppercase tracking-widest text-gold">Options</span>
              <button
                type="button"
                onClick={() => setOptionsOpen(false)}
                className="rounded-md p-1 text-parchment/75 hover:text-saffron"
                aria-label="Close Options"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={onOpenClassic}
              className="flex w-full items-center justify-between rounded-xl border border-gold/30 bg-obsidian/80 px-4 py-2.5 text-xs font-semibold text-parchment transition hover:border-saffron hover:text-gold"
            >
              <span className="flex items-center gap-2">
                <LayoutGrid className="h-4 w-4 text-gold" />
                Normal Portfolio (Recruiter Mode)
              </span>
              <span className="text-saffron">Open</span>
            </button>

            {webglSupported && hasSavedGame && (
              <button
                type="button"
                disabled={!ready}
                onClick={onStartNewGame}
                className="flex w-full items-center justify-between rounded-xl border border-gold/25 bg-obsidian/80 px-4 py-2.5 text-xs font-semibold text-parchment transition hover:border-saffron"
              >
                <span className="flex items-center gap-2">
                  <RotateCcw className="h-4 w-4 text-saffron" />
                  Restart Fresh Journey
                </span>
                <span className="text-gold">New Game</span>
              </button>
            )}

            <div className="flex items-center justify-between rounded-xl border border-gold/25 bg-obsidian/80 px-4 py-2.5">
              <span className="text-xs font-semibold text-parchment">Graphics Quality</span>
              <div className="flex gap-1">
                {(['low', 'medium', 'high'] as GraphicsQuality[]).map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => onChangeGraphics(q)}
                    className={`rounded px-2 py-1 text-[10px] font-bold uppercase transition ${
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
              className="flex w-full items-center justify-between rounded-xl border border-gold/25 bg-obsidian/80 px-4 py-2.5 text-xs font-semibold text-parchment transition hover:border-saffron"
            >
              <span className="flex items-center gap-2">
                <Sun className="h-4 w-4 text-gold" />
                Time of Day
              </span>
              <span className="capitalize text-gold">{lightingMode}</span>
            </button>

            <button
              type="button"
              onClick={onToggleMute}
              className="flex w-full items-center justify-between rounded-xl border border-gold/25 bg-obsidian/80 px-4 py-2.5 text-xs font-semibold text-parchment transition hover:border-saffron"
            >
              <span className="flex items-center gap-2">
                {isMuted ? <VolumeX className="h-4 w-4 text-parchment/60" /> : <Volume2 className="h-4 w-4 text-saffron" />}
                Soundtrack
              </span>
              <span className="text-gold">{isMuted ? 'Muted' : 'On'}</span>
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
}
