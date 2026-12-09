import { useRef, useState } from 'react';
import { ArrowUp, Footprints, Hand } from 'lucide-react';
import { MobileControlInput } from '../three/MarathaFortScene';

export function MobileControls({
  visible,
  mobileInputRef,
  canInteract,
  interactLabel,
  onInteract,
}: {
  visible: boolean;
  mobileInputRef: React.MutableRefObject<MobileControlInput>;
  canInteract: boolean;
  interactLabel?: string;
  onInteract: () => void;
}) {
  const padRef = useRef<HTMLDivElement>(null);
  const activeTouchIdRef = useRef<number | null>(null);
  const [knob, setKnob] = useState({ x: 0, y: 0 });
  const [running, setRunning] = useState(false);

  if (!visible) return null;

  const updateStick = (clientX: number, clientY: number) => {
    const pad = padRef.current;
    if (!pad) return;
    const rect = pad.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const maxR = rect.width / 2 - 14;

    let dx = clientX - cx;
    let dy = clientY - cy;
    const dist = Math.hypot(dx, dy);
    if (dist > maxR) {
      dx = (dx / dist) * maxR;
      dy = (dy / dist) * maxR;
    }

    setKnob({ x: dx, y: dy });
    mobileInputRef.current.moveX = dx / maxR;
    mobileInputRef.current.moveY = -dy / maxR;
  };

  const resetStick = () => {
    activeTouchIdRef.current = null;
    setKnob({ x: 0, y: 0 });
    mobileInputRef.current.moveX = 0;
    mobileInputRef.current.moveY = 0;
  };

  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-3 sm:bottom-5 z-30 flex items-end justify-between px-3 sm:px-6 select-none"
      data-testid="mobile-controls"
    >
      {/* Bottom-Left Virtual Movement Joystick */}
      <div className="flex flex-col items-center gap-1.5">
        <div
          ref={padRef}
          role="slider"
          aria-label="Movement Joystick"
          aria-valuetext={`${Math.round(knob.x)},${Math.round(knob.y)}`}
          onTouchStart={(e) => {
            e.stopPropagation();
            const t = e.changedTouches[0];
            if (t) {
              activeTouchIdRef.current = t.identifier;
              updateStick(t.clientX, t.clientY);
            }
          }}
          onTouchMove={(e) => {
            e.stopPropagation();
            for (let i = 0; i < e.touches.length; i++) {
              const t = e.touches[i];
              if (activeTouchIdRef.current === null || t.identifier === activeTouchIdRef.current) {
                updateStick(t.clientX, t.clientY);
                break;
              }
            }
          }}
          onTouchEnd={(e) => {
            e.stopPropagation();
            for (let i = 0; i < e.changedTouches.length; i++) {
              if (e.changedTouches[i].identifier === activeTouchIdRef.current) {
                resetStick();
                break;
              }
            }
          }}
          onTouchCancel={resetStick}
          className="pointer-events-auto relative h-24 w-24 sm:h-28 sm:w-28 rounded-full border-2 border-gold/45 bg-obsidian/70 backdrop-blur-md touch-none shadow-xl"
        >
          <div className="pointer-events-none absolute inset-3 rounded-full border border-gold/15" />
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 h-10 w-10 sm:h-11 sm:w-11 -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold bg-saffron/90 shadow-lg"
            style={{ transform: `translate(calc(-50% + ${knob.x}px), calc(-50% + ${knob.y}px))` }}
          />
        </div>
        <span className="rounded bg-obsidian/75 px-2 py-0.5 text-[10px] font-medium text-gold/80 border border-gold/20">
          Swipe right side to look
        </span>
      </div>

      {/* Bottom-Right Ergonomic Action Buttons: Interact, Run, Jump */}
      <div className="pointer-events-auto flex flex-col items-end gap-2">
        {canInteract && (
          <button
            type="button"
            onClick={onInteract}
            className="inline-flex items-center gap-1.5 rounded-xl border border-gold bg-saffron px-3.5 py-2 text-xs font-bold text-obsidian shadow-xl active:scale-95"
          >
            <Hand className="h-4 w-4" />
            Interact: {interactLabel}
          </button>
        )}

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              const next = !running;
              setRunning(next);
              mobileInputRef.current.isRunning = next;
            }}
            className={`flex flex-col h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full border backdrop-blur-md transition active:scale-95 ${
              running
                ? 'border-gold bg-saffron text-obsidian shadow-lg'
                : 'border-gold/40 bg-obsidian/75 text-parchment'
            }`}
            aria-label="Toggle Run"
          >
            <Footprints className="h-4 w-4 sm:h-5 sm:w-5" />
            <span className="text-[9px] font-bold uppercase leading-none mt-0.5">
              {running ? 'Run' : 'Walk'}
            </span>
          </button>

          <button
            type="button"
            onTouchStart={(e) => {
              e.stopPropagation();
              mobileInputRef.current.jumpQueued = true;
            }}
            onClick={() => {
              mobileInputRef.current.jumpQueued = true;
            }}
            className="flex flex-col h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full border-2 border-gold/50 bg-obsidian/80 text-gold backdrop-blur-md active:bg-saffron active:text-obsidian shadow-lg"
            aria-label="Jump"
          >
            <ArrowUp className="h-5 w-5 sm:h-6 sm:w-6" />
            <span className="text-[9px] font-bold uppercase leading-none mt-0.5">Jump</span>
          </button>
        </div>
      </div>
    </div>
  );
}
