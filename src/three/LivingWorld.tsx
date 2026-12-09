import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { COLLECTIBLE_SCROLLS, CollectibleScroll } from '../data/portfolio';

export type WeatherMode = 'clear' | 'rain' | 'fog';

export function MonsoonRain({ enabled }: { enabled: boolean }) {
  const pointsRef = useRef<THREE.Points>(null!);
  const count = 480;

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 90;
      arr[i * 3 + 1] = Math.random() * 26;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 110 + 14;
    }
    return arr;
  }, []);

  useFrame((_, rawDt) => {
    if (!enabled || !pointsRef.current) return;
    const dt = Math.min(rawDt, 0.05);
    const attr = pointsRef.current.geometry.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < count; i++) {
      let y = attr.getY(i) - 24 * dt;
      if (y < 0) y = 25;
      attr.setY(i, y);
    }
    attr.needsUpdate = true;
  });

  if (!enabled) return null;

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial color="#b7cfe4" size={0.14} transparent opacity={0.62} depthWrite={false} />
    </points>
  );
}

function WalkingNpc({
  start,
  end,
  speed,
  tunicColor,
  turbanColor,
  hasSpear = false,
  reducedMotion = false,
}: {
  start: [number, number, number];
  end: [number, number, number];
  speed: number;
  tunicColor: string;
  turbanColor: string;
  hasSpear?: boolean;
  reducedMotion?: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null!);
  const leftLegRef = useRef<THREE.Mesh>(null!);
  const rightLegRef = useRef<THREE.Mesh>(null!);
  const progressRef = useRef(Math.random());
  const dirRef = useRef(1);

  useFrame((_, rawDt) => {
    if (!groupRef.current) return;
    const dt = Math.min(rawDt, 0.05);
    if (!reducedMotion) {
      const dist = Math.hypot(end[0] - start[0], end[2] - start[2]);
      progressRef.current += (dt * speed * dirRef.current) / Math.max(1, dist);
      if (progressRef.current >= 1) {
        progressRef.current = 1;
        dirRef.current = -1;
      } else if (progressRef.current <= 0) {
        progressRef.current = 0;
        dirRef.current = 1;
      }
      const u = progressRef.current;
      groupRef.current.position.set(
        THREE.MathUtils.lerp(start[0], end[0], u),
        THREE.MathUtils.lerp(start[1], end[1], u),
        THREE.MathUtils.lerp(start[2], end[2], u)
      );
      const dx = (end[0] - start[0]) * dirRef.current;
      const dz = (end[2] - start[2]) * dirRef.current;
      groupRef.current.rotation.y = Math.atan2(dx, dz);

      const swing = Math.sin(u * 35) * 0.4;
      if (leftLegRef.current) leftLegRef.current.rotation.x = swing;
      if (rightLegRef.current) rightLegRef.current.rotation.x = -swing;
    } else {
      groupRef.current.position.set(start[0], start[1], start[2]);
    }
  });

  return (
    <group ref={groupRef}>
      {/* Legs */}
      <mesh ref={leftLegRef} position={[0.12, 0.42, 0]} castShadow>
        <capsuleGeometry args={[0.065, 0.42, 4, 8]} />
        <meshStandardMaterial color="#d8ceb8" roughness={0.85} />
      </mesh>
      <mesh ref={rightLegRef} position={[-0.12, 0.42, 0]} castShadow>
        <capsuleGeometry args={[0.065, 0.42, 4, 8]} />
        <meshStandardMaterial color="#d8ceb8" roughness={0.85} />
      </mesh>
      {/* Torso */}
      <mesh position={[0, 1.05, 0]} castShadow>
        <cylinderGeometry args={[0.2, 0.24, 0.68, 10]} />
        <meshStandardMaterial color={tunicColor} roughness={0.78} />
      </mesh>
      {/* Head + Turban */}
      <mesh position={[0, 1.54, 0]} castShadow>
        <sphereGeometry args={[0.14, 10, 10]} />
        <meshStandardMaterial color="#bc825b" roughness={0.68} />
      </mesh>
      <mesh position={[0, 1.66, 0]} castShadow>
        <cylinderGeometry args={[0.19, 0.15, 0.13, 12]} />
        <meshStandardMaterial color={turbanColor} roughness={0.68} />
      </mesh>
      {hasSpear && (
        <group position={[0.28, 1.25, 0.1]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.02, 0.024, 2.2, 6]} />
            <meshStandardMaterial color="#3c2618" roughness={0.75} />
          </mesh>
          <mesh position={[0, 1.15, 0]}>
            <coneGeometry args={[0.05, 0.22, 6]} />
            <meshStandardMaterial color="#9aa1ab" roughness={0.3} metalness={0.85} />
          </mesh>
        </group>
      )}
    </group>
  );
}

function DeccanHorse({
  position,
  rotY = 0,
  color = '#5b3620',
  reducedMotion = false,
}: {
  position: [number, number, number];
  rotY?: number;
  color?: string;
  reducedMotion?: boolean;
}) {
  const neckRef = useRef<THREE.Group>(null!);
  useFrame(({ clock }) => {
    if (reducedMotion || !neckRef.current) return;
    neckRef.current.rotation.x = 0.35 + Math.sin(clock.getElapsedTime() * 1.4 + position[0]) * 0.12;
  });

  return (
    <group position={position} rotation={[0, rotY, 0]}>
      {/* Body */}
      <mesh position={[0, 1.05, 0]} castShadow>
        <capsuleGeometry args={[0.32, 0.95, 6, 12]} />
        <meshStandardMaterial color={color} roughness={0.78} />
      </mesh>
      {/* Rotate body cylinder horizontally via wrapper */}
      <mesh position={[0, 1.05, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <capsuleGeometry args={[0.31, 0.9, 6, 12]} />
        <meshStandardMaterial color={color} roughness={0.76} />
      </mesh>
      {/* Saddle blanket */}
      <mesh position={[0, 1.33, 0]} castShadow>
        <boxGeometry args={[0.56, 0.08, 0.56]} />
        <meshStandardMaterial color="#d96b18" roughness={0.72} />
      </mesh>
      {/* 4 Legs */}
      {[
        [-0.2, 0.42],
        [0.2, 0.42],
        [-0.2, -0.42],
        [0.2, -0.42],
      ].map(([lx, lz], idx) => (
        <mesh key={idx} position={[lx, 0.5, lz]} castShadow>
          <cylinderGeometry args={[0.065, 0.055, 1.0, 8]} />
          <meshStandardMaterial color={color} roughness={0.8} />
        </mesh>
      ))}
      {/* Neck & Head */}
      <group ref={neckRef} position={[0, 1.25, 0.56]}>
        <mesh position={[0, 0.32, 0.12]} rotation={[0.4, 0, 0]} castShadow>
          <cylinderGeometry args={[0.14, 0.21, 0.68, 10]} />
          <meshStandardMaterial color={color} roughness={0.78} />
        </mesh>
        <mesh position={[0, 0.62, 0.36]} rotation={[1.15, 0, 0]} castShadow>
          <boxGeometry args={[0.2, 0.42, 0.22]} />
          <meshStandardMaterial color={color} roughness={0.78} />
        </mesh>
      </group>
    </group>
  );
}

function AnimatedBullockCart({ reducedMotion }: { reducedMotion: boolean }) {
  const cartRef = useRef<THREE.Group>(null!);
  const wheelLRef = useRef<THREE.Mesh>(null!);
  const wheelRRef = useRef<THREE.Mesh>(null!);

  useFrame(({ clock }) => {
    if (!cartRef.current) return;
    if (reducedMotion) {
      cartRef.current.position.set(0, 0, 58.5);
      return;
    }
    const t = clock.getElapsedTime();
    const x = ((t * 1.9 + 24) % 48) - 24;
    cartRef.current.position.set(x, 0, 58.5);
    if (wheelLRef.current) wheelLRef.current.rotation.z = -t * 2.8;
    if (wheelRRef.current) wheelRRef.current.rotation.z = -t * 2.8;
  });

  return (
    <group ref={cartRef} rotation={[0, Math.PI / 2, 0]}>
      {/* Wooden cart bed + grain sacks */}
      <mesh position={[0, 0.62, -0.4]} castShadow>
        <boxGeometry args={[1.25, 0.22, 1.85]} />
        <meshStandardMaterial color="#593820" roughness={0.84} />
      </mesh>
      <mesh position={[0, 0.92, -0.4]} castShadow>
        <boxGeometry args={[0.98, 0.42, 1.3]} />
        <meshStandardMaterial color="#9c7a49" roughness={0.9} />
      </mesh>
      {/* Spoked Wheels */}
      <mesh ref={wheelLRef} position={[-0.72, 0.46, -0.45]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.46, 0.46, 0.12, 12]} />
        <meshStandardMaterial color="#3b2415" roughness={0.85} />
      </mesh>
      <mesh ref={wheelRRef} position={[0.72, 0.46, -0.45]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.46, 0.46, 0.12, 12]} />
        <meshStandardMaterial color="#3b2415" roughness={0.85} />
      </mesh>
      {/* Twin Yoked Bulls */}
      {[-0.38, 0.38].map((bx, idx) => (
        <group key={idx} position={[bx, 0, 1.1]}>
          <mesh position={[0, 0.72, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
            <capsuleGeometry args={[0.22, 0.65, 6, 10]} />
            <meshStandardMaterial color="#d8d1c5" roughness={0.84} />
          </mesh>
          <mesh position={[0, 0.96, 0.48]} castShadow>
            <boxGeometry args={[0.24, 0.26, 0.28]} />
            <meshStandardMaterial color="#cfc6b8" roughness={0.84} />
          </mesh>
          <mesh position={[-0.14, 1.12, 0.5]} rotation={[0, 0, 0.5]}>
            <coneGeometry args={[0.04, 0.24, 6]} />
            <meshStandardMaterial color="#403a34" roughness={0.7} />
          </mesh>
          <mesh position={[0.14, 1.12, 0.5]} rotation={[0, 0, -0.5]}>
            <coneGeometry args={[0.04, 0.24, 6]} />
            <meshStandardMaterial color="#403a34" roughness={0.7} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export function CollectibleKnowledgeScrolls({
  collectedIds,
  reducedMotion,
  hideLabels = false,
  onCollect,
}: {
  collectedIds: Set<string>;
  reducedMotion: boolean;
  hideLabels?: boolean;
  onCollect: (scroll: CollectibleScroll) => void;
}) {
  const scrollRefs = useRef<Record<string, THREE.Group | null>>({});

  useFrame(({ clock }) => {
    if (reducedMotion) return;
    const t = clock.getElapsedTime();
    COLLECTIBLE_SCROLLS.forEach((s, idx) => {
      const grp = scrollRefs.current[s.id];
      if (!grp) return;
      grp.rotation.y = t * 1.4 + idx;
      grp.position.y = s.position[1] + Math.sin(t * 2.5 + idx) * 0.14;
    });
  });

  return (
    <group>
      {COLLECTIBLE_SCROLLS.map((scroll) => {
        if (collectedIds.has(scroll.id)) return null;
        return (
          <group
            key={scroll.id}
            position={scroll.position}
            ref={(el) => {
              scrollRefs.current[scroll.id] = el;
            }}
            onClick={(e) => {
              e.stopPropagation();
              onCollect(scroll);
            }}
          >
            {/* Glowing Parchment Cylinder */}
            <mesh rotation={[0, 0, Math.PI / 5]} castShadow>
              <cylinderGeometry args={[0.14, 0.14, 0.62, 12]} />
              <meshStandardMaterial
                color="#f3dca2"
                emissive="#e88d25"
                emissiveIntensity={0.45}
                roughness={0.55}
              />
            </mesh>
            {/* Brass scroll end caps */}
            {[-0.32, 0.32].map((cy, i) => (
              <mesh key={i} position={[0, cy * 0.8, 0]} rotation={[0, 0, Math.PI / 5]}>
                <cylinderGeometry args={[0.16, 0.16, 0.06, 12]} />
                <meshStandardMaterial color="#dfb153" metalness={0.85} roughness={0.28} />
              </mesh>
            ))}
            {!hideLabels && (
              <Html position={[0, 0.65, 0]} center distanceFactor={16}>
                <button
                  type="button"
                  onClick={() => onCollect(scroll)}
                  className="pointer-events-auto rounded border border-gold/70 bg-obsidian/85 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-gold whitespace-nowrap shadow-md hover:bg-saffron hover:text-obsidian"
                >
                  Scroll: {scroll.category}
                </button>
              </Html>
            )}
          </group>
        );
      })}
    </group>
  );
}

export function LivingWorldElements({
  reducedMotion,
  hideLabels = false,
  stoneMat,
  trimStoneMat,
  woodMat,
  goldMat,
  onOpenNoticeBoard,
}: {
  reducedMotion: boolean;
  hideLabels?: boolean;
  stoneMat: THREE.Material;
  trimStoneMat: THREE.Material;
  woodMat: THREE.Material;
  goldMat: THREE.Material;
  onOpenNoticeBoard: () => void;
}) {
  return (
    <group>
      {/* Stone Arch Bridge (Setu) over Adityagad Moat (z = 33..43) */}
      <mesh position={[0, 0.15, 38.0]} receiveShadow castShadow material={trimStoneMat}>
        <boxGeometry args={[10.4, 0.45, 10.6]} />
      </mesh>
      {[-5.15, 5.15].map((bx, i) => (
        <mesh key={i} position={[bx, 0.72, 38.0]} castShadow material={stoneMat}>
          <boxGeometry args={[0.55, 1.0, 10.6]} />
        </mesh>
      ))}
      {/* Shimmering Fortress Moat Water Surface */}
      <mesh position={[0, -0.35, 38.0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[92, 9.2]} />
        <meshStandardMaterial color="#1f4959" roughness={0.18} metalness={0.35} />
      </mesh>

      {/* Peth Village Approach Road (z = 43..72) */}
      <mesh position={[0, 0.01, 57.5]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[10.4, 30]} />
        <meshStandardMaterial color="#4e4338" roughness={0.94} />
      </mesh>

      {/* Peth Village Traditional Stone-and-Clay Cottages */}
      {[
        { pos: [16.0, 0, 54.0] as [number, number, number], roof: '#7c3a26' },
        { pos: [16.5, 0, 64.0] as [number, number, number], roof: '#693221' },
        { pos: [-12.5, 0, 63.0] as [number, number, number], roof: '#783c24' },
      ].map((hut, idx) => (
        <group key={idx} position={hut.pos}>
          <mesh position={[0, 1.5, 0]} castShadow receiveShadow material={trimStoneMat}>
            <boxGeometry args={[5.0, 3.0, 4.4]} />
          </mesh>
          <mesh position={[0, 3.7, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
            <coneGeometry args={[3.9, 1.7, 4]} />
            <meshStandardMaterial color={hut.roof} roughness={0.82} />
          </mesh>
          <mesh position={[0, 1.0, 2.22]} material={woodMat}>
            <boxGeometry args={[1.1, 2.0, 0.12]} />
          </mesh>
          <mesh position={[1.4, 1.8, 2.25]}>
            <sphereGeometry args={[0.12, 8, 8]} />
            <meshBasicMaterial color="#ffb347" />
          </mesh>
        </group>
      ))}

      {/* Shantivan Garden Decorative Lotus Pond & Carved Torana Bench (interact zone at [-18, 0, 51]) */}
      <group position={[-11, 0, 52]}>
        <mesh position={[0, 0.06, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[3.6, 24]} />
          <meshStandardMaterial color="#1d5f6b" roughness={0.15} metalness={0.25} />
        </mesh>
        <mesh position={[0, 0.18, 0]} rotation={[-Math.PI / 2, 0, 0]} material={trimStoneMat}>
          <ringGeometry args={[3.55, 4.15, 24]} />
        </mesh>
      </group>

      {/* Hidden Scholar Sanctuary ('Gupt Bhuyar') Stone Floor & Ancient Lantern behind East Wall Gap */}
      <group position={[36.8, 0, -18]}>
        <mesh position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow material={trimStoneMat}>
          <planeGeometry args={[10, 10]} />
        </mesh>
        <mesh position={[4.7, 2.6, 0]} castShadow material={stoneMat}>
          <boxGeometry args={[1.2, 5.2, 10]} />
        </mesh>
        <mesh position={[0, 2.6, -4.6]} castShadow material={stoneMat}>
          <boxGeometry args={[9.6, 5.2, 1.2]} />
        </mesh>
        <mesh position={[0, 2.6, 4.6]} castShadow material={stoneMat}>
          <boxGeometry args={[9.6, 5.2, 1.2]} />
        </mesh>
        <mesh position={[0, 3.6, 0]}>
          <sphereGeometry args={[0.25, 10, 10]} />
          <meshBasicMaterial color="#67e8f9" />
        </mesh>
        {!hideLabels && (
          <Html position={[-5.4, 2.8, 0]} center distanceFactor={16}>
            <span className="rounded bg-obsidian/85 border border-cyan-400/50 px-2 py-0.5 text-[10px] font-bold uppercase text-cyan-200 whitespace-nowrap">
              Gupt Bhuyar (Hidden Path)
            </span>
          </Html>
        )}
      </group>

      {/* Interactive Royal Notice Board ('Rajpatra') inside Maha Dwar Courtyard */}
      <group
        position={[-5.5, 0, 24.5]}
        onClick={(e) => {
          e.stopPropagation();
          onOpenNoticeBoard();
        }}
      >
        {[-0.95, 0.95].map((px, i) => (
          <mesh key={i} position={[px, 1.35, 0]} castShadow material={woodMat}>
            <boxGeometry args={[0.2, 2.7, 0.2]} />
          </mesh>
        ))}
        <mesh position={[0, 1.6, 0]} castShadow material={woodMat}>
          <boxGeometry args={[2.3, 1.35, 0.14]} />
        </mesh>
        <mesh position={[0, 1.6, 0.08]}>
          <planeGeometry args={[2.0, 1.08]} />
          <meshStandardMaterial color="#f0dfc0" roughness={0.82} />
        </mesh>
        <mesh position={[0, 2.42, 0]} material={goldMat}>
          <boxGeometry args={[2.5, 0.22, 0.35]} />
        </mesh>
        {!hideLabels && (
          <Html position={[0, 3.0, 0]} center distanceFactor={16}>
            <button
              type="button"
              onClick={onOpenNoticeBoard}
              className="pointer-events-auto rounded-md border border-gold bg-obsidian/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-gold whitespace-nowrap shadow-lg hover:bg-saffron hover:text-obsidian"
            >
              Royal Notice Board (Rajpatra)
            </button>
          </Html>
        )}
      </group>

      {/* Animated Patrol Guards & Peth Villagers */}
      <WalkingNpc
        start={[-6.2, 0, 26.2]}
        end={[6.2, 0, 26.2]}
        speed={1.35}
        tunicColor="#2d3038"
        turbanColor="#d96b18"
        hasSpear
        reducedMotion={reducedMotion}
      />
      <WalkingNpc
        start={[-8.5, 0, -9.5]}
        end={[8.5, 0, -9.5]}
        speed={1.15}
        tunicColor="#2b2e35"
        turbanColor="#b91c1c"
        hasSpear
        reducedMotion={reducedMotion}
      />
      <WalkingNpc
        start={[-7.0, 0, 48.0]}
        end={[9.0, 0, 50.0]}
        speed={1.1}
        tunicColor="#7c4a2d"
        turbanColor="#e5e0d4"
        reducedMotion={reducedMotion}
      />
      <WalkingNpc
        start={[8.5, 0, 62.5]}
        end={[-7.5, 0, 64.5]}
        speed={1.0}
        tunicColor="#3e5942"
        turbanColor="#d4a84f"
        reducedMotion={reducedMotion}
      />

      {/* Steed Horses & Rolling Village Bullock Cart */}
      <DeccanHorse position={[-7.8, 0, 35.0]} rotY={0.4} color="#58341e" reducedMotion={reducedMotion} />
      <DeccanHorse position={[11.2, 0, 52.5]} rotY={-0.65} color="#3a281d" reducedMotion={reducedMotion} />
      <AnimatedBullockCart reducedMotion={reducedMotion} />
    </group>
  );
}
