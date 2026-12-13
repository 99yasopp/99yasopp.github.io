import { countPaths } from './paths';

const N = 8;

/** Interactive path-counting grid. Rendering only; the maths lives in paths.ts. */
export function mountGrid(canvas: HTMLCanvasElement, readout: HTMLElement) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const blocked = new Set<number>();
  let cursor = 0;

  const color = (name: string) =>
    getComputedStyle(document.documentElement).getPropertyValue(name).trim();

  function cellAt(x: number, y: number) {
    const size = canvas.clientWidth;
    if (!size) return -1;
    const c = size / N;
    const col = Math.floor(x / c);
    const row = Math.floor(y / c);
    if (col < 0 || row < 0 || col >= N || row >= N) return -1;
    return row * N + col;
  }

  function draw() {
    const size = canvas.clientWidth;
    if (!size) return;
    const c = size / N;
    const ink = color('--ink');
    const muted = color('--muted');
    const accent = color('--accent');
    const bg = color('--bg');

    ctx!.clearRect(0, 0, size, size);
    ctx!.fillStyle = bg;
    ctx!.fillRect(0, 0, size, size);

    ctx!.globalAlpha = 0.16;
    ctx!.fillStyle = ink;
    for (const i of blocked) {
      ctx!.fillRect((i % N) * c, Math.floor(i / N) * c, c, c);
    }
    ctx!.globalAlpha = 1;

    ctx!.globalAlpha = 0.18;
    ctx!.strokeStyle = muted;
    ctx!.lineWidth = 1;
    ctx!.beginPath();
    for (let i = 1; i < N; i++) {
      ctx!.moveTo(i * c, 0);
      ctx!.lineTo(i * c, size);
      ctx!.moveTo(0, i * c);
      ctx!.lineTo(size, i * c);
    }
    ctx!.stroke();
    ctx!.globalAlpha = 1;

    const mark = Math.max(5, c * 0.22);
    ctx!.fillStyle = accent;
    ctx!.fillRect(0, 0, mark, mark);
    ctx!.fillRect(size - mark, size - mark, mark, mark);

    ctx!.strokeStyle = accent;
    ctx!.lineWidth = 2;
    ctx!.strokeRect((cursor % N) * c + 1, Math.floor(cursor / N) * c + 1, c - 2, c - 2);
  }

  function update() {
    readout.textContent = String(countPaths(N, blocked));
    draw();
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const size = canvas.clientWidth;
    if (!size) return;
    canvas.width = Math.round(size * dpr);
    canvas.height = Math.round(size * dpr);
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw();
  }

  function toggle(i: number) {
    if (i < 0) return;
    cursor = i;
    if (blocked.has(i)) blocked.delete(i);
    else blocked.add(i);
    update();
  }

  canvas.addEventListener('click', (e) => {
    const rect = canvas.getBoundingClientRect();
    toggle(cellAt(e.clientX - rect.left, e.clientY - rect.top));
  });

  canvas.addEventListener('pointermove', (e) => {
    const rect = canvas.getBoundingClientRect();
    const i = cellAt(e.clientX - rect.left, e.clientY - rect.top);
    if (i >= 0 && i !== cursor) {
      cursor = i;
      draw();
    }
  });

  canvas.addEventListener('keydown', (e) => {
    const col = cursor % N;
    const row = Math.floor(cursor / N);
    let next = cursor;
    if (e.key === 'ArrowLeft') next = row * N + Math.max(0, col - 1);
    else if (e.key === 'ArrowRight') next = row * N + Math.min(N - 1, col + 1);
    else if (e.key === 'ArrowUp') next = Math.max(0, row - 1) * N + col;
    else if (e.key === 'ArrowDown') next = Math.min(N - 1, row + 1) * N + col;
    else if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      toggle(cursor);
      return;
    } else return;
    e.preventDefault();
    cursor = next;
    draw();
  });

  window.addEventListener('themechange', draw);
  new ResizeObserver(resize).observe(canvas);
  resize();
  update();
}
