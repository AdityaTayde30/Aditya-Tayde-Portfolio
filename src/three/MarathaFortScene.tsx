import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Html, Sky, Sparkles, Stars } from '@react-three/drei';
import * as THREE from 'three';
import {
  COLLECTIBLE_SCROLLS,
  CollectibleScroll,
  FORT_LOCATIONS,
  FortLocation,
  SectionId,
} from '../data/portfolio';
import {
  createBasaltStoneTextures,
  createFlagstoneTextures,
  createSahyadriTerrainTextures,
  createTeakWoodTextures,
  createWovenClothTexture,
} from './textures';
import { createFortPhysics, FORT_DIMS } from './fortPhysics';
import {
  MarathaWarrior,
  MarathaWarriorHandle,
  WarriorCustomization,
} from './MarathaWarrior';
import {
  CollectibleKnowledgeScrolls,
  LivingWorldElements,
  MonsoonRain,
  WeatherMode,
} from './LivingWorld';

export type LightingMode = 'auto' | 'sunrise' | 'noon' | 'sunset' | 'night';
export type GraphicsQuality = 'low' | 'medium' | 'high';
export type { WeatherMode };

export interface PlayerRadarState {
  x: number;
  z: number;
  yaw: number;
}

export interface MobileControlInput {
  moveX: number;
  moveY: number;
  isRunning: boolean;
  jumpQueued: boolean;
  lookDeltaX: number;
  lookDeltaY: number;
}

interface SceneProps {
  lightingMode: LightingMode;
  weatherMode: WeatherMode;
  graphicsQuality: GraphicsQuality;
  gateOpen: boolean;
  warriorCustomization: WarriorCustomization;
  collectedScrollIds: Set<string>;
  isPaused: boolean;
  isModalOpen: boolean;
  reducedMotion: boolean;
  visitedIds: Set<SectionId>;
  nearestId: SectionId | null;
  initialPosition?: [number, number, number];
  teleportTarget: { pos: [number, number, number]; key: number } | null;
  mobileInputRef: React.MutableRefObject<MobileControlInput>;
  onNearestChange: (id: SectionId | null) => void;
  onZoneChange: (zone: string) => void;
  onRadarUpdate?: (radar: PlayerRadarState) => void;
  onCollectScroll: (scroll: CollectibleScroll) => void;
  onToggleGate: () => void;
  onOpenNoticeBoard: () => void;
  onOpenSection: (id: SectionId) => void;
}

/**
 * Animated swallow-tail Maratha Bhagwa Zenda banner with vertex-rippled cloth motion.
 */
function SaffronFlag({
  position,
  scale = 1,
  phase = 0,
  reducedMotion = false,
}: {
  position: [number, number, number];
  scale?: number;
  phase?: number;
  reducedMotion?: boolean;
}) {
  const geom = useMemo(() => {
    // Segmented rectangular cloth grid tapered toward a double swallow-tail pennant
    const segX = 12;
    const segY = 6;
    const width = 1.65;
    const height = 0.78;
    const g = new THREE.PlaneGeometry(width, height, segX, segY);
    const pos = g.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i) + width / 2; // 0..width anchored at pole
      const u = x / width; // 0 at pole .. 1 at tip
      let y = pos.getY(i);
      // Swallow-tail notch at far tip + slight taper
      const notch = u > 0.72 ? (1 - Math.abs(y / (height / 2))) * ((u - 0.72) / 0.28) * 0.45 : 0;
      const adjX = Math.max(0, x - notch);
      y *= 1 - u * 0.16;
      pos.setXYZ(i, adjX, y, 0);
    }
    g.computeVertexNormals();
    return g;
  }, []);

  const baseX = useMemo(() => {
    const pos = geom.attributes.position as THREE.BufferAttribute;
    const arr = new Float32Array(pos.count);
    for (let i = 0; i < pos.count; i++) arr[i] = pos.getX(i);
    return arr;
  }, [geom]);

  const clothMat = useMemo(() => {
    const tex = createWovenClothTexture('#e67619', true);
    return new THREE.MeshStandardMaterial({
      map: tex,
      roughness: 0.65,
      metalness: 0.04,
      side: THREE.DoubleSide,
    });
  }, []);

  useFrame(({ clock }) => {
    if (reducedMotion) return;
    const t = clock.getElapsedTime();
    const pos = geom.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i++) {
      const x = baseX[i];
      const u = x / 1.65;
      const wave =
        Math.sin(t * 4.4 - u * 5.2 + phase) * 0.14 * u +
        Math.cos(t * 2.7 - u * 2.5 + phase) * 0.04 * u;
      pos.setZ(i, wave);
    }
    pos.needsUpdate = true;
    geom.computeVertexNormals();
  });

  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 1.5, 0]} castShadow>
        <cylinderGeometry args={[0.045, 0.075, 3.0, 10]} />
        <meshStandardMaterial color="#3c2618" roughness={0.68} metalness={0.12} />
      </mesh>
      <mesh position={[0, 3.04, 0]}>
        <sphereGeometry args={[0.095, 12, 12]} />
        <meshStandardMaterial color="#dfb153" roughness={0.25} metalness={0.88} />
      </mesh>
      <mesh geometry={geom} material={clothMat} position={[0.02, 2.55, 0]} castShadow />
    </group>
  );
}

/**
 * Flickering stone-and-brass torch brazier (Mashal).
 */
function TorchBrazier({
  position,
  reducedMotion,
  withLight = false,
  baseIntensity = 10,
}: {
  position: [number, number, number];
  reducedMotion: boolean;
  withLight?: boolean;
  baseIntensity?: number;
}) {
  const flameRef = useRef<THREE.Mesh>(null!);
  const lightRef = useRef<THREE.PointLight>(null!);

  useFrame(({ clock }) => {
    if (reducedMotion) return;
    const t = clock.getElapsedTime();
    const flicker = 0.88 + Math.sin(t * 14 + position[0]) * 0.08 + Math.cos(t * 23 + position[2]) * 0.05;
    if (flameRef.current) {
      flameRef.current.scale.set(flicker, 0.92 + (flicker - 0.88) * 2.4, flicker);
    }
    if (lightRef.current) {
      lightRef.current.intensity = baseIntensity * flicker;
    }
  });

  return (
    <group position={position}>
      <mesh position={[0, 0.25, 0]} castShadow>
        <cylinderGeometry args={[0.24, 0.3, 0.5, 10]} />
        <meshStandardMaterial color="#3f3a36" roughness={0.88} />
      </mesh>
      <mesh position={[0, 0.62, 0]} castShadow>
        <cylinderGeometry args={[0.32, 0.16, 0.28, 10]} />
        <meshStandardMaterial color="#272421" roughness={0.45} metalness={0.75} />
      </mesh>
      <mesh ref={flameRef} position={[0, 0.88, 0]}>
        <coneGeometry args={[0.18, 0.48, 8]} />
        <meshBasicMaterial color="#ff9d2e" />
      </mesh>
      {withLight && (
        <pointLight
          ref={lightRef}
          position={[0, 1.15, 0]}
          color="#ff993b"
          intensity={baseIntensity}
          distance={18}
          decay={1.8}
        />
      )}
    </group>
  );
}

/**
 * Sculpted Sahyadri mountain range, Konkan-Kada flat-top basalt mesas, mist rings, and hillsides trees.
 */
function SahyadriMountains({
  reducedMotion,
  stoneMat,
  terrainMat,
  woodMat,
}: {
  reducedMotion: boolean;
  stoneMat: THREE.Material;
  terrainMat: THREE.Material;
  woodMat: THREE.Material;
}) {
  // Sculpted outer hillside terrain keeping the fort interior & south road completely flat for physics
  const plateauGeom = useMemo(() => {
    const geom = new THREE.PlaneGeometry(310, 310, 96, 96);
    geom.rotateX(-Math.PI / 2);
    const pos = geom.attributes.position as THREE.BufferAttribute;
    const colors = new Float32Array(pos.count * 3);

    const flatColor = new THREE.Color('#425632');
    const rockColor = new THREE.Color('#4e463e');
    const peakColor = new THREE.Color('#344829');
    const tmpC = new THREE.Color();

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);

      // Keep playable citadel courtyard, Gupt Bhuyar secret hall & Peth Village plateau flat
      const inCourtyard = Math.abs(x) <= 35 && z >= -35 && z <= 35;
      const inGuptBhuyar = x >= 31 && x <= 44 && z >= -24 && z <= -12;
      const inVillageAndShantivan = Math.abs(x) <= 34 && z >= 42 && z <= 74;
      const inApproach = Math.abs(x) <= 9.5 && z >= 32 && z <= 45;
      if (inCourtyard || inGuptBhuyar || inVillageAndShantivan || inApproach) {
        pos.setY(i, -0.025);
        tmpC.copy(flatColor);
      } else {
        // Distance outside playable fortress & outer village plateau
        const dx = Math.max(0, Math.abs(x) - 35);
        const dz = z < -35 ? -35 - z : z > 74 ? z - 74 : 0;
        const approachBlend =
          Math.abs(x) < 16 && z > 32 && z < 44 ? THREE.MathUtils.clamp((Math.abs(x) - 9.5) / 6.5, 0, 1) : 1;
        const radial = Math.hypot(dx, dz) * approachBlend;

        const ridge =
          Math.sin(x * 0.045) * Math.cos(z * 0.045) * 4.5 +
          Math.sin(x * 0.11 + z * 0.08) * 1.9 +
          Math.cos(x * 0.022 - z * 0.03) * 6.5;

        // Steep Raigad plateau drop then rising Sahyadri foothills
        const cliffDrop = radial < 18 ? -Math.min(7.5, radial * 0.48) : -7.5 + (radial - 18) * 0.22;
        const h = THREE.MathUtils.clamp(cliffDrop + ridge * Math.min(1, radial / 14), -11, 18);
        pos.setY(i, h);

        if (h < -2.2) tmpC.lerpColors(rockColor, peakColor, 0.28);
        else if (h > 4.5) tmpC.lerpColors(peakColor, rockColor, 0.35);
        else tmpC.copy(flatColor);
      }
      colors[i * 3] = tmpC.r;
      colors[i * 3 + 1] = tmpC.g;
      colors[i * 3 + 2] = tmpC.b;
    }

    geom.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geom.computeVertexNormals();
    return geom;
  }, []);

  // Multi-tiered Sahyadri Deccan trap flat-top mountains (mesas) around the horizon
  const mesas = useMemo(() => {
    const items: {
      x: number;
      z: number;
      baseR: number;
      midR: number;
      topR: number;
      h: number;
      rotY: number;
    }[] = [];
    const count = 20;
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2 + (i % 2) * 0.08;
      const dist = 94 + (i % 3) * 20 + Math.sin(i * 2.1) * 8;
      const h = 28 + Math.abs(Math.cos(i * 1.6)) * 28;
      const baseR = 26 + (i % 4) * 7;
      items.push({
        x: Math.cos(a) * dist,
        z: Math.sin(a) * dist,
        baseR,
        midR: baseR * 0.72,
        topR: baseR * 0.42,
        h,
        rotY: i * 0.65,
      });
    }
    return items;
  }, []);

  // Multi-canopy Western Ghats forest trees around the hill slopes
  const trees = useMemo(() => {
    const arr: { x: number; z: number; s: number; rot: number }[] = [];
    for (let i = 0; i < 62; i++) {
      const a = (i / 62) * Math.PI * 2 + 0.09;
      const d = 39 + (i % 6) * 5.2;
      const x = Math.cos(a) * d;
      const z = Math.sin(a) * d;
      if (z > 28 && Math.abs(x) < 12) continue;
      arr.push({ x, z, s: 0.8 + (i % 5) * 0.24, rot: i * 1.1 });
    }
    return arr;
  }, []);

  const mistRef = useRef<THREE.Group>(null!);
  useFrame(({ clock }) => {
    if (reducedMotion || !mistRef.current) return;
    mistRef.current.rotation.y = clock.getElapsedTime() * 0.006;
  });

  return (
    <group>
      {/* Vertex-displaced Sahyadri plateau & forested hills */}
      <mesh geometry={plateauGeom} receiveShadow material={terrainMat} />

      {/* Layered Sahyadri Basalt Mesa Cliffs */}
      {mesas.map((m, idx) => (
        <group key={idx} position={[m.x, -7, m.z]} rotation={[0, m.rotY, 0]}>
          {/* Lower forested talus skirt */}
          <mesh position={[0, m.h * 0.25, 0]} receiveShadow>
            <cylinderGeometry args={[m.midR, m.baseR, m.h * 0.5, 9]} />
            <meshStandardMaterial color="#2c3a23" roughness={0.94} />
          </mesh>
          {/* Upper exposed vertical Deccan basalt scarp */}
          <mesh position={[0, m.h * 0.7, 0]} material={stoneMat} receiveShadow>
            <cylinderGeometry args={[m.topR, m.midR * 0.96, m.h * 0.46, 8]} />
          </mesh>
          {/* Verdant plateau crown */}
          <mesh position={[0, m.h * 0.95, 0]}>
            <cylinderGeometry args={[m.topR * 0.9, m.topR, 1.8, 8]} />
            <meshStandardMaterial color="#374b2b" roughness={0.92} />
          </mesh>
        </group>
      ))}

      {/* Hillside Western Ghats Teak & Banyan-style trees */}
      {trees.map((t, idx) => (
        <group key={idx} position={[t.x, -1.6, t.z]} scale={t.s} rotation={[0, t.rot, 0]}>
          <mesh position={[0, 1.6, 0]} castShadow material={woodMat}>
            <cylinderGeometry args={[0.16, 0.34, 3.4, 7]} />
          </mesh>
          <mesh position={[0, 3.6, 0]} castShadow>
            <dodecahedronGeometry args={[1.55, 1]} />
            <meshStandardMaterial color="#2a4320" roughness={0.9} />
          </mesh>
          <mesh position={[0.7, 3.2, 0.5]} castShadow>
            <dodecahedronGeometry args={[1.05, 1]} />
            <meshStandardMaterial color="#345128" roughness={0.88} />
          </mesh>
          <mesh position={[-0.65, 4.0, -0.45]} castShadow>
            <dodecahedronGeometry args={[1.15, 1]} />
            <meshStandardMaterial color="#3d5e2f" roughness={0.88} />
          </mesh>
        </group>
      ))}

      {/* Subtle Drifting Sahyadri Valley Mist Clouds */}
      <group ref={mistRef}>
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
          const ang = (i / 8) * Math.PI * 2;
          const rad = 64 + (i % 2) * 14;
          return (
            <mesh key={i} position={[Math.cos(ang) * rad, 11 + (i % 3) * 4, Math.sin(ang) * rad]} scale={[2.2, 0.45, 1.4]}>
              <sphereGeometry args={[7, 10, 8]} />
              <meshBasicMaterial color="#f5dec6" transparent opacity={0.11} depthWrite={false} />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}

/**
 * Battlement Kangura Merlons rendered along stone walls for realistic historical Maratha fortress silhouette.
 */
function BattlementRow({
  length,
  position,
  rotationY = 0,
  stoneMat,
}: {
  length: number;
  position: [number, number, number];
  rotationY?: number;
  stoneMat: THREE.Material;
}) {
  const merlons = useMemo(() => {
    const count = Math.floor(length / 2.2);
    const arr: number[] = [];
    const start = -((count - 1) * 2.2) / 2;
    for (let i = 0; i < count; i++) arr.push(start + i * 2.2);
    return arr;
  }, [length]);

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {merlons.map((offset, idx) => (
        <mesh key={idx} position={[offset, 0.52, 0]} castShadow receiveShadow material={stoneMat}>
          <boxGeometry args={[1.15, 1.05, 0.72]} />
        </mesh>
      ))}
    </group>
  );
}

function InteractivePavilion({
  loc,
  isNearest,
  isVisited,
  hideLabel,
  stoneMat,
  trimStoneMat,
  woodMat,
  goldMat,
  onSelect,
  reducedMotion,
}: {
  loc: FortLocation;
  isNearest: boolean;
  isVisited: boolean;
  hideLabel: boolean;
  stoneMat: THREE.Material;
  trimStoneMat: THREE.Material;
  woodMat: THREE.Material;
  goldMat: THREE.Material;
  onSelect: (id: SectionId) => void;
  reducedMotion: boolean;
}) {
  const ringRef = useRef<THREE.Mesh>(null!);

  useFrame(({ clock }) => {
    if (!ringRef.current) return;
    if (reducedMotion) {
      ringRef.current.scale.setScalar(1);
      return;
    }
    const pulse = isNearest
      ? 1 + Math.sin(clock.getElapsedTime() * 5) * 0.08
      : 1 + Math.sin(clock.getElapsedTime() * 2) * 0.03;
    ringRef.current.scale.setScalar(pulse);
  });

  const isCustomLandmark = loc.id === 'home' || loc.id === 'resume';
  const bodyOffset = useMemo<[number, number, number]>(() => {
    if (loc.position[0] < -12) return [-3.5, 0, 0];
    if (loc.position[0] > 12) return [3.5, 0, 0];
    if (loc.position[2] > 18) return [loc.position[0] < 0 ? -3.0 : 3.0, 0, 2.5];
    return [0, 0, -3.5];
  }, [loc.position]);

  return (
    <group position={loc.position}>
      {/* Ground stone dais & glowing interaction ring */}
      <mesh
        ref={ringRef}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.04, 0]}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(loc.id);
        }}
      >
        <ringGeometry args={[1.3, 1.72, 36]} />
        <meshBasicMaterial
          color={isNearest ? '#ff9d3b' : isVisited ? '#55c47a' : loc.bannerColor}
          transparent
          opacity={isNearest ? 0.95 : 0.6}
        />
      </mesh>

      {/* Stepped Maratha Stone & Carved Teak Pavilion */}
      {!isCustomLandmark && (
        <group
          position={bodyOffset}
          onClick={(e) => {
            e.stopPropagation();
            onSelect(loc.id);
          }}
        >
          {/* Double basalt plinth */}
          <mesh position={[0, 0.16, 0]} castShadow receiveShadow material={trimStoneMat}>
            <boxGeometry args={[4.8, 0.32, 4.6]} />
          </mesh>
          <mesh position={[0, 0.42, 0]} castShadow receiveShadow material={stoneMat}>
            <boxGeometry args={[4.3, 0.28, 4.1]} />
          </mesh>
          {/* Dressed basalt sanctum walls */}
          <mesh position={[0, 2.1, 0]} castShadow receiveShadow material={stoneMat}>
            <boxGeometry args={[3.35, 3.1, 3.15]} />
          </mesh>
          {/* Carved octagonal teak columns with stone bases */}
          {[
            [-1.92, -1.72],
            [1.92, -1.72],
            [-1.92, 1.72],
            [1.92, 1.72],
          ].map(([cx, cz], i) => (
            <group key={i} position={[cx, 0.56, cz]}>
              <mesh position={[0, 0.2, 0]} castShadow material={trimStoneMat}>
                <boxGeometry args={[0.44, 0.4, 0.44]} />
              </mesh>
              <mesh position={[0, 1.65, 0]} castShadow material={woodMat}>
                <cylinderGeometry args={[0.16, 0.2, 2.7, 8]} />
              </mesh>
              <mesh position={[0, 3.05, 0]} castShadow material={woodMat}>
                <boxGeometry args={[0.42, 0.24, 0.42]} />
              </mesh>
            </group>
          ))}
          {/* Stone overhanging Chhajja eave */}
          <mesh position={[0, 3.72, 0]} castShadow material={trimStoneMat}>
            <boxGeometry args={[4.75, 0.22, 4.55]} />
          </mesh>
          {/* Sloped Shikhara / Maratha tile roof */}
          <mesh position={[0, 4.45, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
            <coneGeometry args={[3.45, 1.45, 4]} />
            <meshStandardMaterial color={loc.bannerColor} roughness={0.68} />
          </mesh>
          {/* Brass kalash finial */}
          <mesh position={[0, 5.28, 0]} material={goldMat} castShadow>
            <sphereGeometry args={[0.2, 12, 12]} />
          </mesh>
          {/* Warm oil lantern */}
          <mesh position={[0, 2.65, 1.64]}>
            <sphereGeometry args={[0.15, 10, 10]} />
            <meshBasicMaterial color="#ffbe5c" />
          </mesh>
          <SaffronFlag position={[0, 5.3, 0]} scale={0.72} phase={loc.missionOrder} reducedMotion={reducedMotion} />
        </group>
      )}

      {!hideLabel && (
        <Html position={[0, isCustomLandmark ? 3.5 : 3.25, 0]} center distanceFactor={20}>
          <button
            type="button"
            onClick={() => onSelect(loc.id)}
            className={`pointer-events-auto px-2.5 py-1 rounded-md border text-[11px] font-semibold tracking-wider uppercase whitespace-nowrap transition-all shadow-lg ${
              isNearest
                ? 'bg-saffron text-obsidian border-gold scale-110'
                : 'bg-obsidian/85 text-parchment border-gold/45 hover:border-saffron'
            }`}
          >
            {loc.fortName}
            {loc.id === 'resume' && !isVisited ? ' ★' : ''}
          </button>
        </Html>
      )}
    </group>
  );
}

function FortWorldInner({
  lightingMode,
  weatherMode,
  graphicsQuality,
  gateOpen,
  warriorCustomization,
  collectedScrollIds,
  isPaused,
  isModalOpen,
  reducedMotion,
  visitedIds,
  nearestId,
  initialPosition,
  teleportTarget,
  mobileInputRef,
  onNearestChange,
  onZoneChange,
  onRadarUpdate,
  onCollectScroll,
  onToggleGate,
  onOpenNoticeBoard,
  onOpenSection,
}: SceneProps) {
  const { camera, gl, scene } = useThree();
  const warriorRef = useRef<MarathaWarriorHandle>(null);
  const physics = useMemo(() => createFortPhysics(), []);
  const occludersRef = useRef<THREE.Object3D[]>([]);

  // High-resolution procedural PBR materials with paired diffuse + bump + roughness maps
  const materials = useMemo(() => {
    const stone = createBasaltStoneTextures(5, 2);
    const cobble = createFlagstoneTextures(18, 18);
    const wood = createTeakWoodTextures(2, 2);
    const terrain = createSahyadriTerrainTextures(32, 32);

    return {
      stone: new THREE.MeshStandardMaterial({
        map: stone.map,
        bumpMap: stone.bumpMap,
        bumpScale: 0.09,
        roughnessMap: stone.roughnessMap,
        roughness: 0.9,
        metalness: 0.04,
      }),
      darkStone: new THREE.MeshStandardMaterial({
        map: stone.map,
        bumpMap: stone.bumpMap,
        bumpScale: 0.1,
        roughnessMap: stone.roughnessMap,
        color: 0x736b64,
        roughness: 0.92,
        metalness: 0.05,
      }),
      trimStone: new THREE.MeshStandardMaterial({
        map: stone.map,
        bumpMap: stone.bumpMap,
        bumpScale: 0.05,
        color: 0x8f8377,
        roughness: 0.8,
        metalness: 0.08,
      }),
      cobble: new THREE.MeshStandardMaterial({
        map: cobble.map,
        bumpMap: cobble.bumpMap,
        bumpScale: 0.06,
        roughnessMap: cobble.roughnessMap,
        roughness: 0.88,
        metalness: 0.03,
      }),
      terrain: new THREE.MeshStandardMaterial({
        map: terrain.map,
        bumpMap: terrain.bumpMap,
        bumpScale: 0.08,
        roughnessMap: terrain.roughnessMap,
        vertexColors: true,
        roughness: 0.95,
        metalness: 0.02,
      }),
      wood: new THREE.MeshStandardMaterial({
        map: wood.map,
        bumpMap: wood.bumpMap,
        bumpScale: 0.05,
        roughnessMap: wood.roughnessMap,
        roughness: 0.72,
        metalness: 0.1,
      }),
      gold: new THREE.MeshStandardMaterial({ color: 0xdfb153, roughness: 0.25, metalness: 0.9 }),
      roof: new THREE.MeshStandardMaterial({ color: 0x622f20, roughness: 0.68, metalness: 0.06 }),
    };
  }, []);

  // Movement & Camera state in refs for zero-GC 60FPS loop
  const keysRef = useRef<Set<string>>(new Set());
  const velocityRef = useRef(new THREE.Vector3());
  const camYawRef = useRef(0);
  const camPitchRef = useRef(0.32);
  const camDistRef = useRef(7.8);
  const targetDistRef = useRef(7.8);
  const smoothTargetRef = useRef(new THREE.Vector3(0, 1.5, 16));
  const isGroundedRef = useRef(true);
  const coyoteRef = useRef(0);
  const jumpBufRef = useRef(0);
  const lastZoneRef = useRef('');
  const lastNearestRef = useRef<SectionId | null>(null);
  const lastTeleportKeyRef = useRef<number>(-1);
  const isDraggingRef = useRef(false);

  const raycaster = useMemo(() => new THREE.Raycaster(), []);
  const tmpForward = useMemo(() => new THREE.Vector3(), []);
  const tmpRight = useMemo(() => new THREE.Vector3(), []);
  const tmpDir = useMemo(() => new THREE.Vector3(), []);
  const tmpDesiredCam = useMemo(() => new THREE.Vector3(), []);
  const tmpRayDir = useMemo(() => new THREE.Vector3(), []);
  const targetFocusVec = useMemo(() => new THREE.Vector3(), []);

  const lastRadarSentRef = useRef({ time: 0, x: 999, z: 999, yaw: 999 });

  useEffect(() => {
    if (warriorRef.current) {
      const [ix, iy, iz] = initialPosition ?? [0, 0, 16];
      warriorRef.current.group.position.set(ix, iy, iz);
      smoothTargetRef.current.set(ix, iy + 1.55, iz);
    }
    // Only apply initial spawn when FortWorldInner mounts
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (teleportTarget && teleportTarget.key !== lastTeleportKeyRef.current && warriorRef.current) {
      lastTeleportKeyRef.current = teleportTarget.key;
      warriorRef.current.group.position.set(
        teleportTarget.pos[0],
        teleportTarget.pos[1],
        teleportTarget.pos[2]
      );
      velocityRef.current.set(0, 0, 0);
      isGroundedRef.current = true;
    }
  }, [teleportTarget]);

  useEffect(() => {
    const dom = gl.domElement;

    const onKeyDown = (e: KeyboardEvent) => {
      if (isPaused || isModalOpen) return;
      keysRef.current.add(e.code);
      if (e.code === 'Space') jumpBufRef.current = 0.14;
      if (e.code === 'KeyE' && lastNearestRef.current) {
        onOpenSection(lastNearestRef.current);
      }
    };
    const onKeyUp = (e: KeyboardEvent) => keysRef.current.delete(e.code);
    const onBlur = () => keysRef.current.clear();

    const onMouseDown = (e: MouseEvent) => {
      if (isPaused || isModalOpen) return;
      if (e.button === 0 || e.button === 2) isDraggingRef.current = true;
    };
    const onMouseUp = () => {
      isDraggingRef.current = false;
    };
    const onMouseMove = (e: MouseEvent) => {
      if (isPaused || isModalOpen) return;
      if (document.pointerLockElement === dom || isDraggingRef.current) {
        camYawRef.current -= e.movementX * 0.0025;
        camPitchRef.current = THREE.MathUtils.clamp(
          camPitchRef.current + e.movementY * 0.0025,
          -0.16,
          1.12
        );
      }
    };
    const onWheel = (e: WheelEvent) => {
      if (isPaused || isModalOpen) return;
      e.preventDefault();
      targetDistRef.current = THREE.MathUtils.clamp(targetDistRef.current + e.deltaY * 0.005, 4.2, 16.5);
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', onBlur);
    dom.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    window.addEventListener('mousemove', onMouseMove);
    dom.addEventListener('wheel', onWheel, { passive: false });

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', onBlur);
      dom.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('mousemove', onMouseMove);
      dom.removeEventListener('wheel', onWheel);
    };
  }, [gl.domElement, isPaused, isModalOpen, onOpenSection]);

  // Dynamic atmospheric fog tuned to time of day & weather (Clear / Rain / Fog)
  useEffect(() => {
    const fogColor =
      lightingMode === 'night'
        ? '#121826'
        : lightingMode === 'sunset'
          ? '#4a2b38'
          : lightingMode === 'noon'
            ? '#9bb8d3'
            : weatherMode === 'rain'
              ? '#5b6d7c'
              : '#dca073';
    const density =
      weatherMode === 'fog' ? 0.024 : weatherMode === 'rain' ? 0.013 : lightingMode === 'night' ? 0.0085 : 0.0058;
    scene.fog = new THREE.FogExp2(fogColor, density);
    scene.background = new THREE.Color(fogColor);
  }, [lightingMode, weatherMode, scene]);

  const leftGateRef = useRef<THREE.Mesh>(null!);
  const rightGateRef = useRef<THREE.Mesh>(null!);
  const autoSunLightRef = useRef<THREE.DirectionalLight>(null!);

  useFrame(({ clock }, rawDt) => {
    const dt = Math.min(rawDt, 0.05);
    const warrior = warriorRef.current;
    if (!warrior) return;

    // Smoothly swing Maha Dwar wooden/iron gates open or shut
    const targetOpenAngle = gateOpen ? 1.48 : 0;
    if (leftGateRef.current) {
      leftGateRef.current.rotation.y = THREE.MathUtils.lerp(leftGateRef.current.rotation.y, targetOpenAngle, dt * 4);
    }
    if (rightGateRef.current) {
      rightGateRef.current.rotation.y = THREE.MathUtils.lerp(rightGateRef.current.rotation.y, -targetOpenAngle, dt * 4);
    }

    // Dynamic auto day-night solar arc
    if (lightingMode === 'auto' && autoSunLightRef.current) {
      const cycle = clock.getElapsedTime() * 0.045;
      const sx = Math.cos(cycle) * 95;
      const sy = Math.sin(cycle) * 65;
      autoSunLightRef.current.position.set(sx, Math.max(4, sy), 55);
      autoSunLightRef.current.intensity = sy > 0 ? THREE.MathUtils.clamp(sy / 20, 0.7, 2.7) : 0.35;
    }

    const pos = warrior.group.position;
    const mob = mobileInputRef.current;
    if (mob.lookDeltaX !== 0 || mob.lookDeltaY !== 0) {
      camYawRef.current -= mob.lookDeltaX * 0.0045;
      camPitchRef.current = THREE.MathUtils.clamp(camPitchRef.current + mob.lookDeltaY * 0.0045, -0.16, 1.12);
      mob.lookDeltaX = 0;
      mob.lookDeltaY = 0;
    }

    if (!isPaused && !isModalOpen) {
      let fwd = 0;
      let right = 0;
      const keys = keysRef.current;
      if (keys.has('KeyW') || keys.has('ArrowUp')) fwd += 1;
      if (keys.has('KeyS') || keys.has('ArrowDown')) fwd -= 1;
      if (keys.has('KeyD') || keys.has('ArrowRight')) right += 1;
      if (keys.has('KeyA') || keys.has('ArrowLeft')) right -= 1;

      if (Math.abs(mob.moveX) > 0.05 || Math.abs(mob.moveY) > 0.05) {
        right += mob.moveX;
        fwd += mob.moveY;
      }

      if (mob.jumpQueued) {
        jumpBufRef.current = 0.14;
        mob.jumpQueued = false;
      }

      const yaw = camYawRef.current;
      tmpForward.set(-Math.sin(yaw), 0, -Math.cos(yaw)).normalize();
      tmpRight.set(Math.cos(yaw), 0, -Math.sin(yaw)).normalize();

      tmpDir.set(0, 0, 0);
      if (fwd !== 0 || right !== 0) {
        tmpDir.addScaledVector(tmpForward, fwd).addScaledVector(tmpRight, right);
        if (tmpDir.lengthSq() > 1) tmpDir.normalize();
      }

      const walkSpeed = 6.2;
      const runSpeed = 10.6;
      const isSprinting =
        (keys.has('ShiftLeft') || keys.has('ShiftRight') || mob.isRunning) && tmpDir.lengthSq() > 0.01;
      const targetSpeed = isSprinting ? runSpeed : walkSpeed;

      const vel = velocityRef.current;
      if (tmpDir.lengthSq() > 0.001) {
        const tvx = tmpDir.x * targetSpeed;
        const tvz = tmpDir.z * targetSpeed;
        const dx = tvx - vel.x;
        const dz = tvz - vel.z;
        const len = Math.hypot(dx, dz);
        if (len > 0.001) {
          const step = Math.min(len, 28 * dt);
          vel.x += (dx / len) * step;
          vel.z += (dz / len) * step;
        }
      } else {
        const spd = Math.hypot(vel.x, vel.z);
        if (spd > 0.001) {
          const drop = Math.min(spd, 22 * dt);
          const f = (spd - drop) / spd;
          vel.x *= f;
          vel.z *= f;
        } else {
          vel.x = 0;
          vel.z = 0;
        }
      }

      if (isGroundedRef.current) coyoteRef.current = 0.12;
      else coyoteRef.current = Math.max(0, coyoteRef.current - dt);
      jumpBufRef.current = Math.max(0, jumpBufRef.current - dt);

      if (jumpBufRef.current > 0 && coyoteRef.current > 0) {
        vel.y = 9.4;
        isGroundedRef.current = false;
        coyoteRef.current = 0;
        jumpBufRef.current = 0;
      }

      vel.y -= 24 * dt;
      pos.x += vel.x * dt;
      pos.z += vel.z * dt;
      physics.resolveHorizontal(pos, 0.44, 1.75, gateOpen);

      const prevGrounded = isGroundedRef.current;
      pos.y += vel.y * dt;
      const groundY = physics.getGroundHeight(pos.x, pos.z, pos.y);
      if (pos.y <= groundY) {
        pos.y = groundY;
        vel.y = 0;
        isGroundedRef.current = true;
      } else if (prevGrounded && vel.y <= 0 && pos.y - groundY <= 0.35) {
        pos.y = groundY;
        vel.y = 0;
        isGroundedRef.current = true;
      } else {
        isGroundedRef.current = false;
      }

      warrior.setAnimState({
        speed: Math.hypot(vel.x, vel.z),
        maxWalkSpeed: walkSpeed,
        isSprinting,
        isGrounded: isGroundedRef.current,
        moveDir: tmpDir.lengthSq() > 0.001 ? tmpDir : null,
      });

      let bestId: SectionId | null = null;
      let bestDist = Infinity;
      for (const loc of FORT_LOCATIONS) {
        const d = Math.hypot(pos.x - loc.position[0], pos.z - loc.position[2]);
        if (d <= loc.interactRadius && d < bestDist) {
          bestDist = d;
          bestId = loc.id;
        }
      }
      if (bestId !== lastNearestRef.current) {
        lastNearestRef.current = bestId;
        onNearestChange(bestId);
      }

      const zone =
        pos.y >= FORT_DIMS.WALL_H - 0.5
          ? 'Adityagad Ramparts'
          : pos.x > 31 && pos.z < -12
            ? 'Gupt Bhuyar (Secret Chamber)'
            : pos.z < -10 && Math.abs(pos.x) < 11
              ? 'Dastavej Mahal Keep'
              : pos.z > 44 && pos.x < -11
                ? 'Shantivan Garden'
                : pos.z > 42
                  ? 'Peth Village'
                  : pos.z > 32
                    ? 'Moat Bridge (Setu)'
                    : Math.abs(pos.x) < FORT_DIMS.HALF && Math.abs(pos.z) < FORT_DIMS.HALF
                      ? 'Adityagad Courtyard'
                      : 'Sahyadri Approach';
      if (zone !== lastZoneRef.current) {
        lastZoneRef.current = zone;
        onZoneChange(zone);
      }

      // Auto-collect nearby Knowledge Scrolls
      for (const s of COLLECTIBLE_SCROLLS) {
        if (!collectedScrollIds.has(s.id)) {
          const sd = Math.hypot(pos.x - s.position[0], pos.z - s.position[2]);
          if (sd < 2.2) {
            onCollectScroll(s);
            break;
          }
        }
      }
    } else {
      warrior.setAnimState({
        speed: 0,
        maxWalkSpeed: 6.2,
        isSprinting: false,
        isGrounded: true,
        moveDir: null,
      });
    }

    targetFocusVec.set(pos.x, pos.y + 1.55, pos.z);
    smoothTargetRef.current.lerp(targetFocusVec, 1 - Math.exp(-14 * dt));

    const yaw = camYawRef.current;
    const pitch = camPitchRef.current;
    const horiz = Math.cos(pitch);
    tmpDesiredCam.set(
      smoothTargetRef.current.x + targetDistRef.current * horiz * Math.sin(yaw),
      smoothTargetRef.current.y + targetDistRef.current * Math.sin(pitch),
      smoothTargetRef.current.z + targetDistRef.current * horiz * Math.cos(yaw)
    );

    let resolvedDist = targetDistRef.current;
    if (occludersRef.current.length > 0) {
      tmpRayDir.subVectors(tmpDesiredCam, smoothTargetRef.current);
      const fullLen = tmpRayDir.length();
      if (fullLen > 0.001) {
        tmpRayDir.divideScalar(fullLen);
        raycaster.set(smoothTargetRef.current, tmpRayDir);
        raycaster.far = fullLen;
        const hits = raycaster.intersectObjects(occludersRef.current, false);
        if (hits.length > 0) resolvedDist = Math.max(1.8, hits[0].distance - 0.4);
      }
    }

    camDistRef.current = THREE.MathUtils.lerp(camDistRef.current, resolvedDist, 1 - Math.exp(-15 * dt));
    camera.position.set(
      smoothTargetRef.current.x + camDistRef.current * horiz * Math.sin(yaw),
      Math.max(0.55, smoothTargetRef.current.y + camDistRef.current * Math.sin(pitch)),
      smoothTargetRef.current.z + camDistRef.current * horiz * Math.cos(yaw)
    );
    camera.lookAt(smoothTargetRef.current);

    if (onRadarUpdate) {
      const now = performance.now();
      const prev = lastRadarSentRef.current;
      const moved = Math.hypot(pos.x - prev.x, pos.z - prev.z) > 0.18 || Math.abs(yaw - prev.yaw) > 0.06;
      if (now - prev.time > 90 && (moved || prev.time === 0)) {
        lastRadarSentRef.current = { time: now, x: pos.x, z: pos.z, yaw };
        onRadarUpdate({ x: pos.x, z: pos.z, yaw });
      }
    }
  });

  const isNight = lightingMode === 'night';
  const isSunrise = lightingMode === 'sunrise' || lightingMode === 'auto';
  const sunPos: [number, number, number] =
    lightingMode === 'noon'
      ? [25, 88, 30]
      : lightingMode === 'sunset'
        ? [-95, 11, -72]
        : lightingMode === 'night'
          ? [-60, -18, -40]
          : [95, 22, 65];
  const { HALF, WALL_H, WALL_T, WALL_CENTER, GATE_HALF_W, GATE_CLEAR_H } = FORT_DIMS;
  const wingW = WALL_CENTER - WALL_T / 2 - GATE_HALF_W;
  const wingX = GATE_HALF_W + wingW / 2;

  const registerOccluder = (el: THREE.Mesh | null) => {
    if (el && !occludersRef.current.includes(el)) occludersRef.current.push(el);
  };

  return (
    <>
      {/* Realistic Rayleigh/Mie Physical Sky Dome + Night Starfield */}
      {!isNight ? (
        <Sky
          distance={450000}
          sunPosition={sunPos}
          turbidity={weatherMode === 'rain' ? 12 : lightingMode === 'noon' ? 4 : isSunrise ? 7.5 : 10.5}
          rayleigh={lightingMode === 'noon' ? 1.2 : isSunrise ? 2.4 : 3.6}
          mieCoefficient={0.006}
          mieDirectionalG={0.84}
        />
      ) : (
        <Stars radius={160} depth={50} count={2400} factor={4} saturation={0.2} fade speed={0.4} />
      )}

      {/* Dynamic Sunlight / Moonlight + Rim Fill */}
      <hemisphereLight
        args={[
          isNight ? '#5872a8' : lightingMode === 'noon' ? '#e8f2ff' : isSunrise ? '#ffcf9e' : '#f2875c',
          isNight ? '#111622' : '#34462c',
          isNight ? 0.42 : lightingMode === 'noon' ? 1.05 : isSunrise ? 0.9 : 0.62,
        ]}
      />
      <directionalLight
        ref={autoSunLightRef}
        castShadow={graphicsQuality !== 'low'}
        position={isNight ? [-45, 52, -35] : sunPos}
        intensity={isNight ? 0.65 : weatherMode === 'rain' ? 1.2 : lightingMode === 'noon' ? 2.9 : isSunrise ? 2.75 : 2.1}
        color={isNight ? '#9ab6eb' : lightingMode === 'noon' ? '#fff7e6' : isSunrise ? '#ffdfa4' : '#ff8c44'}
        shadow-mapSize={graphicsQuality === 'high' ? [2048, 2048] : [1024, 1024]}
        shadow-camera-left={-54}
        shadow-camera-right={54}
        shadow-camera-top={54}
        shadow-camera-bottom={-54}
        shadow-camera-near={10}
        shadow-camera-far={240}
        shadow-bias={-0.0003}
      />
      <directionalLight
        position={isSunrise ? [-60, 26, -45] : [60, 22, 50]}
        intensity={isNight ? 0.35 : isSunrise ? 0.45 : 0.65}
        color={isSunrise ? '#8cb4d9' : '#8577b8'}
      />

      <MonsoonRain enabled={weatherMode === 'rain'} />

      {/* Atmospheric Golden Floating Embers / Dust Motes */}
      {!reducedMotion && graphicsQuality !== 'low' && (
        <Sparkles
          count={graphicsQuality === 'high' ? 90 : 45}
          scale={[56, 10, 56]}
          position={[0, 4.5, 0]}
          size={2.2}
          speed={0.35}
          opacity={isSunrise ? 0.45 : 0.65}
          color="#ffb959"
        />
      )}

      {/* Sahyadri Escarpments, Mesas & Forested Slopes */}
      <SahyadriMountains
        reducedMotion={reducedMotion}
        stoneMat={materials.darkStone}
        terrainMat={materials.terrain}
        woodMat={materials.wood}
      />

      {/* Dressed Flagstone Courtyard & Approach Causeway */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.0, 0]} receiveShadow material={materials.cobble}>
        <planeGeometry args={[61, 61]} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.006, 44.5]} receiveShadow material={materials.cobble}>
        <planeGeometry args={[10.4, 33]} />
      </mesh>
      {/* Curbstones flanking the South Approach Road */}
      {[-5.4, 5.4].map((cx, i) => (
        <mesh key={i} position={[cx, 0.14, 45]} castShadow receiveShadow material={materials.trimStone}>
          <boxGeometry args={[0.55, 0.28, 30]} />
        </mesh>
      ))}

      {/* Perimeter Raigad-style Fort Walls + Kangura Battlement Merlons */}
      <mesh ref={registerOccluder} position={[0, WALL_H / 2, -WALL_CENTER]} castShadow receiveShadow material={materials.stone}>
        <boxGeometry args={[HALF * 2 - WALL_T * 2, WALL_H, WALL_T]} />
      </mesh>
      <BattlementRow length={HALF * 2 - 8} position={[0, WALL_H, -WALL_CENTER + WALL_T / 2 - 0.36]} stoneMat={materials.trimStone} />
      <BattlementRow length={HALF * 2 - 8} position={[0, WALL_H, -WALL_CENTER - WALL_T / 2 + 0.36]} stoneMat={materials.trimStone} />

      <mesh ref={registerOccluder} position={[-WALL_CENTER, WALL_H / 2, 0]} castShadow receiveShadow material={materials.stone}>
        <boxGeometry args={[WALL_T, WALL_H, HALF * 2 - WALL_T * 2]} />
      </mesh>
      <BattlementRow length={HALF * 2 - 8} position={[-WALL_CENTER - WALL_T / 2 + 0.36, WALL_H, 0]} rotationY={Math.PI / 2} stoneMat={materials.trimStone} />

      {/* East Wall split around Gupt Bhuyar Hidden Secret Passage (z = [-19.8, -16.2]) */}
      <mesh ref={registerOccluder} position={[WALL_CENTER, WALL_H / 2, -24.2]} castShadow receiveShadow material={materials.stone}>
        <boxGeometry args={[WALL_T, WALL_H, 8.8]} />
      </mesh>
      <mesh ref={registerOccluder} position={[WALL_CENTER, 4.9, -18.0]} castShadow receiveShadow material={materials.darkStone}>
        <boxGeometry args={[WALL_T, 2.6, 3.6]} />
      </mesh>
      <mesh ref={registerOccluder} position={[WALL_CENTER, WALL_H / 2, 6.2]} castShadow receiveShadow material={materials.stone}>
        <boxGeometry args={[WALL_T, WALL_H, 44.8]} />
      </mesh>
      <BattlementRow length={HALF * 2 - 8} position={[WALL_CENTER + WALL_T / 2 - 0.36, WALL_H, 0]} rotationY={Math.PI / 2} stoneMat={materials.trimStone} />

      {/* South Wall Wings */}
      <mesh ref={registerOccluder} position={[-wingX, WALL_H / 2, WALL_CENTER]} castShadow receiveShadow material={materials.stone}>
        <boxGeometry args={[wingW, WALL_H, WALL_T]} />
      </mesh>
      <mesh ref={registerOccluder} position={[wingX, WALL_H / 2, WALL_CENTER]} castShadow receiveShadow material={materials.stone}>
        <boxGeometry args={[wingW, WALL_H, WALL_T]} />
      </mesh>
      <BattlementRow length={wingW - 1} position={[-wingX, WALL_H, WALL_CENTER + WALL_T / 2 - 0.36]} stoneMat={materials.trimStone} />
      <BattlementRow length={wingW - 1} position={[wingX, WALL_H, WALL_CENTER + WALL_T / 2 - 0.36]} stoneMat={materials.trimStone} />

      {/* Maha Darwaja Overhead Bridge, Keystone Archway & Drum Gallery Silhouette */}
      <mesh
        ref={registerOccluder}
        position={[0, GATE_CLEAR_H + (WALL_H - GATE_CLEAR_H) / 2, WALL_CENTER]}
        castShadow
        receiveShadow
        material={materials.darkStone}
      >
        <boxGeometry args={[GATE_HALF_W * 2, WALL_H - GATE_CLEAR_H, WALL_T + 0.45]} />
      </mesh>
      {/* Carved stone archway spandrel ribs */}
      {[-1, 1].map((side) => (
        <mesh
          key={`arch-${side}`}
          position={[side * (GATE_HALF_W - 0.95), GATE_CLEAR_H - 0.5, WALL_CENTER + WALL_T / 2 + 0.12]}
          rotation={[0, 0, side * 0.42]}
          castShadow
          material={materials.trimStone}
        >
          <boxGeometry args={[2.1, 0.7, 0.65]} />
        </mesh>
      ))}
      <BattlementRow length={GATE_HALF_W * 2} position={[0, WALL_H, WALL_CENTER + WALL_T / 2 - 0.25]} stoneMat={materials.trimStone} />

      {/* Gatehouse Flanking Cylindrical Buruj Towers, Flickering Mashal Torches & Iron-Studded Teak Doors */}
      {[-1, 1].map((side) => (
        <group key={side}>
          <mesh
            ref={registerOccluder}
            position={[side * (GATE_HALF_W + 1.9), 5.5, WALL_CENTER + 0.4]}
            castShadow
            receiveShadow
            material={materials.darkStone}
          >
            <cylinderGeometry args={[2.55, 2.85, 11, 14]} />
          </mesh>
          <mesh position={[side * (GATE_HALF_W + 1.9), 11.15, WALL_CENTER + 0.4]} castShadow material={materials.trimStone}>
            <cylinderGeometry args={[2.8, 2.6, 0.55, 14]} />
          </mesh>
          <mesh position={[side * (GATE_HALF_W + 1.9), 12.6, WALL_CENTER + 0.4]} castShadow material={materials.roof}>
            <coneGeometry args={[2.75, 2.5, 14]} />
          </mesh>
          <mesh position={[side * (GATE_HALF_W + 1.9), 13.9, WALL_CENTER + 0.4]} material={materials.gold}>
            <sphereGeometry args={[0.22, 10, 10]} />
          </mesh>
          <SaffronFlag
            position={[side * (GATE_HALF_W + 1.9), 13.9, WALL_CENTER + 0.4]}
            scale={0.95}
            phase={side}
            reducedMotion={reducedMotion}
          />
          {/* Hinged Interactive Maha Dwar Teak Gate Doors */}
          <group position={[side * GATE_HALF_W, 2.4, WALL_CENTER]}>
            <mesh
              ref={side === -1 ? leftGateRef : rightGateRef}
              position={[-side * (GATE_HALF_W / 2), 0, 0]}
              castShadow
              receiveShadow
              material={materials.wood}
              onClick={(e) => {
                e.stopPropagation();
                onToggleGate();
              }}
            >
              <boxGeometry args={[GATE_HALF_W, 4.8, 0.36]} />
            </mesh>
          </group>
          {/* Flanking Gatehouse Torch Braziers */}
          <TorchBrazier
            position={[side * (GATE_HALF_W + 0.4), 0, WALL_CENTER + 3.1]}
            reducedMotion={reducedMotion}
            withLight
            baseIntensity={isNight ? 24 : isSunrise ? 8 : 16}
          />
        </group>
      ))}
      {!(isPaused || isModalOpen) && (
        <Html position={[0, 5.75, WALL_CENTER + 1.8]} center distanceFactor={22}>
          <button
            type="button"
            onClick={onToggleGate}
            className="pointer-events-auto rounded-md border border-gold bg-obsidian/85 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-gold whitespace-nowrap shadow-lg hover:bg-saffron hover:text-obsidian"
          >
            Maha Dwar Gate ({gateOpen ? 'Open • Tap to Close' : 'Closed • Tap to Open'})
          </button>
        </Html>
      )}

      {/* 4 Raigad-Style Rounded Corner Bastions (Buruj) with Saffron Flags */}
      {[
        [-WALL_CENTER, -WALL_CENTER, 1],
        [WALL_CENTER, -WALL_CENTER, 2],
        [-WALL_CENTER, WALL_CENTER, 3],
        [WALL_CENTER, WALL_CENTER, 4],
      ].map(([cx, cz, ph]) => (
        <group key={ph}>
          <mesh ref={registerOccluder} position={[cx, 6.2, cz]} castShadow receiveShadow material={materials.darkStone}>
            <cylinderGeometry args={[3.5, 3.9, 12.4, 16]} />
          </mesh>
          <mesh position={[cx, 12.65, cz]} castShadow material={materials.trimStone}>
            <cylinderGeometry args={[3.9, 3.55, 0.7, 16]} />
          </mesh>
          <mesh position={[cx, 14.95, cz]} castShadow material={materials.roof}>
            <coneGeometry args={[4.05, 4.0, 12]} />
          </mesh>
          <mesh position={[cx, 17.0, cz]} material={materials.gold}>
            <sphereGeometry args={[0.25, 10, 10]} />
          </mesh>
          <SaffronFlag position={[cx, 17.0, cz]} scale={1.18} phase={ph} reducedMotion={reducedMotion} />
        </group>
      ))}

      {/* Walkable East & West Stone Staircases up to Ramparts */}
      {[-1, 1].map((side) => {
        const stairX = side * (WALL_CENTER - WALL_T / 2 - 1.5);
        const steps = 20;
        const dz = 16 / steps;
        const dy = WALL_H / steps;
        return (
          <group key={side}>
            {Array.from({ length: steps }).map((_, i) => {
              const h = (i + 1) * dy;
              const z = 14 - (i + 0.5) * dz;
              return (
                <mesh key={i} position={[stairX, h / 2, z]} castShadow receiveShadow material={materials.darkStone}>
                  <boxGeometry args={[2.8, h, dz + 0.06]} />
                </mesh>
              );
            })}
            <mesh position={[stairX, WALL_H / 2, -4]} castShadow receiveShadow material={materials.darkStone}>
              <boxGeometry args={[3.0, WALL_H, 4.0]} />
            </mesh>
          </group>
        );
      })}

      {/* Ornate Deepstambh (Sculpted Stone Oil-Lamp Tower at Main Courtyard Center) */}
      <group position={[0, 0, 4]}>
        <mesh position={[0, 0.35, 0]} castShadow receiveShadow material={materials.trimStone}>
          <cylinderGeometry args={[1.45, 1.85, 0.7, 12]} />
        </mesh>
        <mesh position={[0, 2.2, 0]} castShadow receiveShadow material={materials.darkStone}>
          <cylinderGeometry args={[0.38, 0.68, 3.2, 12]} />
        </mesh>
        {/* Stacked stone diya brackets */}
        {[1.5, 2.35, 3.15].map((y, idx) => (
          <mesh key={idx} position={[0, y, 0]} castShadow material={materials.trimStone}>
            <cylinderGeometry args={[0.68 - idx * 0.08, 0.45, 0.14, 8]} />
          </mesh>
        ))}
        <mesh position={[0, 3.9, 0]} material={materials.gold}>
          <cylinderGeometry args={[0.72, 0.32, 0.42, 10]} />
        </mesh>
        <TorchBrazier position={[0, 3.85, 0]} reducedMotion={reducedMotion} withLight baseIntensity={isSunrise ? 11 : 22} />
      </group>

      {/* Grand Royal Archives Keep (Raj Sabha Dais, Pillars, Chhajja & Palace Dome) */}
      <group position={[0, 0, -16.8]}>
        <mesh position={[0, 0.45, 0]} castShadow receiveShadow material={materials.trimStone}>
          <boxGeometry args={[15.4, 0.9, 6.8]} />
        </mesh>
        <mesh position={[0, 0.3, 4.3]} castShadow receiveShadow material={materials.trimStone}>
          <boxGeometry args={[7.4, 0.6, 2.2]} />
        </mesh>
        <mesh ref={registerOccluder} position={[0, 5.6, -5.0]} castShadow receiveShadow material={materials.stone}>
          <boxGeometry args={[14.5, 11.2, 6.8]} />
        </mesh>
        {/* Palatial Chhajja eave trim */}
        <mesh position={[0, 6.2, 0.2]} castShadow material={materials.trimStone}>
          <boxGeometry args={[14.2, 0.35, 5.8]} />
        </mesh>
        <mesh position={[0, 13.0, -5.0]} castShadow material={materials.darkStone}>
          <boxGeometry args={[8.4, 3.8, 5.4]} />
        </mesh>
        <mesh position={[0, 16.5, -5.0]} rotation={[0, Math.PI / 4, 0]} castShadow material={materials.roof}>
          <coneGeometry args={[6.4, 3.6, 4]} />
        </mesh>
        <SaffronFlag position={[0, 18.2, -5.0]} scale={1.35} phase={0.5} reducedMotion={reducedMotion} />

        {/* Octagonal Carved Veranda Pillars */}
        {[-5.2, -2.5, 2.5, 5.2].map((px, i) => (
          <group key={i} position={[px, 0.9, 2.3]}>
            <mesh position={[0, 0.35, 0]} castShadow material={materials.trimStone}>
              <boxGeometry args={[0.92, 0.7, 0.92]} />
            </mesh>
            <mesh position={[0, 2.55, 0]} castShadow material={materials.trimStone}>
              <cylinderGeometry args={[0.32, 0.38, 4.1, 10]} />
            </mesh>
            <mesh position={[0, 4.75, 0]} castShadow material={materials.trimStone}>
              <boxGeometry args={[0.96, 0.35, 0.96]} />
            </mesh>
          </group>
        ))}

        {/* Flanking Royal Sabha Torch Braziers */}
        <TorchBrazier position={[-4.2, 0.9, 3.0]} reducedMotion={reducedMotion} withLight baseIntensity={isSunrise ? 8 : 16} />
        <TorchBrazier position={[4.2, 0.9, 3.0]} reducedMotion={reducedMotion} withLight baseIntensity={isSunrise ? 8 : 16} />

        {/* Carved Royal Teak Entrance Door with Brass Boss */}
        <mesh position={[0, 3.0, -1.55]} material={materials.wood} castShadow>
          <boxGeometry args={[3.4, 4.4, 0.35]} />
        </mesh>
        <mesh position={[0, 5.3, -1.52]} material={materials.gold}>
          <boxGeometry args={[3.7, 0.25, 0.42]} />
        </mesh>
      </group>

      {/* Open-World Living Kingdom: Moat Bridge, Peth Village, Horses, Bullock Cart, Villagers, Guards, Secret Room, Notice Board */}
      <LivingWorldElements
        reducedMotion={reducedMotion}
        hideLabels={isPaused || isModalOpen}
        stoneMat={materials.stone}
        trimStoneMat={materials.trimStone}
        woodMat={materials.wood}
        goldMat={materials.gold}
        onOpenNoticeBoard={onOpenNoticeBoard}
      />

      {/* Collectible Knowledge Scrolls */}
      <CollectibleKnowledgeScrolls
        collectedIds={collectedScrollIds}
        reducedMotion={reducedMotion}
        hideLabels={isPaused || isModalOpen}
        onCollect={onCollectScroll}
      />

      {/* All 13 Interactive Portfolio Pavilions & Landmarks */}
      {FORT_LOCATIONS.map((loc) => (
        <InteractivePavilion
          key={loc.id}
          loc={loc}
          isNearest={nearestId === loc.id}
          isVisited={visitedIds.has(loc.id)}
          hideLabel={isPaused || isModalOpen}
          stoneMat={materials.stone}
          trimStoneMat={materials.trimStone}
          woodMat={materials.wood}
          goldMat={materials.gold}
          onSelect={onOpenSection}
          reducedMotion={reducedMotion}
        />
      ))}

      {/* Customizable Fictional Maratha Warrior Character */}
      <MarathaWarrior ref={warriorRef} customization={warriorCustomization} />
    </>
  );
}

export function MarathaFortCanvas(props: SceneProps) {
  const touchLookRef = useRef<{ id: number; lastX: number; lastY: number } | null>(null);
  const dpr: [number, number] =
    props.graphicsQuality === 'low'
      ? [1, 1]
      : props.graphicsQuality === 'medium'
        ? [1, 1.5]
        : [1, 2];

  return (
    <div
      className="game-surface relative w-full h-full"
      onTouchStart={(e) => {
        // Pick a touch on the right side for camera swipe so left-side joystick never conflicts
        for (let i = 0; i < e.changedTouches.length; i++) {
          const t = e.changedTouches[i];
          if (!touchLookRef.current && t.clientX >= window.innerWidth * 0.34) {
            touchLookRef.current = { id: t.identifier, lastX: t.clientX, lastY: t.clientY };
            break;
          }
        }
      }}
      onTouchMove={(e) => {
        if (!touchLookRef.current) return;
        for (let i = 0; i < e.touches.length; i++) {
          const t = e.touches[i];
          if (t.identifier === touchLookRef.current.id) {
            props.mobileInputRef.current.lookDeltaX += t.clientX - touchLookRef.current.lastX;
            props.mobileInputRef.current.lookDeltaY += t.clientY - touchLookRef.current.lastY;
            touchLookRef.current.lastX = t.clientX;
            touchLookRef.current.lastY = t.clientY;
            break;
          }
        }
      }}
      onTouchEnd={(e) => {
        if (!touchLookRef.current) return;
        for (let i = 0; i < e.changedTouches.length; i++) {
          if (e.changedTouches[i].identifier === touchLookRef.current.id) {
            touchLookRef.current = null;
            break;
          }
        }
      }}
      onTouchCancel={() => {
        touchLookRef.current = null;
      }}
    >
      <Canvas
        shadows={props.graphicsQuality === 'low' ? false : 'percentage'}
        dpr={dpr}
        camera={{ fov: 55, near: 0.2, far: 380, position: [0, 5, 24] }}
        gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.04 }}
      >
        <FortWorldInner {...props} />
      </Canvas>
    </div>
  );
}
