# The Space Between — a portfolio by Abdul Mueed

An immersive, scroll-driven WebGL portfolio for **Abdul Mueed**, Senior Software Engineer specializing
in event-driven microservices and full-stack systems. Built with Vue 3, Vite, Three.js and GSAP.

Scroll moves a camera through one authored installation: **The Impossible Fold**, a ring of
140 slender gold blades, comes apart, opens into an iris the visitor flies through, becomes the architecture of a
gallery of selected work, and re-assembles in golden daylight for the closing scene. Every project has a readable
case study (`#/work/<id>`), and visitors who prefer reduced motion — or whose browser cannot run WebGL — get a
designed static version of the same content.

## Run

```sh
npm install
npm run dev            # http://localhost:5173  (append ?debug for live camera/fps diagnostics)
npm run build          # production build in dist/
npm run preview        # serve the build at http://localhost:4173
```

Useful URLs: `?static` (simple version), `?cinematic` (force the 3D mode under reduced motion),
`?quality=high|medium|low|minimal|mobile` (lock a rendering tier), `#/work/raahee` (deep link to a case study),
`#/contact` (deep link to the final scene).

## Verify

With a dev or preview server running:

```sh
npm run verify                         # browser suite → artifacts/final/verification.json + screenshots
npm run record:desktop                 # WebM of the real scroll sequence → artifacts/final/
npm run record:mobile
node scripts/shots.mjs out 1440 900 0,0.5,1 high   # quick review frames
```

The scripts drive the locally installed Google Chrome through `puppeteer-core`.

## Project map

- `src/data/profile.js` — portfolio copy and project information supplied for Abdul Mueed.
- `src/experience/` — the engine (renderer, director timeline, camera rig, world, materials, shaders).
- `src/components/` — overlays, case studies, menu, static portfolio.
- `docs/STORYBOARD.md`, `docs/ART_DIRECTION.md`, `docs/CHECKLIST.md` — creative brief, decisions and status.
- `CLAUDE.md` — guidance for future development sessions.

Nothing is deployed by these scripts.
