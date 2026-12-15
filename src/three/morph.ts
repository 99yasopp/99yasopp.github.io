import * as THREE from 'three';
import type { ShapeId } from '../config';

/**
 * One geometry with three morph targets (cube, ring, twisted torus) and the
 * icosphere itself as the base: the object is always the same mesh.
 */

const CUBE = 0.8;
/** Softness of the cube's corners: higher = closer to a hard cube. */
const CUBE_P = 5;

function mapShape(d: THREE.Vector3, shape: ShapeId): THREE.Vector3 {
  if (shape === 'sphere') return d.clone();

  if (shape === 'cube') {
    // Rounded cube (superellipsoid). A hard cube makes triangles that span two
    // faces, which reads as a crumpled box once the sphere morphs into it.
    const len = d.length() || 1;
    const x = Math.abs(d.x / len);
    const y = Math.abs(d.y / len);
    const z = Math.abs(d.z / len);
    const m = 1 / Math.pow(x ** CUBE_P + y ** CUBE_P + z ** CUBE_P, 1 / CUBE_P);
    return d.clone().multiplyScalar(m * CUBE);
  }

  if (shape === 'ring') {
    // Keep the ring facing the camera (XY plane). The pole of the sphere
    // becomes the inner rim, so use a linear map to keep that fan tight.
    const u = Math.atan2(d.y, d.x);
    const v = Math.PI * THREE.MathUtils.clamp(d.z, -1, 1);
    const R = 0.64;
    const r = 0.4;
    const rr = R + r * Math.cos(v);
    return new THREE.Vector3(rr * Math.cos(u), rr * Math.sin(u), r * Math.sin(v)).multiplyScalar(
      1.05,
    );
  }

  // Twisted rounded cube: a clean ribbon-like shape without the self-folding
  // that a sphere-to-torus morph produces.
  const q = mapShape(d, 'cube').multiplyScalar(1 / CUBE);
  const a = 1.5 * q.z;
  const cos = Math.cos(a);
  const sin = Math.sin(a);
  return new THREE.Vector3(
    (q.x * cos - q.y * sin) * CUBE,
    (q.x * sin + q.y * cos) * CUBE * 0.78,
    q.z * CUBE,
  );
}

const TARGETS: Exclude<ShapeId, 'sphere'>[] = ['cube', 'ring', 'knot'];

/** Smooth normals across shared vertices of the non-indexed icosphere. */
function smoothNormals(positions: Float32Array) {
  const count = positions.length / 3;
  const keys: string[] = new Array(count);
  const sums = new Map<string, [number, number, number]>();
  const keyOf = (i: number) =>
    `${positions[i * 3].toFixed(4)},${positions[i * 3 + 1].toFixed(4)},${positions[i * 3 + 2].toFixed(4)}`;

  for (let t = 0; t < count; t += 3) {
    const a = t * 3;
    const b = a + 3;
    const c = a + 6;
    const ux = positions[b] - positions[a];
    const uy = positions[b + 1] - positions[a + 1];
    const uz = positions[b + 2] - positions[a + 2];
    const vx = positions[c] - positions[a];
    const vy = positions[c + 1] - positions[a + 1];
    const vz = positions[c + 2] - positions[a + 2];
    let nx = uy * vz - uz * vy;
    let ny = uz * vx - ux * vz;
    let nz = ux * vy - uy * vx;
    const len = Math.hypot(nx, ny, nz) || 1;
    nx /= len;
    ny /= len;
    nz /= len;
    for (let k = 0; k < 3; k++) {
      const i = t + k;
      const key = keyOf(i);
      keys[i] = key;
      const sum = sums.get(key) ?? [0, 0, 0];
      sum[0] += nx;
      sum[1] += ny;
      sum[2] += nz;
      sums.set(key, sum);
    }
  }

  const normals = new Float32Array(positions.length);
  for (let i = 0; i < count; i++) {
    const sum = sums.get(keys[i]) ?? [0, 1, 0];
    const len = Math.hypot(sum[0], sum[1], sum[2]) || 1;
    normals[i * 3] = sum[0] / len;
    normals[i * 3 + 1] = sum[1] / len;
    normals[i * 3 + 2] = sum[2] / len;
  }
  return normals;
}

export function createObjectGeometry(detail: number) {
  const base = new THREE.IcosahedronGeometry(1, detail);
  const pos = base.attributes.position;
  const v = new THREE.Vector3();
  const positions: THREE.BufferAttribute[] = [];
  const normals: THREE.BufferAttribute[] = [];

  for (const shape of TARGETS) {
    const arr = new Float32Array(pos.count * 3);
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i);
      const p = mapShape(v, shape);
      arr[i * 3] = p.x;
      arr[i * 3 + 1] = p.y;
      arr[i * 3 + 2] = p.z;
    }
    const target = new THREE.BufferGeometry();
    target.setAttribute('position', new THREE.BufferAttribute(arr, 3));
    target.setAttribute('normal', new THREE.BufferAttribute(smoothNormals(arr), 3));
    positions.push(target.attributes.position as THREE.BufferAttribute);
    normals.push(target.attributes.normal as THREE.BufferAttribute);
  }

  base.morphAttributes.position = positions;
  base.morphAttributes.normal = normals;
  base.morphTargetsRelative = false;
  return base;
}

export function shapeWeights(shape: ShapeId): [number, number, number] {
  return [
    shape === 'cube' ? 1 : 0,
    shape === 'ring' ? 1 : 0,
    shape === 'knot' ? 1 : 0,
  ];
}
