import * as THREE from 'three';

function makeCanvas(size = 512) {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  return { canvas, ctx };
}

function finalizeTexture(
  canvas: HTMLCanvasElement,
  repeatX: number,
  repeatY: number,
  isColor: boolean
) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = 8;
  tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.needsUpdate = true;
  return tex;
}

// Deterministic pseudo-random helper for crisp procedural rock grain
function hash2(x: number, y: number) {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

export interface PBRTextureSet {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
}

export function createBasaltStoneTextures(repeatX = 4, repeatY = 2): PBRTextureSet {
  const size = 512;
  const { canvas: cDiff, ctx: ctxD } = makeCanvas(size);
  const { canvas: cBump, ctx: ctxB } = makeCanvas(size);
  const { canvas: cRough, ctx: ctxR } = makeCanvas(size);

  // Dark recessed lime-and-basalt mortar
  ctxD.fillStyle = '#25211f';
  ctxD.fillRect(0, 0, size, size);
  ctxB.fillStyle = '#181818';
  ctxB.fillRect(0, 0, size, size);
  ctxR.fillStyle = '#f2f2f2';
  ctxR.fillRect(0, 0, size, size);

  const rows = 8;
  const cols = 4;
  const rowH = size / rows;
  const colW = size / cols;

  for (let r = 0; r < rows; r++) {
    const offset = (r % 2) * (colW * 0.5);
    for (let c = -1; c <= cols; c++) {
      const jitterW = (hash2(c + 3, r + 9) - 0.5) * 6;
      const x = c * colW + offset + jitterW;
      const y = r * rowH;
      const w = colW - 5;
      const h = rowH - 5;

      const shade = 58 + Math.floor(hash2(r * 7, c * 13) * 26);
      const warm = Math.floor(hash2(c * 11, r * 5) * 10);

      // Stone block body
      ctxD.fillStyle = `rgb(${shade + 9 + warm}, ${shade + 4 + Math.floor(warm * 0.5)}, ${shade})`;
      ctxD.beginPath();
      ctxD.roundRect(x + 2.5, y + 2.5, w, h, 3);
      ctxD.fill();

      // Bump height per block
      const bVal = 165 + Math.floor(hash2(r, c) * 55);
      ctxB.fillStyle = `rgb(${bVal},${bVal},${bVal})`;
      ctxB.beginPath();
      ctxB.roundRect(x + 2.5, y + 2.5, w, h, 3);
      ctxB.fill();

      // Roughness variation per dressed stone
      const rVal = 195 + Math.floor(hash2(c * 3, r * 17) * 45);
      ctxR.fillStyle = `rgb(${rVal},${rVal},${rVal})`;
      ctxR.beginPath();
      ctxR.roundRect(x + 2.5, y + 2.5, w, h, 3);
      ctxR.fill();

      // Subtle bevel edge
      ctxD.fillStyle = 'rgba(255, 228, 190, 0.08)';
      ctxD.fillRect(x + 4, y + 3, w - 3, 3);
      ctxD.fillStyle = 'rgba(0, 0, 0, 0.25)';
      ctxD.fillRect(x + 4, y + h - 1, w - 3, 3);

      // Faint Sahyadri monsoon moss patches along horizontal joints
      if (hash2(r + 19, c + 31) > 0.7) {
        ctxD.fillStyle = 'rgba(65, 86, 44, 0.28)';
        ctxD.beginPath();
        ctxD.ellipse(x + w * 0.4, y + h, 18, 6, 0, 0, Math.PI * 2);
        ctxD.fill();
      }
    }
  }

  // Fine basalt mineral grain across diffuse + bump
  for (let i = 0; i < 6500; i++) {
    const nx = (i * 73 + Math.floor(hash2(i, 1) * 17)) % size;
    const ny = (i * 137 + Math.floor(hash2(2, i) * 19)) % size;
    const isLight = i % 3 === 0;
    ctxD.fillStyle = isLight ? 'rgba(220,205,180,0.06)' : 'rgba(10,8,7,0.14)';
    ctxD.fillRect(nx, ny, 2, 2);
    ctxB.fillStyle = isLight ? 'rgba(255,255,255,0.10)' : 'rgba(0,0,0,0.14)';
    ctxB.fillRect(nx, ny, 2, 2);
  }

  return {
    map: finalizeTexture(cDiff, repeatX, repeatY, true),
    bumpMap: finalizeTexture(cBump, repeatX, repeatY, false),
    roughnessMap: finalizeTexture(cRough, repeatX, repeatY, false),
  };
}

export function createFlagstoneTextures(repeatX = 14, repeatY = 14): PBRTextureSet {
  const size = 512;
  const { canvas: cDiff, ctx: ctxD } = makeCanvas(size);
  const { canvas: cBump, ctx: ctxB } = makeCanvas(size);
  const { canvas: cRough, ctx: ctxR } = makeCanvas(size);

  // Packed red-brown laterite earth seams
  ctxD.fillStyle = '#332822';
  ctxD.fillRect(0, 0, size, size);
  ctxB.fillStyle = '#202020';
  ctxB.fillRect(0, 0, size, size);
  ctxR.fillStyle = '#f5f5f5';
  ctxR.fillRect(0, 0, size, size);

  const grid = 8;
  const cell = size / grid;
  for (let r = 0; r < grid; r++) {
    for (let c = 0; c < grid; c++) {
      const jx = (hash2(r * 5, c * 9) - 0.5) * 4;
      const jy = (hash2(r * 7, c * 3) - 0.5) * 4;
      const x = c * cell + 3 + jx;
      const y = r * cell + 3 + jy;
      const w = cell - 6.5;
      const h = cell - 6.5;
      const base = 74 + Math.floor(hash2(r * 11, c * 17) * 28);
      const warm = Math.floor(hash2(r + 2, c + 4) * 12);

      ctxD.fillStyle = `rgb(${base + 12 + warm}, ${base + 6 + Math.floor(warm * 0.5)}, ${base - 2})`;
      ctxD.beginPath();
      ctxD.roundRect(x, y, w, h, 6);
      ctxD.fill();

      // Worn slab sheen slightly lower roughness on slab center
      const rVal = 170 + Math.floor(hash2(r, c) * 45);
      ctxR.fillStyle = `rgb(${rVal},${rVal},${rVal})`;
      ctxR.beginPath();
      ctxR.roundRect(x, y, w, h, 6);
      ctxR.fill();

      const bVal = 175 + Math.floor(hash2(c, r) * 50);
      ctxB.fillStyle = `rgb(${bVal},${bVal},${bVal})`;
      ctxB.beginPath();
      ctxB.roundRect(x, y, w, h, 6);
      ctxB.fill();

      ctxD.strokeStyle = 'rgba(255, 224, 178, 0.08)';
      ctxD.lineWidth = 1.5;
      ctxD.stroke();
    }
  }

  // Grit speckle
  for (let i = 0; i < 3200; i++) {
    const nx = (i * 89) % size;
    const ny = (i * 149) % size;
    ctxD.fillStyle = i % 2 === 0 ? 'rgba(0,0,0,0.08)' : 'rgba(255,240,210,0.05)';
    ctxD.fillRect(nx, ny, 2, 2);
  }

  return {
    map: finalizeTexture(cDiff, repeatX, repeatY, true),
    bumpMap: finalizeTexture(cBump, repeatX, repeatY, false),
    roughnessMap: finalizeTexture(cRough, repeatX, repeatY, false),
  };
}

export function createTeakWoodTextures(repeatX = 2, repeatY = 2): PBRTextureSet {
  const size = 512;
  const { canvas: cDiff, ctx: ctxD } = makeCanvas(size);
  const { canvas: cBump, ctx: ctxB } = makeCanvas(size);
  const { canvas: cRough, ctx: ctxR } = makeCanvas(size);

  ctxD.fillStyle = '#3a2212';
  ctxD.fillRect(0, 0, size, size);
  ctxB.fillStyle = '#404040';
  ctxB.fillRect(0, 0, size, size);
  ctxR.fillStyle = '#b8b8b8';
  ctxR.fillRect(0, 0, size, size);

  const planks = 6;
  const plankW = size / planks;
  for (let i = 0; i < planks; i++) {
    const shade = 64 + Math.floor(hash2(i, 9) * 20);
    ctxD.fillStyle = `rgb(${shade + 26}, ${shade}, ${shade - 20})`;
    ctxD.fillRect(i * plankW + 2, 0, plankW - 4, size);

    ctxB.fillStyle = '#b8b8b8';
    ctxB.fillRect(i * plankW + 2, 0, plankW - 4, size);

    // Organic longitudinal teak wood grain fibers
    for (let g = 0; g < 22; g++) {
      const gx = i * plankW + 5 + hash2(i, g) * (plankW - 10);
      ctxD.fillStyle = g % 2 === 0 ? 'rgba(20,10,4,0.22)' : 'rgba(180,120,70,0.09)';
      ctxD.fillRect(gx, 0, 1.5, size);
      ctxB.fillStyle = g % 2 === 0 ? 'rgba(60,60,60,0.35)' : 'rgba(235,235,235,0.25)';
      ctxB.fillRect(gx, 0, 1.5, size);
    }

    // Iron stud bolts at top/bottom rails
    for (const ry of [48, size - 48]) {
      ctxD.fillStyle = '#1f2124';
      ctxD.beginPath();
      ctxD.arc(i * plankW + plankW / 2, ry, 5, 0, Math.PI * 2);
      ctxD.fill();
      ctxB.fillStyle = '#ffffff';
      ctxB.beginPath();
      ctxB.arc(i * plankW + plankW / 2, ry, 5, 0, Math.PI * 2);
      ctxB.fill();
      ctxR.fillStyle = '#555555';
      ctxR.beginPath();
      ctxR.arc(i * plankW + plankW / 2, ry, 5, 0, Math.PI * 2);
      ctxR.fill();
    }
  }

  return {
    map: finalizeTexture(cDiff, repeatX, repeatY, true),
    bumpMap: finalizeTexture(cBump, repeatX, repeatY, false),
    roughnessMap: finalizeTexture(cRough, repeatX, repeatY, false),
  };
}

export function createSahyadriTerrainTextures(repeatX = 24, repeatY = 24): PBRTextureSet {
  const size = 512;
  const { canvas: cDiff, ctx: ctxD } = makeCanvas(size);
  const { canvas: cBump, ctx: ctxB } = makeCanvas(size);
  const { canvas: cRough, ctx: ctxR } = makeCanvas(size);

  ctxD.fillStyle = '#334526';
  ctxD.fillRect(0, 0, size, size);
  ctxB.fillStyle = '#808080';
  ctxB.fillRect(0, 0, size, size);
  ctxR.fillStyle = '#e5e5e5';
  ctxR.fillRect(0, 0, size, size);

  // Mottled grass blades, red laterite earth patches & basalt pebbles
  for (let i = 0; i < 6000; i++) {
    const x = (i * 53 + Math.floor(hash2(i, 3) * 13)) % size;
    const y = (i * 97 + Math.floor(hash2(5, i) * 17)) % size;
    const p = hash2(x, y);
    if (p > 0.85) {
      ctxD.fillStyle = '#5a4632'; // Red Sahyadri soil / scree
      ctxD.fillRect(x, y, 4, 4);
    } else if (p > 0.5) {
      ctxD.fillStyle = '#40562f';
      ctxD.fillRect(x, y, 2, 5);
    } else {
      ctxD.fillStyle = '#28381e';
      ctxD.fillRect(x, y, 2, 4);
    }
    ctxB.fillStyle = p > 0.5 ? 'rgba(220,220,220,0.35)' : 'rgba(60,60,60,0.35)';
    ctxB.fillRect(x, y, 3, 3);
  }

  return {
    map: finalizeTexture(cDiff, repeatX, repeatY, true),
    bumpMap: finalizeTexture(cBump, repeatX, repeatY, false),
    roughnessMap: finalizeTexture(cRough, repeatX, repeatY, false),
  };
}

export function createWovenClothTexture(baseHex: string, goldTrim = false) {
  const size = 256;
  const { canvas, ctx } = makeCanvas(size);
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, size, size);

  // Subtle diagonal twill linen/silk weave
  for (let y = 0; y < size; y += 3) {
    for (let x = 0; x < size; x += 3) {
      const diag = (x + y) % 6 === 0;
      ctx.fillStyle = diag ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.07)';
      ctx.fillRect(x, y, 2, 2);
    }
  }

  if (goldTrim) {
    ctx.fillStyle = '#d4a84f';
    ctx.fillRect(0, 0, size, 12);
    ctx.fillRect(0, size - 12, size, 12);
  }

  return finalizeTexture(canvas, 1, 1, true);
}

// Keep backwards-compatible exports in case referenced elsewhere
export function createBasaltStoneTexture(repeatX = 4, repeatY = 2) {
  return createBasaltStoneTextures(repeatX, repeatY).map;
}
export function createFlagstoneTexture(repeatX = 14, repeatY = 14) {
  return createFlagstoneTextures(repeatX, repeatY).map;
}
export function createTeakWoodTexture(repeatX = 2, repeatY = 2) {
  return createTeakWoodTextures(repeatX, repeatY).map;
}
export function createSahyadriTerrainTexture(repeatX = 24, repeatY = 24) {
  return createSahyadriTerrainTextures(repeatX, repeatY).map;
}
