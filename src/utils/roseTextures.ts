import * as THREE from 'three';

interface TextureCache {
  petalBump: THREE.CanvasTexture;
  petalRoughness: THREE.CanvasTexture;
  leafColor: THREE.CanvasTexture;
  leafBump: THREE.CanvasTexture;
  glowSprite: THREE.CanvasTexture;
  butterflyWing: THREE.CanvasTexture;
}

let cachedTextures: TextureCache | null = null;

function buildPetalBump(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, size, size);

  // Subtle velvet cellular grain
  const img = ctx.getImageData(0, 0, size, size);
  for (let i = 0; i < img.data.length; i += 4) {
    const noise = ((Math.sin(i * 0.017) * 43758.5453) % 1) * 14;
    const val = Math.max(0, Math.min(255, 128 + noise - 7));
    img.data[i] = val;
    img.data[i + 1] = val;
    img.data[i + 2] = val;
    img.data[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);

  // Delicate fanning petal veins originating from the base center
  ctx.strokeStyle = 'rgba(205, 205, 205, 0.34)';
  ctx.lineWidth = 1.6;
  for (let i = -9; i <= 9; i++) {
    const spread = i / 9;
    ctx.beginPath();
    ctx.moveTo(size * 0.5 + spread * 14, size * 0.98);
    ctx.bezierCurveTo(
      size * 0.5 + spread * 46,
      size * 0.65,
      size * 0.5 + spread * 98,
      size * 0.32,
      size * 0.5 + spread * 124,
      size * 0.02,
    );
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

function buildPetalRoughness(): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createLinearGradient(0, size, 0, 0);
  grad.addColorStop(0, '#c8c8c8'); // slightly glossier base
  grad.addColorStop(0.55, '#dcdcdc'); // soft velvet mid-petal
  grad.addColorStop(1, '#9e9e9e'); // subtle satin margin catching rim light
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

function buildLeafColor(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createLinearGradient(0, size, 0, 0);
  grad.addColorStop(0, '#102216');
  grad.addColorStop(0.5, '#1d3b26');
  grad.addColorStop(1, '#2a5233');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Midrib
  ctx.strokeStyle = 'rgba(72, 118, 78, 0.7)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(size * 0.5, size);
  ctx.lineTo(size * 0.5, 0);
  ctx.stroke();

  // Lateral feathered veins
  ctx.strokeStyle = 'rgba(72, 118, 78, 0.42)';
  ctx.lineWidth = 1.6;
  for (let i = 1; i <= 7; i++) {
    const y = size * (1 - i / 8.5);
    ctx.beginPath();
    ctx.moveTo(size * 0.5, y);
    ctx.quadraticCurveTo(size * 0.3, y - 16, size * 0.08, y - 34);
    ctx.moveTo(size * 0.5, y);
    ctx.quadraticCurveTo(size * 0.7, y - 16, size * 0.92, y - 34);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function buildLeafBump(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#787878';
  ctx.fillRect(0, 0, size, size);

  ctx.strokeStyle = '#c8c8c8';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(size * 0.5, size);
  ctx.lineTo(size * 0.5, 0);
  ctx.stroke();

  ctx.lineWidth = 2;
  for (let i = 1; i <= 7; i++) {
    const y = size * (1 - i / 8.5);
    ctx.beginPath();
    ctx.moveTo(size * 0.5, y);
    ctx.quadraticCurveTo(size * 0.3, y - 16, size * 0.08, y - 34);
    ctx.moveTo(size * 0.5, y);
    ctx.quadraticCurveTo(size * 0.7, y - 16, size * 0.92, y - 34);
    ctx.stroke();
  }

  return new THREE.CanvasTexture(canvas);
}

function buildGlowSprite(): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, 'rgba(255, 245, 232, 1)');
  grad.addColorStop(0.28, 'rgba(212, 180, 131, 0.72)');
  grad.addColorStop(0.62, 'rgba(166, 25, 60, 0.22)');
  grad.addColorStop(1, 'rgba(8, 6, 9, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function buildButterflyWing(): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createRadialGradient(size * 0.25, size * 0.55, 6, size * 0.55, size * 0.45, size * 0.65);
  grad.addColorStop(0, '#FFF5E8');
  grad.addColorStop(0.42, '#E8CFA6');
  grad.addColorStop(0.75, '#E8B4C2');
  grad.addColorStop(1, 'rgba(212, 180, 131, 0.08)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Subtle gold edge shimmer
  ctx.strokeStyle = 'rgba(255, 245, 232, 0.65)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(size * 0.45, size * 0.45, size * 0.34, -0.8, 1.4);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function getRoseTextures(): TextureCache {
  if (!cachedTextures) {
    cachedTextures = {
      petalBump: buildPetalBump(),
      petalRoughness: buildPetalRoughness(),
      leafColor: buildLeafColor(),
      leafBump: buildLeafBump(),
      glowSprite: buildGlowSprite(),
      butterflyWing: buildButterflyWing(),
    };
  }
  return cachedTextures;
}

export function disposeRoseTextures(): void {
  if (!cachedTextures) return;
  cachedTextures.petalBump.dispose();
  cachedTextures.petalRoughness.dispose();
  cachedTextures.leafColor.dispose();
  cachedTextures.leafBump.dispose();
  cachedTextures.glowSprite.dispose();
  cachedTextures.butterflyWing.dispose();
  cachedTextures = null;
}
