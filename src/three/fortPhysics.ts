import * as THREE from 'three';

export interface SolidBox {
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
  minZ: number;
  maxZ: number;
}

export interface WalkableBox {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  topY: number;
}

export interface RampSurface {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  startZ: number;
  endZ: number;
  startY: number;
  endY: number;
}

export const FORT_DIMS = {
  HALF: 31.8,
  WALL_H: 6.2,
  WALL_T: 3.2,
  WALL_CENTER: 30.2,
  GATE_HALF_W: 4.3,
  GATE_CLEAR_H: 5.2,
};

export interface FortPhysics {
  solidBoxes: SolidBox[];
  walkableBoxes: WalkableBox[];
  ramps: RampSurface[];
  getGroundHeight: (x: number, z: number, currentY: number) => number;
  resolveHorizontal: (
    pos: THREE.Vector3,
    radius?: number,
    height?: number,
    gateOpen?: boolean
  ) => void;
}

export function createFortPhysics(): FortPhysics {
  const solidBoxes: SolidBox[] = [];
  const walkableBoxes: WalkableBox[] = [];
  const ramps: RampSurface[] = [];

  const { HALF, WALL_H, WALL_T, WALL_CENTER, GATE_HALF_W, GATE_CLEAR_H } = FORT_DIMS;

  const pushBox = (
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    solid = true,
    walkable = false
  ) => {
    const minX = x - w / 2;
    const maxX = x + w / 2;
    const minY = y - h / 2;
    const maxY = y + h / 2;
    const minZ = z - d / 2;
    const maxZ = z + d / 2;
    if (solid) solidBoxes.push({ minX, maxX, minY, maxY, minZ, maxZ });
    if (walkable) walkableBoxes.push({ minX, maxX, minZ, maxZ, topY: maxY });
  };

  // Perimeter Walls
  // North wall
  pushBox(0, WALL_H / 2, -WALL_CENTER, HALF * 2 - WALL_T * 2, WALL_H, WALL_T, true, true);
  // West & East walls (East wall leaves a 3.6m hidden passage 'Gupt Bhuyar' at z = [-19.8, -16.2])
  pushBox(-WALL_CENTER, WALL_H / 2, 0, WALL_T, WALL_H, HALF * 2 - WALL_T * 2, true, true);
  // East wall north segment (z: -28.6 to -19.8 -> length 8.8, center -24.2)
  pushBox(WALL_CENTER, WALL_H / 2, -24.2, WALL_T, WALL_H, 8.8, true, true);
  // East wall overhead lintel above Gupt Bhuyar passage (y = 3.6..6.2)
  pushBox(WALL_CENTER, 4.9, -18.0, WALL_T, 2.6, 3.6, true, true);
  // East wall south segment (z: -16.2 to 28.6 -> length 44.8, center 6.2)
  pushBox(WALL_CENTER, WALL_H / 2, 6.2, WALL_T, WALL_H, 44.8, true, true);
  // Gupt Bhuyar hidden outside chamber walls around [37, 0, -18]
  pushBox(41.5, 2.6, -18.0, 1.4, 5.2, 10.4, true, false);
  pushBox(36.5, 2.6, -22.6, 10.0, 5.2, 1.4, true, false);
  pushBox(36.5, 2.6, -13.4, 10.0, 5.2, 1.4, true, false);

  // South wall wings around Maha Darwaja gate
  const wingW = WALL_CENTER - WALL_T / 2 - GATE_HALF_W;
  const wingX = GATE_HALF_W + wingW / 2;
  pushBox(-wingX, WALL_H / 2, WALL_CENTER, wingW, WALL_H, WALL_T, true, true);
  pushBox(wingX, WALL_H / 2, WALL_CENTER, wingW, WALL_H, WALL_T, true, true);

  // Overhead Gatehouse bridge (open underneath up to GATE_CLEAR_H)
  const bridgeH = WALL_H - GATE_CLEAR_H;
  pushBox(0, GATE_CLEAR_H + bridgeH / 2, WALL_CENTER, GATE_HALF_W * 2, bridgeH, WALL_T + 0.4, true, true);

  // Gatehouse flanking towers
  pushBox(-(GATE_HALF_W + 1.9), 5.5, WALL_CENTER + 0.4, 3.8, 11.0, 4.8, true, false);
  pushBox(GATE_HALF_W + 1.9, 5.5, WALL_CENTER + 0.4, 3.8, 11.0, 4.8, true, false);

  // Outer battlements / merlons along wall tops so player stays on ramparts
  pushBox(0, WALL_H + 0.65, -WALL_CENTER - WALL_T / 2 + 0.35, WALL_CENTER * 2 - 2, 1.3, 0.7, true, false);
  pushBox(-WALL_CENTER - WALL_T / 2 + 0.35, WALL_H + 0.65, 0, 0.7, 1.3, WALL_CENTER * 2 - 2, true, false);
  pushBox(WALL_CENTER + WALL_T / 2 - 0.35, WALL_H + 0.65, 0, 0.7, 1.3, WALL_CENTER * 2 - 2, true, false);
  pushBox(-wingX, WALL_H + 0.65, WALL_CENTER + WALL_T / 2 - 0.35, wingW, 1.3, 0.7, true, false);
  pushBox(wingX, WALL_H + 0.65, WALL_CENTER + WALL_T / 2 - 0.35, wingW, 1.3, 0.7, true, false);

  // 4 Corner Watchtowers / Bastions
  const corners: [number, number][] = [
    [-WALL_CENTER, -WALL_CENTER],
    [WALL_CENTER, -WALL_CENTER],
    [-WALL_CENTER, WALL_CENTER],
    [WALL_CENTER, WALL_CENTER],
  ];
  for (const [cx, cz] of corners) {
    pushBox(cx, 6.2, cz, 5.8, 12.4, 5.8, true, false);
  }

  // East & West Staircases onto Ramparts
  for (const side of [-1, 1]) {
    const stairX = side * (WALL_CENTER - WALL_T / 2 - 1.5);
    ramps.push({
      minX: stairX - 1.4,
      maxX: stairX + 1.4,
      minZ: -2,
      maxZ: 14,
      startZ: 14,
      endZ: -2,
      startY: 0,
      endY: WALL_H,
    });
    // Top landing connecting staircase to rampart
    pushBox(stairX, WALL_H / 2, -4, 3.0, WALL_H, 4.0, true, true);
    pushBox(side * (WALL_CENTER - WALL_T / 2), WALL_H - 0.2, -4, 1.0, 0.4, 4.0, false, true);
  }

  // Central Royal Archives Keep (z = -18.5, stepped dais to y = 0.9)
  pushBox(0, 0.45, -16.8, 15.0, 0.9, 6.6, true, true);
  ramps.push({
    minX: -3.6,
    maxX: 3.6,
    minZ: -14.2,
    maxZ: -11.2,
    startZ: -11.2,
    endZ: -14.2,
    startY: 0,
    endY: 0.9,
  });
  // Main Keep stone hall behind dais
  pushBox(0, 5.6, -21.8, 14.5, 11.2, 6.8, true, false);
  // Keep veranda pillars
  for (const px of [-5.2, -2.5, 2.5, 5.2]) {
    pushBox(px, 3.3, -14.5, 0.85, 5.0, 0.85, true, false);
  }

  // Main Fort Deepstambh (stone lamp pillar at center z = 4)
  pushBox(0, 2.0, 4.0, 1.8, 4.0, 1.8, true, false);

  // Side Pavilions solid cores (positioned slightly behind their interact points)
  const pavilionCores: [number, number, number, number][] = [
    [-19.5, 10, 4.4, 4.4], // Training Ground (-16, 10)
    [19.5, 10, 4.4, 4.4],  // Mission Board (16, 10)
    [-21.5, -4, 4.4, 4.4], // Learning Hall (-18, -4)
    [21.5, -4, 4.4, 4.4],  // Victory Hall (18, -4)
    [16.5, -20.5, 4.6, 4.2], // Google Cloud Hall (14, -17)
    [-16.5, -20.5, 4.6, 4.2], // Innovation Lab (-14, -17)
    [-9.5, -10.0, 4.4, 4.2], // Document Vault (-9.5, -6.5)
    [9.5, -10.0, 4.4, 4.2], // Research Hall (9.5, -6.5)
    [-12.0, 23.5, 4.2, 4.0], // Council Hall (-9, 21)
    [12.0, 23.5, 4.2, 4.0], // Nazar Buruj / Royal Court (9, 21)
    [-21.5, 51, 4.2, 4.2], // Shantivan Mandapam (-18, 51)
  ];

  // Stone Bridge across Moat (z: 33..43, gentle arch to y = 0.45)
  ramps.push({
    minX: -5.0,
    maxX: 5.0,
    minZ: 33.0,
    maxZ: 38.0,
    startZ: 33.0,
    endZ: 38.0,
    startY: 0,
    endY: 0.45,
  });
  ramps.push({
    minX: -5.0,
    maxX: 5.0,
    minZ: 38.0,
    maxZ: 43.0,
    startZ: 38.0,
    endZ: 43.0,
    startY: 0.45,
    endY: 0,
  });
  // Bridge side parapets & Moat invisible edges outside bridge
  pushBox(-5.2, 0.75, 38.0, 0.6, 1.5, 10.2, true, false);
  pushBox(5.2, 0.75, 38.0, 0.6, 1.5, 10.2, true, false);
  pushBox(-25.5, 1.2, 38.0, 40.0, 2.4, 8.2, true, false);
  pushBox(25.5, 1.2, 38.0, 40.0, 2.4, 8.2, true, false);

  // Outer Peth Village huts & Stables colliders
  pushBox(16.0, 2.2, 54.0, 5.2, 4.4, 4.6, true, false);
  pushBox(16.5, 2.2, 64.0, 5.2, 4.4, 4.6, true, false);
  pushBox(-12.5, 2.2, 63.0, 5.2, 4.4, 4.6, true, false);
  // Royal Notice Board pedestal (courtyard inside Maha Dwar)
  pushBox(-5.5, 1.4, 24.5, 2.4, 2.8, 0.6, true, false);

  for (const [px, pz, pw, pd] of pavilionCores) {
    pushBox(px, 2.6, pz, pw, 5.2, pd, true, false);
  }

  function getGroundHeight(x: number, z: number, currentY: number) {
    let bestY = 0;

    for (const r of ramps) {
      if (x >= r.minX && x <= r.maxX && z >= r.minZ && z <= r.maxZ) {
        const t = THREE.MathUtils.clamp((z - r.startZ) / (r.endZ - r.startZ), 0, 1);
        const rampY = THREE.MathUtils.lerp(r.startY, r.endY, t);
        if (rampY <= currentY + 0.95 && rampY > bestY) {
          bestY = rampY;
        }
      }
    }

    for (const box of walkableBoxes) {
      if (x >= box.minX && x <= box.maxX && z >= box.minZ && z <= box.maxZ) {
        if (box.topY <= currentY + 0.72 && box.topY > bestY) {
          bestY = box.topY;
        }
      }
    }

    return bestY;
  }

  function resolveHorizontal(pos: THREE.Vector3, radius = 0.45, height = 1.75, gateOpen = true) {
    const playerMinY = pos.y + 0.44;
    const playerMaxY = pos.y + height;

    // Temporary closed Maha Dwar door barrier across gatehouse
    if (!gateOpen && playerMaxY > 0 && playerMinY < GATE_CLEAR_H) {
      if (Math.abs(pos.x) < GATE_HALF_W + radius && Math.abs(pos.z - WALL_CENTER) < 0.75 + radius) {
        pos.z = pos.z < WALL_CENTER ? WALL_CENTER - (0.75 + radius) : WALL_CENTER + (0.75 + radius);
      }
    }

    for (const box of solidBoxes) {
      if (playerMaxY <= box.minY || playerMinY >= box.maxY) continue;

      const cx = THREE.MathUtils.clamp(pos.x, box.minX, box.maxX);
      const cz = THREE.MathUtils.clamp(pos.z, box.minZ, box.maxZ);
      const dx = pos.x - cx;
      const dz = pos.z - cz;
      const distSq = dx * dx + dz * dz;

      if (distSq < radius * radius) {
        if (distSq > 1e-6) {
          const dist = Math.sqrt(distSq);
          const overlap = radius - dist;
          pos.x += (dx / dist) * overlap;
          pos.z += (dz / dist) * overlap;
        } else {
          const penL = Math.abs(pos.x - box.minX);
          const penR = Math.abs(box.maxX - pos.x);
          const penB = Math.abs(pos.z - box.minZ);
          const penF = Math.abs(box.maxZ - pos.z);
          const m = Math.min(penL, penR, penB, penF);
          if (m === penL) pos.x = box.minX - radius;
          else if (m === penR) pos.x = box.maxX + radius;
          else if (m === penB) pos.z = box.minZ - radius;
          else pos.z = box.maxZ + radius;
        }
      }
    }

    // Keep explorer safely within the Adityagad Citadel, Gupt Bhuyar & Peth Village valley
    pos.x = THREE.MathUtils.clamp(pos.x, -46, 46);
    pos.z = THREE.MathUtils.clamp(pos.z, -44, 72);
  }

  return {
    solidBoxes,
    walkableBoxes,
    ramps,
    getGroundHeight,
    resolveHorizontal,
  };
}
