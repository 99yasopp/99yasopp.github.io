import { Html } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';
import { useStore, type Section } from '../store';
import { sections } from '../content';
import { openSection as playOpen, click as playClick } from '../lib/audio';

type Props = {
  id: Section;
  position: readonly [number, number, number];
  /** Generous invisible box used as the hit area, in metres. */
  hitbox: [number, number, number];
  /** Small hover label above the object. */
  label?: boolean;
  children: React.ReactNode;
};

/**
 * Wraps anything clickable: hover state, pointer cursor, scale lift,
 * floating label, sound, and the click that opens its section.
 * Swap the children for a useGLTF model and this keeps working.
 */
export function Interactive({ id, position, hitbox, label = true, children }: Props) {
  const group = useRef<THREE.Group>(null);
  const hovered = useStore((s) => s.hovered === id);
  const open = useStore((s) => s.open);
  const hover = useStore((s) => s.hover);
  const section = useStore((s) => s.section);
  const sound = useStore((s) => s.sound);
  const lift = useRef(0);

  useFrame((_, delta) => {
    if (!group.current) return;
    const target = hovered ? 1.03 : 1;
    const k = 1 - Math.pow(0.0015, delta);
    const s = THREE.MathUtils.lerp(group.current.scale.x, target, k);
    group.current.scale.setScalar(s);
    lift.current = THREE.MathUtils.lerp(lift.current, hovered ? 0.012 : 0, k);
    group.current.position.y = position[1] + lift.current;
  });

  const over = (e: { stopPropagation: () => void }) => {
    e.stopPropagation();
    if (hovered) return;
    hover(id);
    document.body.style.cursor = 'pointer';
  };

  const out = () => {
    if (!hovered) return;
    hover(null);
    document.body.style.cursor = '';
  };

  return (
    <group ref={group} position={position as unknown as [number, number, number]}>
      <group
        onPointerOver={over}
        onPointerOut={out}
        onClick={(e) => {
          e.stopPropagation();
          if (sound) playOpen();
          open(id);
        }}
      >
        {children}
        <mesh position={[0, hitbox[1] / 2, 0]}>
          <boxGeometry args={hitbox} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
      </group>

      {label && hovered && !section && (
        <Html
          position={[0, hitbox[1] + 0.06, 0]}
          center
          distanceFactor={2.6}
          zIndexRange={[20, 0]}
          style={{ pointerEvents: 'none', userSelect: 'none' }}
        >
          <div className="rise whitespace-nowrap rounded-full border border-linestrong bg-[var(--glass-strong)] px-3 py-1.5 font-mono text-[11px] tracking-wide text-ink shadow-lg backdrop-blur">
            {sections[id].label}
            <span className="ml-2 text-muted">{sections[id].hint}</span>
          </div>
        </Html>
      )}
    </group>
  );
}

/** Plays the soft UI click when a non-3D control is used. */
export function useUiClick() {
  const sound = useStore((s) => s.sound);
  return () => {
    if (sound) playClick();
  };
}
