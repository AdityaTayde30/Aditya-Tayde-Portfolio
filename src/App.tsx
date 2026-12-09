import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { kingdomAudio } from './audio/soundscape';
import { ClassicPortfolioView } from './components/ClassicPortfolioView';
import { GameHud } from './components/GameHud';
import { LoadingScreen } from './components/LoadingScreen';
import { MobileControls } from './components/MobileControls';
import { PauseMenu, TouchControlsMode } from './components/PauseMenu';
import { PortfolioDrawer } from './components/PortfolioDrawer';
import { RoyalNoticeModal, WarriorCustomizerModal } from './components/WorldFeaturesModals';
import { WorldMapModal } from './components/WorldMapModal';
import { CollectibleScroll, FORT_LOCATIONS, FortLocation, SectionId } from './data/portfolio';
import type {
  GraphicsQuality,
  LightingMode,
  MobileControlInput,
  PlayerRadarState,
  WeatherMode,
} from './three/MarathaFortScene';
import {
  DEFAULT_WARRIOR_CUSTOMIZATION,
  WarriorCustomization,
} from './three/MarathaWarrior';

const LazyMarathaFortCanvas = lazy(() =>
  import('./three/MarathaFortScene').then((mod) => ({ default: mod.MarathaFortCanvas }))
);

const STORAGE_KEY = 'maratha_kingdom_save_v1';
const LIGHTING_CYCLE: LightingMode[] = ['sunrise', 'noon', 'sunset', 'night', 'auto'];
const WEATHER_CYCLE: WeatherMode[] = ['clear', 'rain', 'fog'];

interface SavedProgress {
  hasStarted?: boolean;
  visitedIds?: SectionId[];
  collectedScrollIds?: string[];
  playerPos?: [number, number, number];
  lightingMode?: LightingMode;
  weatherMode?: WeatherMode;
  graphicsQuality?: GraphicsQuality;
  touchMode?: TouchControlsMode;
  gateOpen?: boolean;
  warriorCustomization?: WarriorCustomization;
}

function loadSavedProgress(): SavedProgress | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as SavedProgress) : null;
  } catch {
    return null;
  }
}

function checkWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

function detectTouchCapability(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    'ontouchstart' in window ||
    navigator.maxTouchPoints > 0 ||
    window.matchMedia?.('(pointer: coarse)').matches === true
  );
}

type AppMode = 'loading' | 'game' | 'classic';

export function App() {
  const webglSupported = useMemo(() => checkWebGL(), []);
  const prefersReduced = useMemo(
    () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false,
    []
  );
  const initialSave = useMemo(() => loadSavedProgress(), []);
  const defaultTouchCapable = useMemo(() => detectTouchCapability(), []);

  const [mode, setMode] = useState<AppMode>('loading');
  const [loadProgress, setLoadProgress] = useState(18);
  const [hasSavedGame, setHasSavedGame] = useState(
    Boolean(initialSave?.hasStarted || (initialSave?.visitedIds && initialSave.visitedIds.length > 1))
  );
  const [lightingMode, setLightingMode] = useState<LightingMode>(initialSave?.lightingMode ?? 'sunrise');
  const [weatherMode, setWeatherMode] = useState<WeatherMode>(initialSave?.weatherMode ?? 'clear');
  const [graphicsQuality, setGraphicsQuality] = useState<GraphicsQuality>(
    initialSave?.graphicsQuality ?? (defaultTouchCapable ? 'medium' : 'high')
  );
  const [touchMode, setTouchMode] = useState<TouchControlsMode>(initialSave?.touchMode ?? 'auto');
  const [gateOpen, setGateOpen] = useState<boolean>(initialSave?.gateOpen ?? true);
  const [warriorCustomization, setWarriorCustomization] = useState<WarriorCustomization>(
    initialSave?.warriorCustomization ?? DEFAULT_WARRIOR_CUSTOMIZATION
  );

  const [viewportMobile, setViewportMobile] = useState(
    () => typeof window !== 'undefined' && (window.innerWidth < 1024 || defaultTouchCapable)
  );
  const [reducedMotion, setReducedMotion] = useState(prefersReduced);
  const [isMuted, setIsMuted] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const [worldMapOpen, setWorldMapOpen] = useState(false);
  const [customizerOpen, setCustomizerOpen] = useState(false);
  const [noticeBoardOpen, setNoticeBoardOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId | null>(null);
  const [nearestId, setNearestId] = useState<SectionId | null>(null);
  const [zoneName, setZoneName] = useState('Adityagad Courtyard');
  const [visitedIds, setVisitedIds] = useState<Set<SectionId>>(
    () => new Set(initialSave?.visitedIds?.length ? initialSave.visitedIds : ['home'])
  );
  const [collectedScrollIds, setCollectedScrollIds] = useState<Set<string>>(
    () => new Set(initialSave?.collectedScrollIds ?? [])
  );
  const [scrollToast, setScrollToast] = useState<CollectibleScroll | null>(null);
  const scrollToastTimerRef = useRef<number | null>(null);

  const [spawnPosition, setSpawnPosition] = useState<[number, number, number]>(
    initialSave?.playerPos ?? [0, 0, 16]
  );
  const [radarState, setRadarState] = useState<PlayerRadarState>({
    x: initialSave?.playerPos?.[0] ?? 0,
    z: initialSave?.playerPos?.[2] ?? 16,
    yaw: 0,
  });
  const [teleportTarget, setTeleportTarget] = useState<{
    pos: [number, number, number];
    key: number;
  } | null>(null);

  const mobileInputRef = useRef<MobileControlInput>({
    moveX: 0,
    moveY: 0,
    isRunning: false,
    jumpQueued: false,
    lookDeltaX: 0,
    lookDeltaY: 0,
  });

  useEffect(() => {
    const onResize = () => {
      setViewportMobile(window.innerWidth < 1024 || detectTouchCapability());
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    let mounted = true;
    const t1 = window.setTimeout(() => {
      if (mounted) setLoadProgress((p) => Math.max(p, 65));
    }, 180);
    import('./three/MarathaFortScene')
      .catch(() => undefined)
      .finally(() => {
        clearTimeout(t1);
        if (mounted) setLoadProgress(100);
      });
    return () => {
      mounted = false;
      clearTimeout(t1);
    };
  }, []);

  useEffect(() => {
    try {
      const payload: SavedProgress = {
        hasStarted: hasSavedGame,
        visitedIds: Array.from(visitedIds),
        collectedScrollIds: Array.from(collectedScrollIds),
        playerPos: [
          Number(radarState.x.toFixed(2)),
          0,
          Number(radarState.z.toFixed(2)),
        ],
        lightingMode,
        weatherMode,
        graphicsQuality,
        touchMode,
        gateOpen,
        warriorCustomization,
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
  }, [
    hasSavedGame,
    visitedIds,
    collectedScrollIds,
    radarState.x,
    radarState.z,
    lightingMode,
    weatherMode,
    graphicsQuality,
    touchMode,
    gateOpen,
    warriorCustomization,
  ]);

  const handleOpenSection = useCallback((id: SectionId) => {
    kingdomAudio.playInteractChime();
    setActiveSection(id);
    setWorldMapOpen(false);
    setCustomizerOpen(false);
    setNoticeBoardOpen(false);
    setIsPaused(false);
    setHasSavedGame(true);
    setVisitedIds((prev) => {
      if (prev.has(id)) return prev;
      const next = new Set(prev);
      next.add(id);
      return next;
    });
  }, []);

  const handleCollectScroll = useCallback((scroll: CollectibleScroll) => {
    setCollectedScrollIds((prev) => {
      if (prev.has(scroll.id)) return prev;
      kingdomAudio.playInteractChime();
      const next = new Set(prev);
      next.add(scroll.id);
      return next;
    });
    setScrollToast(scroll);
    if (scrollToastTimerRef.current) window.clearTimeout(scrollToastTimerRef.current);
    scrollToastTimerRef.current = window.setTimeout(() => setScrollToast(null), 5000);
  }, []);

  const handleTeleport = useCallback((loc: FortLocation) => {
    setWorldMapOpen(false);
    setIsPaused(false);
    setActiveSection(null);
    setTeleportTarget({
      pos: [loc.position[0], loc.position[1], loc.position[2] + 2.2],
      key: Date.now(),
    });
  }, []);

  const handleCycleLighting = useCallback(() => {
    setLightingMode((m) => LIGHTING_CYCLE[(LIGHTING_CYCLE.indexOf(m) + 1) % LIGHTING_CYCLE.length]);
  }, []);

  const handleCycleWeather = useCallback(() => {
    setWeatherMode((w) => WEATHER_CYCLE[(WEATHER_CYCLE.indexOf(w) + 1) % WEATHER_CYCLE.length]);
  }, []);

  const handleToggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      kingdomAudio.setMuted(next);
      return next;
    });
  }, []);

  const handleStartNewGame = useCallback(() => {
    setVisitedIds(new Set<SectionId>(['home']));
    setCollectedScrollIds(new Set<string>());
    setSpawnPosition([0, 0, 16]);
    setRadarState({ x: 0, z: 16, yaw: 0 });
    setTeleportTarget({ pos: [0, 0, 16], key: Date.now() });
    setHasSavedGame(true);
    setActiveSection(null);
    setIsPaused(false);
    setMode('game');
  }, []);

  const handleContinueGame = useCallback(() => {
    setHasSavedGame(true);
    setIsPaused(false);
    setMode('game');
  }, []);

  const handleResetProgress = useCallback(() => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    setVisitedIds(new Set(['home']));
    setCollectedScrollIds(new Set());
    setHasSavedGame(false);
    setWarriorCustomization(DEFAULT_WARRIOR_CUSTOMIZATION);
    setTeleportTarget({ pos: [0, 0, 16], key: Date.now() });
    setIsPaused(false);
  }, []);

  useEffect(() => {
    if (mode !== 'game') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Escape') {
        if (activeSection) {
          setActiveSection(null);
        } else if (customizerOpen) {
          setCustomizerOpen(false);
        } else if (noticeBoardOpen) {
          setNoticeBoardOpen(false);
        } else if (worldMapOpen) {
          setWorldMapOpen(false);
        } else {
          setIsPaused((v) => !v);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mode, activeSection, customizerOpen, noticeBoardOpen, worldMapOpen]);

  useEffect(() => {
    return () => {
      if (scrollToastTimerRef.current) window.clearTimeout(scrollToastTimerRef.current);
      kingdomAudio.dispose();
    };
  }, []);

  if (mode === 'loading') {
    return (
      <LoadingScreen
        progress={loadProgress}
        webglSupported={webglSupported}
        hasSavedGame={hasSavedGame}
        graphicsQuality={graphicsQuality}
        lightingMode={lightingMode}
        isMuted={isMuted}
        onStartGame={hasSavedGame ? handleContinueGame : handleStartNewGame}
        onStartNewGame={handleStartNewGame}
        onChangeGraphics={setGraphicsQuality}
        onCycleLighting={handleCycleLighting}
        onToggleMute={handleToggleMute}
        onOpenClassic={() => setMode('classic')}
      />
    );
  }

  if (mode === 'classic' || !webglSupported) {
    return (
      <ClassicPortfolioView
        webglSupported={webglSupported}
        initialSection={activeSection ?? 'home'}
        onEnter3DGame={() => {
          setActiveSection(null);
          setHasSavedGame(true);
          setMode('game');
        }}
      />
    );
  }

  const anyModalOpen =
    activeSection !== null || customizerOpen || noticeBoardOpen || worldMapOpen;
  const nearestLoc = nearestId ? FORT_LOCATIONS.find((l) => l.id === nearestId) : null;
  const showMobileControls =
    !anyModalOpen &&
    !isPaused &&
    (touchMode === 'on' || (touchMode === 'auto' && viewportMobile));

  return (
    <div className="game-surface relative h-screen w-screen overflow-hidden bg-obsidian select-none">
      <Suspense
        fallback={
          <div className="flex h-full w-full items-center justify-center bg-obsidian text-sm text-gold">
            Loading Adityagad Open-World 3D Kingdom...
          </div>
        }
      >
        <LazyMarathaFortCanvas
          lightingMode={lightingMode}
          weatherMode={weatherMode}
          graphicsQuality={graphicsQuality}
          gateOpen={gateOpen}
          warriorCustomization={warriorCustomization}
          collectedScrollIds={collectedScrollIds}
          isPaused={isPaused || worldMapOpen}
          isModalOpen={anyModalOpen}
          reducedMotion={reducedMotion}
          visitedIds={visitedIds}
          nearestId={nearestId}
          initialPosition={spawnPosition}
          teleportTarget={teleportTarget}
          mobileInputRef={mobileInputRef}
          onNearestChange={setNearestId}
          onZoneChange={setZoneName}
          onRadarUpdate={setRadarState}
          onCollectScroll={handleCollectScroll}
          onToggleGate={() => setGateOpen((o) => !o)}
          onOpenNoticeBoard={() => setNoticeBoardOpen(true)}
          onOpenSection={handleOpenSection}
        />
      </Suspense>

      <GameHud
        zoneName={zoneName}
        nearestId={nearestId}
        visitedIds={visitedIds}
        collectedScrollIds={collectedScrollIds}
        scrollToast={scrollToast}
        lightingMode={lightingMode}
        weatherMode={weatherMode}
        isMuted={isMuted}
        radarState={radarState}
        onCycleLighting={handleCycleLighting}
        onCycleWeather={handleCycleWeather}
        onToggleMute={handleToggleMute}
        onOpenWorldMap={() => setWorldMapOpen(true)}
        onOpenCustomizer={() => setCustomizerOpen(true)}
        onOpenNoticeBoard={() => setNoticeBoardOpen(true)}
        onPause={() => setIsPaused(true)}
        onOpenClassic={() => setMode('classic')}
        onInteract={handleOpenSection}
      />

      <MobileControls
        visible={showMobileControls}
        mobileInputRef={mobileInputRef}
        canInteract={Boolean(nearestLoc)}
        interactLabel={nearestLoc?.fortName}
        onInteract={() => {
          if (nearestId) handleOpenSection(nearestId);
        }}
      />

      {worldMapOpen && (
        <WorldMapModal
          visitedIds={visitedIds}
          onTeleport={handleTeleport}
          onOpenSection={handleOpenSection}
          onClose={() => setWorldMapOpen(false)}
        />
      )}

      {customizerOpen && (
        <WarriorCustomizerModal
          customization={warriorCustomization}
          onChange={setWarriorCustomization}
          onClose={() => setCustomizerOpen(false)}
        />
      )}

      {noticeBoardOpen && (
        <RoyalNoticeModal
          onSelectSection={handleOpenSection}
          onClose={() => setNoticeBoardOpen(false)}
        />
      )}

      {activeSection && (
        <PortfolioDrawer
          activeSection={activeSection}
          onSelectSection={handleOpenSection}
          onClose={() => setActiveSection(null)}
        />
      )}

      {isPaused && (
        <PauseMenu
          lightingMode={lightingMode}
          weatherMode={weatherMode}
          graphicsQuality={graphicsQuality}
          touchMode={touchMode}
          gateOpen={gateOpen}
          reducedMotion={reducedMotion}
          isMuted={isMuted}
          onResume={() => setIsPaused(false)}
          onOpenMap={() => {
            setIsPaused(false);
            setWorldMapOpen(true);
          }}
          onOpenCustomizer={() => {
            setIsPaused(false);
            setCustomizerOpen(true);
          }}
          onToggleGate={() => setGateOpen((o) => !o)}
          onCycleLighting={handleCycleLighting}
          onCycleWeather={handleCycleWeather}
          onChangeGraphics={setGraphicsQuality}
          onCycleTouchMode={() =>
            setTouchMode((m) => (m === 'auto' ? 'on' : m === 'on' ? 'off' : 'auto'))
          }
          onToggleMute={handleToggleMute}
          onToggleReducedMotion={() => setReducedMotion((v) => !v)}
          onSwitchClassic={() => {
            setIsPaused(false);
            setMode('classic');
          }}
          onResetProgress={handleResetProgress}
          onExitGame={() => {
            setIsPaused(false);
            setActiveSection(null);
            setWorldMapOpen(false);
            setCustomizerOpen(false);
            setNoticeBoardOpen(false);
            setMode('loading');
          }}
        />
      )}
    </div>
  );
}

export default App;
