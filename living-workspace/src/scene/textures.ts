import * as THREE from 'three';
import type { Palette } from './palette';

/**
 * All artwork is drawn on a 2D canvas at runtime: no image files, no CDN,
 * nothing to break under a GitHub Pages subpath.
 */
function make(w: number, h: number, draw: (ctx: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (ctx) draw(ctx);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}


/** Editor window shown on the monitor. */
export function codeScreen(p: Palette) {
  return make(1024, 576, (ctx) => {
    ctx.fillStyle = '#0a1120';
    ctx.fillRect(0, 0, 1024, 576);

    ctx.fillStyle = '#0e1728';
    ctx.fillRect(0, 0, 1024, 40);
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.fillStyle = ['#ff5f57', '#febc2e', '#28c840'][i];
      ctx.arc(24 + i * 20, 20, 6, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#8fa0b3';
    ctx.font = '500 17px monospace';
    ctx.fillText('workspace.ts', 100, 26);

    const rows = [
      [['const ', p.accent], ['desk', '#e6eef7'], [' = ', '#8fa0b3'], ['createWorkspace', '#c792ea'], ['()', '#8fa0b3']],
      [['  monitor', '#8fa0b3'], [': ', '#8fa0b3'], ['"projects"', p.green], [',', '#8fa0b3']],
      [['  notebook', '#8fa0b3'], [': ', '#8fa0b3'], ['"about"', p.green], [',', '#8fa0b3']],
      [['  shelf', '#8fa0b3'], [': ', '#8fa0b3'], ['"skills"', p.green], [',', '#8fa0b3']],
      [['  phone', '#8fa0b3'], [': ', '#8fa0b3'], ['"contact"', p.green], [',', '#8fa0b3']],
      [['  laptop', '#8fa0b3'], [': ', '#8fa0b3'], ['"terminal"', p.green], [',', '#8fa0b3']],
      [['  mug', '#8fa0b3'], [': ', '#8fa0b3'], ['"easter-egg"', p.hot], [',', '#8fa0b3']],
      [['})', '#8fa0b3']],
      [],
      [['// click anything on the desk', '#4f6076']],
      [['export ', '#c792ea'], ['default ', '#c792ea'], ['desk', '#e6eef7']],
    ];

    let y = 86;
    rows.forEach((segments, i) => {
      ctx.fillStyle = '#26334a';
      ctx.font = '500 15px monospace';
      ctx.fillText(String(i + 1).padStart(2, ' '), 18, y);
      let x = 58;
      for (const [text, color] of segments) {
        ctx.fillStyle = color;
        ctx.font = '500 18px monospace';
        ctx.fillText(text, x, y);
        x += ctx.measureText(text).width;
      }
      if (i === 7) {
        ctx.fillStyle = p.accent;
        ctx.fillRect(x + 4, y - 14, 9, 18);
      }
      y += 38;
    });

    ctx.fillStyle = 'rgba(47,129,247,0.08)';
    ctx.fillRect(0, 476, 1024, 100);
    ctx.fillStyle = '#6b7f96';
    ctx.font = '500 16px monospace';
    ctx.fillText('main*  UTF-8  TypeScript  Ln 8, Col 2', 24, 536);
  });
}

/** Fake shell on the laptop. */
export function terminalScreen(p: Palette) {
  return make(640, 420, (ctx) => {
    ctx.fillStyle = '#080e16';
    ctx.fillRect(0, 0, 640, 420);
    const rows = [
      ['yasser@algiers', ':~$ ', 'help'],
      ['', '', ''],
      ['  about      who I am', '', ''],
      ['  projects   the three things I built', '', ''],
      ['  skills     the honest version', '', ''],
      ['  contact    email and GitHub', '', ''],
      ['', '', ''],
      ['yasser@algiers', ':~$ ', 'sudo hire-me'],
    ];
    let y = 54;
    ctx.font = '500 19px monospace';
    for (const [user, prompt, cmd] of rows) {
      let x = 28;
      ctx.fillStyle = p.green;
      ctx.fillText(user, x, y);
      x += ctx.measureText(user).width;
      ctx.fillStyle = '#5b7189';
      ctx.fillText(prompt, x, y);
      x += ctx.measureText(prompt).width;
      ctx.fillStyle = '#e6eef7';
      ctx.fillText(cmd, x, y);
      y += 34;
    }
    ctx.fillStyle = p.accent;
    ctx.fillRect(28, y - 15, 10, 20);
  });
}

/** The 8x8 grid poster on the wall — a nod to the path-counting widget. */
export function poster(p: Palette) {
  return make(512, 640, (ctx) => {
    ctx.fillStyle = '#0b1220';
    ctx.fillRect(0, 0, 512, 640);
    const cells = 8;
    const size = 48;
    const ox = (512 - cells * size) / 2;
    const oy = 150;

    const path = new Set(['0,0', '1,0', '1,1', '2,1', '2,2', '3,2', '3,3', '4,3', '4,4', '5,4', '5,5', '6,5', '6,6', '7,6', '7,7']);
    for (let r = 0; r < cells; r++) {
      for (let c = 0; c < cells; c++) {
        const x = ox + c * size;
        const y = oy + r * size;
        ctx.fillStyle = path.has(`${r},${c}`) ? 'rgba(47,129,247,0.22)' : 'rgba(255,255,255,0.03)';
        ctx.fillRect(x, y, size - 3, size - 3);
      }
    }
    ctx.fillStyle = p.accent;
    ctx.fillRect(ox, oy, 12, 12);
    ctx.fillRect(ox + 7 * size, oy + 7 * size, 12, 12);

    ctx.fillStyle = '#e6eef7';
    ctx.font = '600 34px monospace';
    ctx.fillText('3432', 62, 88);
    ctx.fillStyle = '#6b7f96';
    ctx.font = '500 19px monospace';
    ctx.fillText('monotone paths, 8x8', 62, 118);
    ctx.fillText('MAR 2026', 62, 606);
  });
}

/** Sky seen through the window. */
export function sky(p: Palette, theme: 'night' | 'day') {
  return make(512, 512, (ctx) => {
    const g = ctx.createLinearGradient(0, 0, 0, 512);
    g.addColorStop(0, p.sky[0]);
    g.addColorStop(1, p.sky[1]);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 512, 512);

    if (theme === 'night') {
      for (let i = 0; i < 90; i++) {
        const x = Math.random() * 512;
        const y = Math.random() * 300;
        const r = Math.random() * 1.6 + 0.4;
        ctx.fillStyle = `rgba(230,238,247,${0.25 + Math.random() * 0.5})`;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = 'rgba(230,238,247,0.9)';
      ctx.beginPath();
      ctx.arc(370, 110, 34, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = p.sky[0];
      ctx.beginPath();
      ctx.arc(354, 98, 32, 0, Math.PI * 2);
      ctx.fill();

      // city silhouette
      ctx.fillStyle = '#060b12';
      for (let i = 0; i < 26; i++) {
        const w = 14 + Math.random() * 26;
        const h = 40 + Math.random() * 120;
        ctx.fillRect(i * 20, 512 - h, w, h);
      }
      for (let i = 0; i < 60; i++) {
        ctx.fillStyle = `rgba(255,214,140,${0.15 + Math.random() * 0.3})`;
        ctx.fillRect(Math.random() * 512, 400 + Math.random() * 100, 3, 4);
      }
    } else {
      ctx.fillStyle = 'rgba(255,255,255,0.75)';
      for (let i = 0; i < 9; i++) {
        const x = 40 + Math.random() * 430;
        const y = 60 + Math.random() * 170;
        for (let j = 0; j < 5; j++) {
          ctx.beginPath();
          ctx.arc(x + j * 16, y + Math.sin(j) * 6, 14 + Math.random() * 10, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.fillStyle = '#fff6da';
      ctx.beginPath();
      ctx.arc(120, 96, 30, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#b9cbda';
      for (let i = 0; i < 22; i++) {
        const w = 16 + Math.random() * 26;
        const h = 40 + Math.random() * 110;
        ctx.fillRect(i * 23, 512 - h, w, h);
      }
    }
  });
}

/** Phone lock screen. */
export function phoneScreen(p: Palette) {
  return make(256, 512, (ctx) => {
    const g = ctx.createLinearGradient(0, 0, 0, 512);
    g.addColorStop(0, '#0b1a2f');
    g.addColorStop(1, '#071019');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 512);
    ctx.fillStyle = '#8fa0b3';
    ctx.font = '500 15px monospace';
    ctx.fillText('09:41', 24, 44);
    ctx.fillStyle = '#e6eef7';
    ctx.font = '600 22px sans-serif';
    ctx.fillText('Yasser', 24, 120);
    ctx.fillStyle = '#8fa0b3';
    ctx.font = '500 14px sans-serif';
    ctx.fillText('student · algiers', 24, 146);

    for (let i = 0; i < 3; i++) {
      ctx.fillStyle = 'rgba(255,255,255,0.05)';
      ctx.beginPath();
      ctx.roundRect(20, 176 + i * 62, 216, 50, 12);
      ctx.fill();
      ctx.fillStyle = p.accent;
      ctx.beginPath();
      ctx.arc(44, 201 + i * 62, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#a9b8c8';
      ctx.fillRect(66, 193 + i * 62, 120, 5);
      ctx.fillRect(66, 205 + i * 62, 78, 5);
    }
    ctx.fillStyle = p.accent;
    ctx.beginPath();
    ctx.roundRect(20, 420, 216, 52, 16);
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.font = '600 16px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('say hello', 128, 452);
  });
}

/** Notebook cover. Gives the About object something to read in close-up. */
export function notebookCover(p: Palette) {
  return make(512, 660, (ctx) => {
    ctx.fillStyle = p.dark;
    ctx.fillRect(0, 0, 512, 660);

    ctx.strokeStyle = 'rgba(255,255,255,0.07)';
    ctx.lineWidth = 2;
    ctx.strokeRect(26, 26, 512 - 52, 660 - 52);

    ctx.fillStyle = '#8fa0b3';
    ctx.font = '500 17px monospace';
    ctx.fillText('NOTES · 01', 54, 96);

    ctx.fillStyle = p.paper;
    ctx.font = '600 74px sans-serif';
    ctx.fillText('About', 52, 226);

    ctx.fillStyle = p.accent;
    ctx.fillRect(54, 262, 96, 4);

    ctx.fillStyle = '#6b7f96';
    ctx.font = '500 19px monospace';
    ctx.fillText('yasser el mahdi', 54, 322);
    ctx.fillText('algiers · 2026', 54, 352);

    ctx.fillStyle = 'rgba(255,255,255,0.1)';
    for (let r = 0; r < 9; r++) {
      for (let c = 0; c < 12; c++) {
        ctx.fillRect(54 + c * 20, 470 + r * 20, 2, 2);
      }
    }
  });
}
