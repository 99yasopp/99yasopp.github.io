import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import { CAMERA_Z } from '../config';
import { useStore } from '../store';
import { Env } from './Env';
import { ObjectRig } from './ObjectRig';

/**
 * The only Canvas. Fixed full-screen behind the page, transparent so the CSS
 * gradient shows through, decorative and pointer-free.
 */
export default function Scene() {
  const theme = useStore((s) => s.theme);

  return (
    <div className="scene" aria-hidden="true">
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0, CAMERA_Z], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        onCreated={({ gl }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.05;
        }}
      >
        <Env theme={theme} />
        <ObjectRig />
      </Canvas>
    </div>
  );
}
