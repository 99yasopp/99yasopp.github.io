import { Html } from '@react-three/drei';
import { useEffect, useMemo } from 'react';
import { ANCHOR, MODELS } from '../../config';
import { useStore } from '../../store';
import { palette } from '../palette';
import { sky } from '../textures';
import { ModelSlot } from './_model';

/** Day/night switch. Not a section: it changes the room, not the camera. */
export function WindowObject() {
  const theme = useStore((s) => s.theme);
  const toggleTheme = useStore((s) => s.toggleTheme);
  const hover = useStore((s) => s.hover);
  const hovered = useStore((s) => s.hovered === 'window');
  const p = palette(theme);
  const tex = useMemo(() => sky(p, theme), [p, theme]);
  useEffect(() => () => tex.dispose(), [tex]);

  if (MODELS.window) {
    return (
      <group position={ANCHOR.window}>
        <ModelSlot src={MODELS.window} />
      </group>
    );
  }

  return (
    <group
      position={ANCHOR.window}
      onPointerOver={(e) => {
        e.stopPropagation();
        hover('window');
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        hover(null);
        document.body.style.cursor = '';
      }}
      onClick={(e) => {
        e.stopPropagation();
        toggleTheme();
      }}
    >
      {[
        { pos: [0, 0.4, 0], size: [0.8, 0.045, 0.07] },
        { pos: [0, -0.4, 0], size: [0.8, 0.045, 0.07] },
        { pos: [-0.38, 0, 0], size: [0.045, 0.845, 0.07] },
        { pos: [0.38, 0, 0], size: [0.045, 0.845, 0.07] },
        { pos: [0, 0, 0.012], size: [0.022, 0.8, 0.03] },
      ].map((bar, i) => (
        <mesh key={i} position={bar.pos as [number, number, number]} castShadow>
          <boxGeometry args={bar.size as [number, number, number]} />
          <meshStandardMaterial color={p.metal} roughness={0.55} metalness={0.3} />
        </mesh>
      ))}

      <mesh position={[0, 0, 0.005]}>
        <planeGeometry args={[0.72, 0.79]} />
        <meshBasicMaterial map={tex} toneMapped={false} />
      </mesh>

      <mesh position={[0, -0.43, 0.05]} receiveShadow>
        <boxGeometry args={[0.88, 0.03, 0.14]} />
        <meshStandardMaterial color={p.deskEdge} roughness={0.7} />
      </mesh>

      {hovered && (
        <Html
          position={[0, 0.5, 0.05]}
          center
          distanceFactor={2.4}
          zIndexRange={[20, 0]}
          style={{ pointerEvents: 'none', userSelect: 'none' }}
        >
          <div className="rise whitespace-nowrap rounded-full border border-linestrong bg-[var(--glass-strong)] px-3 py-1.5 font-mono text-[11px] text-ink shadow-lg backdrop-blur">
            {theme === 'night' ? 'Let the day in' : 'Back to night'}
          </div>
        </Html>
      )}
    </group>
  );
}
