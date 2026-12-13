import * as THREE from 'three';

type Cloud = { nodes: THREE.Vector3[]; edges: [number, number][] };

function accent() {
  return getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#2f81f7';
}

/** Evenly spread points on a jittered shell, wired to their nearest neighbours. */
function buildCloud(count: number): Cloud {
  const nodes: THREE.Vector3[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < count; i++) {
    const y = 1 - (i / Math.max(1, count - 1)) * 2;
    const ring = Math.sqrt(Math.max(0, 1 - y * y));
    const angle = golden * i;
    const radius = 4.4 + Math.random() * 1.4;
    nodes.push(
      new THREE.Vector3(Math.cos(angle) * ring, y, Math.sin(angle) * ring).multiplyScalar(radius),
    );
  }

  const edges: [number, number][] = [];
  const limit = count > 120 ? 340 : 170;
  const maxSq = 2.5 * 2.5;

  outer: for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      if (nodes[i].distanceToSquared(nodes[j]) < maxSq) {
        edges.push([i, j]);
        if (edges.length >= limit) break outer;
      }
    }
  }

  return { nodes, edges };
}

/** Static SVG of the same cloud, used when WebGL is unavailable. */
function drawFallback(canvas: HTMLCanvasElement, cloud: Cloud) {
  const ns = 'http://www.w3.org/2000/svg';
  const w = 900;
  const h = 720;
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
  svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');
  svg.setAttribute('aria-hidden', 'true');
  svg.classList.add(...canvas.classList);

  const color = accent();
  const cy = Math.cos(0.7);
  const sy = Math.sin(0.7);
  const cx = Math.cos(-0.28);
  const sx = Math.sin(-0.28);

  const project = (v: THREE.Vector3) => {
    const x1 = v.x * cy - v.z * sy;
    const z1 = v.x * sy + v.z * cy;
    const y2 = v.y * cx - z1 * sx;
    const z2 = v.y * sx + z1 * cx;
    const depth = 14 / (14 + z2);
    return [w / 2 + x1 * depth * 62, h / 2 + y2 * depth * 62];
  };

  const pts = cloud.nodes.map(project);

  const lines = document.createElementNS(ns, 'path');
  lines.setAttribute('stroke', color);
  lines.setAttribute('stroke-opacity', '0.18');
  lines.setAttribute('stroke-width', '1');
  lines.setAttribute(
    'd',
    cloud.edges
      .map(([a, b]) => `M${pts[a][0].toFixed(1)} ${pts[a][1].toFixed(1)}L${pts[b][0].toFixed(1)} ${pts[b][1].toFixed(1)}`)
      .join(''),
  );
  svg.append(lines);

  for (const [x, y] of pts) {
    const dot = document.createElementNS(ns, 'circle');
    dot.setAttribute('cx', x.toFixed(1));
    dot.setAttribute('cy', y.toFixed(1));
    dot.setAttribute('r', '2.2');
    dot.setAttribute('fill', color);
    dot.setAttribute('fill-opacity', '0.85');
    svg.append(dot);
  }

  canvas.replaceWith(svg);
}

export function mountHero(canvas: HTMLCanvasElement) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mobile = window.matchMedia('(max-width: 760px)').matches;
  const cloud = buildCloud(mobile ? 90 : 180);

  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'low-power',
    });
  } catch {
    drawFallback(canvas, cloud);
    return;
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
  camera.position.set(0, 0, 13.5);

  const group = new THREE.Group();
  scene.add(group);

  const pointPositions = new Float32Array(cloud.nodes.length * 3);
  cloud.nodes.forEach((v, i) => {
    pointPositions.set([v.x, v.y, v.z], i * 3);
  });

  const pointGeo = new THREE.BufferGeometry();
  pointGeo.setAttribute('position', new THREE.BufferAttribute(pointPositions, 3));
  const pointMat = new THREE.PointsMaterial({
    color: accent(),
    size: mobile ? 0.085 : 0.07,
    sizeAttenuation: true,
    transparent: true,
    opacity: 0.9,
    depthWrite: false,
  });
  group.add(new THREE.Points(pointGeo, pointMat));

  const linePositions = new Float32Array(cloud.edges.length * 6);
  cloud.edges.forEach(([a, b], i) => {
    linePositions.set([...cloud.nodes[a].toArray(), ...cloud.nodes[b].toArray()], i * 6);
  });
  const lineGeo = new THREE.BufferGeometry();
  lineGeo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
  const lineMat = new THREE.LineBasicMaterial({
    color: accent(),
    transparent: true,
    opacity: 0.16,
    depthWrite: false,
  });
  group.add(new THREE.LineSegments(lineGeo, lineMat));

  // Thinner lines on the pale background, where the same alpha reads much louder.
  function themeColors() {
    const c = accent();
    pointMat.color.set(c);
    lineMat.color.set(c);
    lineMat.opacity = document.documentElement.dataset.theme === 'light' ? 0.1 : 0.16;
  }

  function resize() {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // Pull back on narrow screens so the shell still fits across the viewport.
    const tan = Math.tan((camera.fov * Math.PI) / 360);
    camera.position.z = Math.max(13.5, 5 / (tan * camera.aspect));
    camera.updateProjectionMatrix();
    // Keep the dense core beside the headline, not on top of it.
    group.position.x = w / h > 1.15 ? 2.4 : 0;
    if (reduce) renderer.render(scene, camera);
  }

  let targetX = 0;
  let targetY = 0;
  let mouseX = 0;
  let mouseY = 0;
  let scroll = 0;

  window.addEventListener(
    'pointermove',
    (e) => {
      targetX = (e.clientX / window.innerWidth) * 2 - 1;
      targetY = (e.clientY / window.innerHeight) * 2 - 1;
    },
    { passive: true },
  );

  window.addEventListener(
    'scroll',
    () => {
      scroll = Math.min(1, window.scrollY / Math.max(1, window.innerHeight));
    },
    { passive: true },
  );

  const clock = new THREE.Clock();
  let raf = 0;
  let running = false;

  function frame() {
    raf = requestAnimationFrame(frame);
    const t = clock.getElapsedTime();
    mouseX += (targetX - mouseX) * 0.04;
    mouseY += (targetY - mouseY) * 0.04;
    group.rotation.y = t * 0.055 + mouseX * 0.45;
    group.rotation.x = mouseY * 0.22 + Math.sin(t * 0.16) * 0.04;
    group.position.z = -scroll * 1.6;
    renderer.render(scene, camera);
  }

  function start() {
    if (running || reduce) return;
    running = true;
    clock.start();
    frame();
  }

  function stop() {
    running = false;
    cancelAnimationFrame(raf);
    clock.stop();
  }

  let inView = true;
  const sync = () => {
    if (inView && !document.hidden) start();
    else stop();
  };

  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    sync();
  }).observe(canvas);

  document.addEventListener('visibilitychange', sync);

  window.addEventListener('themechange', () => {
    themeColors();
    if (reduce) renderer.render(scene, camera);
  });

  new ResizeObserver(resize).observe(canvas);
  themeColors();
  resize();
  if (reduce) renderer.render(scene, camera);
  else sync();
}
