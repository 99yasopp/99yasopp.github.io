import * as THREE from 'three';

function canvas(w: number, h: number, draw: (c: CanvasRenderingContext2D) => void) {
  const el = document.createElement('canvas');
  el.width = w;
  el.height = h;
  const ctx = el.getContext('2d')!;
  draw(ctx);
  const tex = new THREE.CanvasTexture(el);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/** Lit window grid used as map + emissiveMap on city towers. */
export function windowTexture(tint: string[] = ['#4be3ff', '#ffa63d', '#eaf6ff']) {
  return canvas(128, 256, (c) => {
    c.fillStyle = '#070b12';
    c.fillRect(0, 0, 128, 256);
    const cols = 6;
    const rows = 14;
    const cw = 128 / cols;
    const ch = 256 / rows;
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const lit = Math.random() > 0.42;
        c.fillStyle = lit ? tint[Math.floor(Math.random() * tint.length)] : '#0b1119';
        c.globalAlpha = lit ? 0.55 + Math.random() * 0.45 : 1;
        c.fillRect(x * cw + cw * 0.22, y * ch + ch * 0.24, cw * 0.56, ch * 0.42);
      }
    }
    c.globalAlpha = 1;
  });
}

/** Soft radial sprite: sun, lantern glow, fire. */
export function glowTexture() {
  return canvas(128, 128, (c) => {
    const g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.35, 'rgba(255,255,255,0.55)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    c.fillStyle = g;
    c.fillRect(0, 0, 128, 128);
  });
}

/** Holographic project billboard. */
export function billboardTexture(title: string, sub: string, accent: string) {
  return canvas(512, 256, (c) => {
    c.clearRect(0, 0, 512, 256);
    c.fillStyle = 'rgba(4,10,18,0.82)';
    c.fillRect(0, 0, 512, 256);
    c.strokeStyle = accent;
    c.lineWidth = 5;
    c.strokeRect(10, 10, 492, 236);
    c.fillStyle = accent;
    c.fillRect(26, 32, 60, 4);
    c.font = '600 46px "JetBrains Mono", monospace';
    c.fillStyle = '#eaf6ff';
    c.fillText(title.slice(0, 13), 26, 118);
    c.font = '400 18px "JetBrains Mono", monospace';
    c.fillStyle = 'rgba(234,246,255,0.74)';
    wrap(c, sub, 26, 156, 450, 26);
    c.font = '400 14px "JetBrains Mono", monospace';
    c.fillStyle = accent;
    c.fillText('OPEN  ▸', 26, 226);
  });
}

/** Small trail / station sign with a year. */
export function signTexture(text: string, sub: string, accent: string) {
  return canvas(256, 128, (c) => {
    c.fillStyle = 'rgba(8,12,16,0.9)';
    c.fillRect(0, 0, 256, 128);
    c.strokeStyle = accent;
    c.lineWidth = 4;
    c.strokeRect(6, 6, 244, 116);
    c.textAlign = 'center';
    c.fillStyle = accent;
    c.font = '600 58px "JetBrains Mono", monospace';
    c.fillText(text, 128, 78);
    c.fillStyle = 'rgba(234,246,255,0.7)';
    c.font = '400 15px "Inter", sans-serif';
    c.fillText(sub.slice(0, 26), 128, 104);
  });
}

/** Horizontal window band for the cabin / apartment. */
export function softWindowTexture(accent: string) {
  return canvas(128, 128, (c) => {
    const g = c.createLinearGradient(0, 0, 0, 128);
    g.addColorStop(0, accent);
    g.addColorStop(0.55, '#fff6df');
    g.addColorStop(1, accent);
    c.fillStyle = g;
    c.fillRect(0, 0, 128, 128);
  });
}

function wrap(c: CanvasRenderingContext2D, text: string, x: number, y: number, w: number, lh: number) {
  const words = text.split(' ');
  let line = '';
  let row = 0;
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (c.measureText(test).width > w && line) {
      c.fillText(line, x, y + row * lh);
      line = word;
      row++;
    } else {
      line = test;
    }
  }
  c.fillText(line, x, y + row * lh);
}
