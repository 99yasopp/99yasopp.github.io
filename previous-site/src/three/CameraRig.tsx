import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import gsap from 'gsap';
import { CAM, LOOK } from '../config';
import { cameraT } from '../lib/scroll';
import { useStore } from '../store';

const START = new THREE.Vector3(0, 28, 74);
const START_LOOK = new THREE.Vector3(0, 2, -18);

export function CameraRig() {
  const camera = useThree((s) => s.camera);
  const reduced = useStore((s) => s.reduced);
  const loaded = useStore((s) => s.isLoaded);

  const positionCurve = useMemo(
    () => new THREE.CatmullRomCurve3(CAM.map((p) => new THREE.Vector3(...p)), false, 'catmullrom', 0.4),
    [],
  );
  const lookCurve = useMemo(
    () => new THREE.CatmullRomCurve3(LOOK.map((p) => new THREE.Vector3(...p)), false, 'catmullrom', 0.4),
    [],
  );

  const t = useRef(0);
  const intro = useRef(0);
  const pos = useMemo(() => new THREE.Vector3(), []);
  const look = useMemo(() => new THREE.Vector3(), []);
  const target = useMemo(() => new THREE.Vector3(), []);

  useEffect(() => {
    if (!loaded) return;
    const tween = gsap.to(intro, {
      current: 1,
      duration: reduced ? 0.5 : 2.6,
      ease: 'power2.inOut',
    });
    return () => {
      tween.kill();
    };
  }, [loaded, reduced]);

  useFrame((state, delta) => {
    const progress = useStore.getState().progress;
    t.current = THREE.MathUtils.damp(t.current, cameraT(progress), 4.5, Math.min(delta, 0.1));

    positionCurve.getPoint(t.current, pos);
    lookCurve.getPoint(t.current, look);

    if (intro.current < 1) {
      pos.lerpVectors(START, pos, intro.current);
      look.lerpVectors(START_LOOK, look, intro.current);
    }

    const k = reduced ? 0 : 1;
    pos.x += state.pointer.x * (0.9 * k);
    pos.y += state.pointer.y * (0.45 * k);
    pos.x += Math.sin(state.clock.elapsedTime * 0.22) * 0.3 * k;
    pos.y += Math.cos(state.clock.elapsedTime * 0.17) * 0.16 * k;

    camera.position.copy(pos);
    target.copy(look);
    target.x += state.pointer.x * 0.5 * k;
    target.y += state.pointer.y * 0.25 * k;
    camera.lookAt(target);
  });

  return null;
}
