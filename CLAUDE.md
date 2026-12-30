# Portfolio guidance — The Space Between

## Portfolio owner and source of truth
- This portfolio is for **Abdul Mueed**, Senior Software Engineer, based in Erlangen, Germany.
- Public copy and project details live in `src/data/profile.js`. Keep claims grounded in the content supplied in this repository; do not invent metrics, credentials, responsibilities or links.
- The current resume source is `resume/resume.html`; regenerate the public PDF with `node scripts/build-resume.mjs` after editing it.
- Portfolio and project artwork is temporary and should be replaced when Abdul supplies his own images. Do not describe the current placeholder artwork as production screenshots.
- Current professional timeline: Siemens Energy (Mar 2026–Present), Nakisa (Feb–Oct 2025), Redmath (Aug 2022–Feb 2025), EzBridge (Jun 2021–Aug 2022). The pasted data also mentioned alternate Nakisa and Redmath end dates; use the dates in the main entries until Abdul clarifies them.
- Omit the ongoing M.Sc. in Data Science from public education copy; the supplied instructions explicitly say not to include present education status/details in application materials.

## Stack
Vue 3 + Vite (plain JavaScript), Three.js, GSAP + ScrollTrigger. Hash routing; no router library. Puppeteer-core is used by browser scripts.

## Creative concept
**THE SPACE BETWEEN** is an immersive, scroll-driven portfolio. Its signature object is **THE IMPOSSIBLE FOLD**: a ring of 140 slender gold blades whose direction turns once around the loop, held on a thin line of light, with an empty centre. The blades move in 28 groups of five. The visitor passes through the opening iris, then sees the blades become gallery architecture before the fold reassembles above still water.

Chapters: 01 Arrival 0–.18 · 02 Transformation + passage .18–.47 · 03 Selected Work .47–.755 · 04 The Engineer .755–.85 · 05 The Person .85–.925 · 06 Final scene .925–1.

## Architecture
- `src/App.vue` — mode, hash routing, menu and case-study orchestration.
- `src/data/profile.js` — public copy, experience and case studies.
- `src/components/experience/` — WebGL stage and chapter overlays.
- `src/components/` — case studies, static fallback and interface components.
- `src/experience/` — renderer, director, camera, world, materials and input.
- `scripts/prerender-plugin.mjs` — crawlable case-study pages from `profile.js`.

## Animation rules
- The Director owns animated scene values. Add tracks to `TRACKS` in `src/experience/director/Director.js`; UI-local exceptions are documented there.
- Scene motion is a pure function of progress (+ time for ambient breath), so reverse scrolling is exact.
- Camera keyframes are in `src/experience/director/keyframes.js`, with desktop and mobile sets. Keep `docs/STORYBOARD.md` in sync.
- DOM overlays read the same damped progress. Use native scrolling; do not hijack it.

## Commands
```sh
npm install
npm run dev
npm run build && npm run preview
node scripts/verify.mjs <url> --part=desktop
npm run verify
node scripts/shots.mjs out 1440 900 0,0.5,1 high
node scripts/record.mjs desktop 30
```

Headless Chrome on this machine reports `prefers-reduced-motion: reduce`; browser scripts emulate `no-preference`.
