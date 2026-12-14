import { Html } from '@react-three/drei';
import { useState } from 'react';
import { ANCHOR, MODELS } from '../../config';
import { skills } from '../../content';
import { useStore } from '../../store';
import { Interactive } from '../interactive';
import { palette } from '../palette';
import { ModelSlot } from './_model';

const BOARDS = [0, 0.34, 0.68];

type Hover = { name: string; level: number; note: string; x: number; y: number } | null;

function Dots({ level }: { level: number }) {
  return (
    <span className="ml-2 inline-flex gap-[3px] align-middle">
      {[1, 2, 3, 4, 5].map((i) => (
        <span
          key={i}
          className="block size-1.5 rounded-full"
          style={{ background: i <= level ? 'var(--accent)' : 'var(--line-strong)' }}
        />
      ))}
    </span>
  );
}

function ProceduralShelf() {
  const theme = useStore((s) => s.theme);
  const p = palette(theme);
  const [hover, setHover] = useState<Hover>(null);

  return (
    <group>
      {BOARDS.map((y) => (
        <group key={y} position={[0, y, 0]}>
          <mesh receiveShadow castShadow>
            <boxGeometry args={[0.78, 0.032, 0.2]} />
            <meshStandardMaterial color={p.desk} roughness={0.6} metalness={0.15} />
          </mesh>
          {[-0.36, 0.36].map((x) => (
            <mesh key={x} position={[x, -0.09, -0.06]}>
              <boxGeometry args={[0.016, 0.18, 0.03]} />
              <meshStandardMaterial color={p.metal} roughness={0.5} metalness={0.4} />
            </mesh>
          ))}
        </group>
      ))}

      {skills.map((group, gi) =>
        group.items.slice(0, 5).map((skill, i) => {
          const count = Math.min(5, group.items.length);
          const step = 0.62 / 4;
          const x = (-step * (count - 1)) / 2 + i * step;
          const y = BOARDS[gi] + 0.011;
          const h = 0.07 + ((skill.level + i * 2) % 4) * 0.022;
          const colors = [p.accent, p.green, p.metal];
          return (
            <mesh
              key={skill.name}
              position={[x, y + h / 2, 0]}
              castShadow
              onPointerOver={(e) => {
                e.stopPropagation();
                setHover({ ...skill, x, y: y + h + 0.05 });
                document.body.style.cursor = 'pointer';
              }}
              onPointerOut={() => {
                setHover(null);
                document.body.style.cursor = '';
              }}
            >
              <boxGeometry args={[0.05 + (i % 2) * 0.014, h, 0.11]} />
              <meshStandardMaterial color={colors[(i + gi) % colors.length]} roughness={0.55} metalness={0.1} />
            </mesh>
          );
        }),
      )}

      {hover && (
        <Html
          position={[hover.x, hover.y, 0.08]}
          center
          distanceFactor={2.2}
          zIndexRange={[20, 0]}
          style={{ pointerEvents: 'none', userSelect: 'none' }}
        >
          <div className="rise whitespace-nowrap rounded-lg border border-linestrong bg-[var(--glass-strong)] px-2.5 py-1.5 text-[11px] text-ink shadow-lg backdrop-blur">
            <span className="font-medium">{hover.name}</span>
            <Dots level={hover.level} />
            <div className="mt-0.5 max-w-[220px] whitespace-normal font-mono text-[10px] leading-snug text-muted">
              {hover.note}
            </div>
          </div>
        </Html>
      )}
    </group>
  );
}

export function Shelf() {
  if (MODELS.skills) {
    return (
      <group position={ANCHOR.shelf}>
        <ModelSlot src={MODELS.skills} />
      </group>
    );
  }
  return (
    <Interactive id="skills" position={ANCHOR.shelf} hitbox={[0.84, 0.82, 0.26]}>
      <ProceduralShelf />
    </Interactive>
  );
}
