# One Object

A scroll-driven portfolio where a single 3D object never leaves the screen. It
rotates, drifts, morphs and changes colour as you move through six sections —
sphere, ring, cube, twisted form — and always sits opposite the text.

| Site | URL | What it is |
| --- | --- | --- |
| **One Object** | [/](https://99yasopp.github.io/) | This portfolio. |
| **The Living Workspace** | [/living-workspace/](https://99yasopp.github.io/living-workspace/) | The interactive 3D desk, kept as a second site. |
| **The Journey** | — | The previous portfolio, archived in `previous-site/` (not deployed). |

## Stack

Vite 8, React 19, TypeScript, three.js (`@react-three/fiber` + `drei`), GSAP +
ScrollTrigger, Lenis, Zustand, Tailwind 4. Everything is procedural — no
downloaded models, textures or images.

## Run it

Node 20.19+ or 22.12+ (Vite 8).

```bash
npm install
npm run dev          # One Object → http://localhost:5173
npm run build        # type-check + production build to dist/
npm run preview      # serve the production build
npm run build:all    # One Object + Living Workspace into one dist/
```

## Structure

```
src/content.ts           all copy and data: hero, about, skills, projects, timeline, contact
src/config.ts            palettes, the object's state per section, the .glb swap point
src/store.ts             Zustand: theme and UI state
src/lib/                 Lenis/ScrollTrigger wiring, section progress, colour helpers, hooks
src/three/               the morphing mesh, lighting, lazy Canvas
src/ui/                  nav, dots, cursor glow, project modal, contact form, sections
src/index.css            tokens, backgrounds, cards, timeline, reduced motion, CSS fallback
index.html               SEO/OG meta and the pre-paint theme script
public/og.png            1200×630 social image

previous-site/           the archived Journey portfolio (standalone, builds on its own)
living-workspace/        the desk portfolio served at /living-workspace/
scripts/assemble.mjs     merges both builds into one dist/
.github/workflows/deploy.yml
```

## Edit the content

`src/content.ts` is the only file you need for a text rewrite. It holds the
person, section kickers and ledes, skills with levels, projects (card + full
story), timeline, languages, facts and contact details.

The object's behaviour per section — shape, size, side, distortion — lives in
`OBJECT_STATES` in `src/config.ts`. Its `x` is world units from the centre, so a
negative value puts it on the left; `y` moves it vertically.

## Colors

`src/config.ts` has two `ThemeLooks` objects, `light` and `dark`. Each section
has a three-stop background gradient, two drifting blob colours and one object
colour. `projectObjects` is the colour the cube takes for each project.

UI tokens (text, cards, borders, buttons) are in `src/index.css` under
`[data-theme='light']` and `[data-theme='dark']`; Tailwind reads them through
`@theme inline`. The theme follows the system, can be toggled in the nav or with
`T`, and is remembered in `localStorage` (`one-object-theme`).

## Shapes and the .glb swap point

The object is one mesh with three morph targets built procedurally in
`src/three/morph.ts`: a rounded cube, a ring and a twisted cube. Scroll progress
mixes their weights, so there are no hard cuts.

To use your own model, drop a `.glb` in `public/models/` and set `MODELS` in
`src/config.ts`:

```ts
export const MODELS = { object: 'models/thing.glb' };
```

The procedural object stays as the fallback and still handles motion, colour and
the no-WebGL case.

## Restore the archived Journey

The previous site is intact in `previous-site/` and tagged `v1-archive`.

```bash
# inspect the archive in place
npm --prefix previous-site install
npm --prefix previous-site run dev

# or restore it at the repo root in a worktree
git worktree add ../journey-v1 v1-archive
```

The archive is deliberately not part of the Pages deployment.

## Deploy to GitHub Pages

`.github/workflows/deploy.yml` runs on every push to `main`: it installs both
sites, builds them and uploads one artifact.

- One Object builds to `/`.
- Living Workspace builds to `/living-workspace/` (`VITE_BASE_PATH` default in
  `living-workspace/vite.config.ts`).
- `scripts/assemble.mjs` merges the two into `dist/`.

In the repository settings choose **Pages → Source → GitHub Actions**. For a
project site (`username.github.io/repo`) build with:

```bash
VITE_BASE_PATH=/repo/ npm run build
VITE_BASE_PATH=/repo/living-workspace/ npm --prefix living-workspace run build
node scripts/assemble.mjs
```

Every asset path goes through `import.meta.env.BASE_URL`, so the site works
under any subpath.

## Accessibility and performance

- Full keyboard use: section dots, cards, modal (`Esc` closes), form, theme (`T`).
- `prefers-reduced-motion` stops the idle float and shortens the scroll effects.
- No WebGL → a CSS version of the object replaces the canvas.
- The 3D bundle is lazy-loaded; DPR is capped at 2; the object is smaller on
  narrow screens.
- Semantic landmarks, focus styles, a skip link and a `noscript` line are in
  place.

## License

MIT — see `LICENSE`.
