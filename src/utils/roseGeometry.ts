import * as THREE from 'three';

/**
 * Generates a photorealistic English / Damask ROSE petal BufferGeometry:
 * - Narrow attachment claw at base (v = 0)
 * - Lush broad rounded upper fan (NO pointed lotus tip!)
 * - Concave inner bowl cupping tightly around the spiral rose heart
 * - Smooth rolled reflexed upper margin catching warm champagne rim light
 */
export function createRosePetalGeometry(
  detail: 'high' | 'medium' = 'high',
  curlAmount = 0.28,
): THREE.BufferGeometry {
  const segU = detail === 'high' ? 18 : 12;
  const segV = detail === 'high' ? 18 : 12;

  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let iv = 0; iv <= segV; iv++) {
    const v = iv / segV; // 0 = base attachment claw, 1 = smooth rounded outer edge

    // Smooth, continuous obovate English-rose fan profile (zero notches, zero sharp points)
    const widthProfile = Math.pow(Math.sin(Math.min(1, v * 0.94 + 0.03) * Math.PI), 0.56);
    const width = 0.09 + widthProfile * 0.44 * (0.78 + 0.22 * v);

    for (let iu = 0; iu <= segU; iu++) {
      const u = iu / segU; // 0..1 across petal width
      const s = (u - 0.5) * 2; // -1..1 symmetric

      const x = s * width;

      // Smoothly convex rounded dome top across every row (never dips at center!)
      const crownRound = s * s * 0.065 * Math.pow(v, 1.5);
      const y = v * 0.88 - crownRound;

      // Deep velvety bowl cup hugging the rose spiral heart
      const cupDepth = Math.sin(v * Math.PI) * (1 - s * s * 0.72) * 0.19;
      const sideCurl = -s * s * 0.09 * Math.sin(v * Math.PI * 0.9);

      // Silky outward reflex curl along upper petal rim catching warm champagne light
      const upperT = Math.max(0, (v - 0.48) / 0.52);
      const reflex = -Math.pow(upperT, 1.85) * curlAmount * (0.85 + 0.15 * (1 - s * s));

      const z = cupDepth + sideCurl + reflex;

      positions.push(x, y, z);
      uvs.push(u, v);
    }
  }

  for (let iv = 0; iv < segV; iv++) {
    for (let iu = 0; iu < segU; iu++) {
      const a = iv * (segU + 1) + iu;
      const b = a + 1;
      const c = a + (segU + 1);
      const d = c + 1;
      indices.push(a, b, d);
      indices.push(a, d, c);
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

/**
 * Lighter sculpted floating/heart petal geometry for high-count InstancedMesh rendering.
 */
export function createLoosePetalGeometry(): THREE.BufferGeometry {
  return createRosePetalGeometry('medium', 0.22);
}

/**
 * Pointed tapered green sepal wrapping beneath the rose bloom.
 */
export function createSepalGeometry(): THREE.BufferGeometry {
  const segU = 6;
  const segV = 10;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let iv = 0; iv <= segV; iv++) {
    const v = iv / segV;
    const width = Math.sin(Math.pow(v, 0.55) * Math.PI) * 0.14 * (1 - v * 0.55);
    for (let iu = 0; iu <= segU; iu++) {
      const u = iu / segU;
      const s = (u - 0.5) * 2;
      const x = s * width;
      const y = -v * 0.62;
      const z = Math.sin(v * Math.PI * 0.9) * 0.18 + (1 - s * s) * 0.03 - Math.pow(v, 2) * 0.22;
      positions.push(x, y, z);
      uvs.push(u, v);
    }
  }

  for (let iv = 0; iv < segV; iv++) {
    for (let iu = 0; iu < segU; iu++) {
      const a = iv * (segU + 1) + iu;
      const b = a + 1;
      const c = a + (segU + 1);
      const d = c + 1;
      indices.push(a, c, d);
      indices.push(a, d, b);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Serrated botanical rose leaflet geometry with natural arch & center crease.
 */
export function createRoseLeafGeometry(): THREE.BufferGeometry {
  const segU = 8;
  const segV = 12;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let iv = 0; iv <= segV; iv++) {
    const v = iv / segV;
    const baseWidth = Math.sin(Math.pow(v, 0.7) * Math.PI) * 0.24;
    const tooth = v > 0.12 && v < 0.94 ? (iv % 2 === 0 ? 1.07 : 0.94) : 1;
    const width = baseWidth * tooth;

    for (let iu = 0; iu <= segU; iu++) {
      const u = iu / segU;
      const s = (u - 0.5) * 2;
      const x = s * width;
      const y = v * 0.72;
      const arch = -Math.pow(v, 1.55) * 0.16;
      const crease = Math.abs(s) * 0.045 * Math.sin(v * Math.PI);
      const z = arch + crease;
      positions.push(x, y, z);
      uvs.push(u, v);
    }
  }

  for (let iv = 0; iv < segV; iv++) {
    for (let iu = 0; iu < segU; iu++) {
      const a = iv * (segU + 1) + iu;
      const b = a + 1;
      const c = a + (segU + 1);
      const d = c + 1;
      indices.push(a, b, d);
      indices.push(a, d, c);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Generates volumetric 3D heart target coordinates so hundreds of instanced
 * rose petals gracefully converge into a sculptural floral heart in Scene 07.
 */
export function createHeartTargetPositions(count: number): {
  positions: Float32Array;
  rotations: Float32Array;
  scales: Float32Array;
  colorMix: Float32Array;
} {
  const positions = new Float32Array(count * 3);
  const rotations = new Float32Array(count * 3);
  const scales = new Float32Array(count);
  const colorMix = new Float32Array(count);

  const golden = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < count; i++) {
    const r1 = Math.abs(Math.sin((i + 1) * 12.9898) * 43758.5453) % 1;
    const r2 = Math.abs(Math.sin((i + 1) * 78.233) * 24634.6345) % 1;
    const r3 = Math.abs(Math.sin((i + 1) * 39.425) * 17931.7131) % 1;

    const t = i * golden * 2.75 + r1 * 0.14;
    const shell = 0.56 + Math.pow(r2, 0.55) * 0.45;

    const hx = 16 * Math.pow(Math.sin(t), 3);
    const hy = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);

    const scaleFactor = 0.105 * shell;
    const x = hx * scaleFactor;
    const y = (hy + 1.8) * scaleFactor;

    const rimFactor = Math.max(0.15, 1 - Math.abs(shell - 0.85) * 1.4);
    const z = (r3 - 0.5) * 1.1 * rimFactor;

    positions[i * 3] = x;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = z;

    rotations[i * 3] = (r1 - 0.5) * 1.4;
    rotations[i * 3 + 1] = (r2 - 0.5) * 1.6;
    rotations[i * 3 + 2] = t + (r3 - 0.5) * 1.0;

    scales[i] = 0.18 + r2 * 0.22;
    colorMix[i] = r3;
  }

  return { positions, rotations, scales, colorMix };
}
