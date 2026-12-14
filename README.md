# Yasser — two 3D portfolios

One repository, two sites, one GitHub Pages deployment.

| Site | URL | What it is |
| --- | --- | --- |
| **The Journey** | [/](https://99yasopp.github.io/) | A scroll-driven camera path through six chapters. One layout, two worlds: *Natural Terrain* by day and *Neo City* by night. |
| **The Living Workspace** | [/living-workspace/](https://99yasopp.github.io/living-workspace/) | The original interactive 3D desk. Every object opens a section. Day/night window. |

Each site links to the other, so visitors can move between them.

## Screenshots

_Placeholders — add PNGs under `docs/` to fill them in._

| The Journey — Neo City | The Journey — Natural Terrain | The Living Workspace |
| --- | --- | --- |
| _`docs/journey-city.png`_ | _`docs/journey-terrain.png`_ | _`docs/living-workspace.png`_ |

## Stack

Vite 8, React 19, TypeScript, three.js (`@react-three/fiber` + `drei`),
`@react-three/postprocessing`, GSAP + ScrollTrigger, Lenis, Zustand, Tailwind 4.
Journey also uses a single `<Canvas>` for both worlds. Everything is procedural:
no downloaded models or textures.

## Run it

Node 20.19+ or 22.12+ (Vite 8).

```bash
npm run install:all       # install both sites
npm run dev:journey       # Journey        → http://localhost:5173
npm run dev:workspace     # Living desk    → http://localhost:5174
npm run build             # build both, assemble one dist/
npm run build:journey     # one site only
npm run build:workspace
```

Or work inside a single folder with the usual `npm install / run dev / run build`.

## Structure

```
journey/                 The Journey (served at /)
  src/content.ts         all copy: chapters, about, skills, projects, timeline, contact
  src/config.ts          camera path, chapter stops, palettes, neon, .glb slots
  src/store.ts           Zustand: theme, morph, progress, sound, quality, project
  src/lib/               scroll mapping, ambience, media hooks, runtime mirrors
  src/three/             sky, terrain, city, camera rig, landmarks, textures, effects
  src/ui/                HUD, chapter panels, project modal, contact, loader, plain

living-workspace/        The Living Workspace (served at /living-workspace/)
  src/content.ts         all copy for the desk
  src/config.ts          camera views, object anchors, .glb slots
  src/scene/             room, desk, objects, rig, effects
  src/ui/                top bar, loader, panels, plain version

.github/workflows/deploy.yml   builds both sites into one Pages artifact
scripts/assemble.mjs           copies journey/dist to /, workspace to /living-workspace/
```

## Edit the content

- **Journey** — `journey/src/content.ts` holds every visible string: the person,
  chapter titles and ledes, about text, skills, projects, timeline, languages,
  facts and contact. `journey/src/config.ts` holds the camera path (`CAM`),
  look-at points (`LOOK`), landmark positions (`STOPS`), palettes (`WORLDS`,
  `NEON`) and the scroll length.
- **Living Workspace** — `living-workspace/src/content.ts` (copy) and
  `living-workspace/src/config.ts` (camera views, object anchors).

No other file needs editing for a text rewrite.

## Colors

- **Journey UI** — `journey/src/index.css`: one token block for `[data-theme='city']`
  and one for `[data-theme='terrain']`, same variable names. Tailwind reads them
  through `@theme inline`, so every component follows the theme switch.
- **Journey 3D** — `journey/src/config.ts`: `WORLDS.terrain` / `WORLDS.city`
  (sky, fog, ground, sun) and `NEON` for the city accents. The two skies are
  mixed by a single shader; lights and fog interpolate during the morph.
- **Living Workspace** — tokens in `living-workspace/src/index.css` and the 3D
  palette in `living-workspace/src/scene/palette.ts`.

Palette rule for this project: blue, black, white, orange, green — no brown,
red, yellow, purple or pink.

## Add a 3D model

Both sites are procedural, but each keeps a swap point:

1. Drop a `.glb` in `public/models/` of that site.
2. Point to it in that site's `src/config.ts` (`MODELS`):
   ```ts
   export const MODELS = { project: `${BASE}models/landmark.glb` };
   ```
3. The procedural mesh stays as the fallback; hit areas, hover labels and
   camera framing do not change.

## Restore an earlier version

- `v1-static` — the original 2D portfolio.
- `v1-living-workspace` — the desk portfolio before the Journey was added.
  The same commit is on branch `archive/living-workspace`.

```bash
git switch --detach v1-static
git switch --detach v1-living-workspace
git switch archive/living-workspace
```

## Deploy to GitHub Pages

`.github/workflows/deploy.yml` runs on every push to `main`: it installs both
sites, builds them, and uploads one artifact.

- Journey builds to `/`.
- Living Workspace builds to `/living-workspace/` (`VITE_BASE_PATH` default in
  `living-workspace/vite.config.ts`).
- `scripts/assemble.mjs` merges the two into `dist/`.

In the repository settings set **Pages → Source → GitHub Actions**. For a
project site (`username.github.io/repo`) build with:

```bash
VITE_BASE_PATH=/repo/ npm --prefix journey run build
VITE_BASE_PATH=/repo/living-workspace/ npm --prefix living-workspace run build
node scripts/assemble.mjs
```

All asset paths go through `import.meta.env.BASE_URL`, so both sites work under
any subpath.

## Accessibility and performance

- Complete plain-text versions: Journey at `/#plain`, desk from its top bar.
- Keyboard: arrows / PageUp / PageDown / Space / Home / End in the Journey,
  `T` for the theme, `Esc` closes a project. The desk exposes a skip link and
  object mirror.
- `prefers-reduced-motion` shortens the morph and removes sway, parallax and
  long camera transitions.
- No WebGL → the Journey falls back to the plain version automatically.
- DPR capped at 2, shadows and postprocessing off on low-end/mobile, instanced
  vegetation and towers, lazy effects chunk.

## License

MIT — see `LICENSE`.
