import { Environment, Lightformer } from '@react-three/drei';
import type { ThemeName } from '../config';

/** One light setup plus a procedural environment — no external HDRIs. */
export function Env({ theme }: { theme: ThemeName }) {
  const light = theme === 'light';
  return (
    <>
      <ambientLight intensity={light ? 0.85 : 0.45} />
      <directionalLight position={[4, 6, 3]} intensity={light ? 2.4 : 1.7} />
      <Environment key={theme} resolution={64} frames={1}>
        <Lightformer
          form="rect"
          intensity={light ? 3 : 2.2}
          position={[3, 2, 3]}
          rotation={[-0.3, 0.5, 0]}
          scale={[4, 3, 1]}
          color={light ? '#fff4e4' : '#bdf6ff'}
        />
        <Lightformer
          form="rect"
          intensity={light ? 1.5 : 1.8}
          position={[-4, 1, 2]}
          rotation={[0, -0.6, 0]}
          scale={[3, 3, 1]}
          color={light ? '#d6ecf8' : '#ff5fa2'}
        />
        <Lightformer
          form="ring"
          intensity={light ? 1.2 : 1.5}
          position={[0, 3.4, -2]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={2.2}
          color={light ? '#f8e2c8' : '#4a5f9a'}
        />
      </Environment>
    </>
  );
}
