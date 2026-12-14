import { ContactShadows } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { Suspense, lazy, useRef } from 'react';
import * as THREE from 'three';
import { useReducedMotion } from '../hooks';
import { useStore } from '../store';
import { Desk } from './Desk';
import { Rig } from './Rig';
import { Room } from './Room';
import { Laptop } from './objects/Laptop';
import { Monitor } from './objects/Monitor';
import { Mug } from './objects/Mug';
import { Notebook } from './objects/Notebook';
import { Phone } from './objects/Phone';
import { Frame, Keyboard, Lamp, LedStrip, Mouse, Plant } from './objects/Props';
import { Shelf } from './objects/Shelf';
import { WindowObject } from './objects/Window';
import { palette } from './palette';

const Effects = lazy(() => import('./Effects'));

export function Scene() {
  const theme = useStore((s) => s.theme);
  const quality = useStore((s) => s.quality);
  const section = useStore((s) => s.section);
  const open = useStore((s) => s.open);
  const setReady = useStore((s) => s.setReady);
  const reduce = useReducedMotion();
  const p = palette(theme);

  const ambient = useRef<THREE.AmbientLight>(null);
  const dir = useRef<THREE.DirectionalLight>(null);
  const dim = useRef(1);
  const firstFrame = useRef(false);
  const bg = theme === 'night' ? '#05080d' : '#dfe7f0';

  useFrame((_, delta) => {
    if (!firstFrame.current) {
      firstFrame.current = true;
      setReady(true);
    }
    // Non-active objects recede when a section is open: the room itself dims.
    const target = section ? 0.62 : 1;
    dim.current += (target - dim.current) * (1 - Math.pow(0.02, delta));
    if (ambient.current) ambient.current.intensity = p.ambient * dim.current;
    if (dir.current) dir.current.intensity = (theme === 'night' ? 0.34 : 0.85) * dim.current;
  });

  return (
    <>
      <color attach="background" args={[bg]} />
      <fog attach="fog" args={[bg, 7.5, 19]} />

      <ambientLight ref={ambient} intensity={p.ambient} />
      <directionalLight ref={dir} position={[2.6, 3.4, 1.8]} intensity={0.34} color={p.sun} />
      <pointLight position={[0, 1.32, 0.14]} color="#6ea8ff" intensity={theme === 'night' ? 2.4 : 0.5} distance={3} decay={2} />
      <pointLight position={[-1.9, 1.35, -0.1]} color={p.accent} intensity={0.75} distance={3.2} decay={2} />

      <group onClick={() => open(null)}>
        <Room />
        <Desk />
      </group>

      <Monitor />
      <Keyboard />
      <Mouse />
      <Notebook />
      <Laptop />
      <Phone />
      <Mug />
      <Lamp />
      <Plant />
      <LedStrip />
      <Frame />
      <WindowObject />
      <Shelf />

      {quality === 'high' && (
        <ContactShadows
          position={[0, 0.762, 0]}
          scale={3.4}
          resolution={512}
          blur={2.6}
          opacity={0.42}
          far={0.45}
          frames={1}
          color="#000000"
        />
      )}

      <Rig />
      {quality === 'high' && !reduce && (
        <Suspense fallback={null}>
          <Effects />
        </Suspense>
      )}
    </>
  );
}
