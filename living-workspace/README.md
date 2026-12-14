# The Living Workspace

An interactive 3D desk. Every object is a section of the portfolio: the monitor
is projects, the notebook is about, the shelf is skills, the phone is contact,
the laptop is a terminal, the mug is a fun fact. The window switches day and
night.

Built with Vite, React, TypeScript, three.js (react-three-fiber + drei),
postprocessing, GSAP and Zustand.

This is the archived desk portfolio, the first 3D site. The newer
scroll-driven **Journey** lives at the root of the site.

Live: https://99yasopp.github.io/living-workspace/

## Run it

From this folder (`living-workspace/`):

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # typecheck + production build into dist/
npm run preview    # serve dist/ locally
```

Node 20.19+ or 22.12+ (Vite 8).

## Edit the content

Everything written on the site lives in **`src/content.ts`**: the person,
the intro, the timeline, projects, skills, languages, facts, terminal text and
the labels for each object. Nothing else needs to change to rewrite the site.

The camera angles and object positions live in **`src/config.ts`**.

## Colors

Two places, kept in sync on purpose:

- **UI tokens** — `src/index.css`, at the top: `:root` (night) and
  `[data-mode='day']`. `--accent`, `--bg`, `--glass`, etc. The Tailwind theme
  reads these through `@theme inline`, so `bg-bg` / `text-accent` follow the
  day-night switch automatically.
- **3D palette** — `src/scene/palette.ts`: wall, desk, metal, accent, lamp,
  sky. Same idea, one object for night and one for day.

To change the accent everywhere, edit `--accent` and `accent` in both files.

## Add a 3D model

The scene is procedural (no downloads), but each interactive object has a
model slot:

1. Drop a `.glb` in `public/models/`.
2. Point to it in `src/config.ts`:

```ts
export const MODELS = {
  projects: `${BASE}models/monitor.glb`,
};
```

The component loads it with `useGLTF` and keeps the hit area, hover label and
camera target exactly where they were. Without a model the procedural mesh is
used.

## Deploy to GitHub Pages

`.github/workflows/deploy.yml` at the repo root builds both sites into one
`dist/`: the Journey at `/`, this site at `/living-workspace/`.

This site's base is `/living-workspace/` by default (`vite.config.ts`). Set a
repository variable `VITE_BASE_PATH` to override it:

```yaml
- run: npm run build
  working-directory: living-workspace
  env:
    VITE_BASE_PATH: /living-workspace/
```

Every asset path goes through `import.meta.env.BASE_URL` (`BASE` in
`src/config.ts`), so the build works under any subpath.

## Accessibility

- **Plain version**: a complete, semantic HTML version of the site, no WebGL.
  Reachable from the top bar, from the keyboard bar, and at `/#plain`.
- **Keyboard**: Tab exposes a skip link and a mirror of the objects; Enter
  opens a section, Esc returns to the desk.
- **Reduced motion**: `prefers-reduced-motion` removes the intro sweep, the
  fly-to tween, the breathing and the steam.
- **Screen readers**: the open section is announced through a live region; each
  panel is a labelled dialog.
- Runtime is capped at DPR 2 and drops postprocessing, antialiasing and shadows
  on low-end and mobile devices.

## Regenerate the social card

```bash
npm run build && npm run preview
node scripts/og.mjs http://localhost:4173/   # needs playwright installed
```

Writes `public/og.png` (1200×630).

## Structure

```
src/
  content.ts      all copy — the only file you need to edit for text
  config.ts       camera views, object anchors, .glb slots, base path
  store.ts        Zustand: section, theme, quality, sound, plain
  hooks.ts        media queries, reduced motion, konami
  scene/          the 3D room: Rig (camera), Desk, Room, objects/, Effects
  ui/             TopBar, Loader, Overlay (panels), panels, Plain
  index.css       design tokens, Tailwind entry, glass / chip / btn / grain
```

## License

MIT — see `LICENSE`.
