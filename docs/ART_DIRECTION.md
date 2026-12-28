# Art direction and design decisions

## Research outcome

References studied in a real browser (scripted captures across scroll positions) and by reading the
articles' full text: drop.peachworlds.com, itomdev.com, bruno-simon.com (concept), the Codrops pieces on
Aurel's Grand Theater (Vue + Three + GSAP + Blender), cinematic GSAP scroll, the Blender camera-path gallery,
and "More than a portfolio". Nothing from them is reused — no geometry, textures, branding or copy.

| | What it is | What it feels like |
|---|---|---|
| 1. Webpage + CSS scroll animation | Document flow; elements fade/slide as they enter | Reading a page |
| 2. Webpage + decorative Three.js | A canvas behind or beside sections; scroll nudges an object | A page with a screensaver |
| 3. Scroll-driven WebGL environment | The canvas *is* the page; scroll moves a camera through authored space; every scene has foreground, midground, background and its own light; type is placed relative to 3D composition | Being somewhere |

What made the references work, and what we took as principles:
- **One focal object, restrained palette, darkness as material** (Drop): a single lit form in a black void;
  type partially occluded by the object; foreground framing forms (rocks) for depth; reflective ground.
- **Camera as narrator** (Codrops camera path / cinematic GSAP): separate position and look-target curves,
  one scrubbed timeline, dwell at compositions, accelerate between them.
- **World ↔ document transitions** (Aurel): readable project pages are allowed, but entering them must be a
  camera move, not a page swap.
- **Discipline over effects** (Something to Say): culling, tiers, instancing, compressed assets; nothing that
  costs frames without earning the image.

## Concept

**THE SPACE BETWEEN.** Ali's work happens between an abstract idea and a shipped product. The installation
makes that literal: a ring of gold blades is loosened, the visitor passes through its
centre, and its blades become the architecture that holds the real work.

## The Impossible Fold
- **Why it changed (December 2026):** the first Fold was a Möbius band of 28 plates in five materials with slots,
  windows and a louvre core. Ali asked for something more premium. The honest critique: too many parts competing.
  Three replacements were rendered in the real scene: a ring of blades, a winged band and a smooth ribbon. The
  ribbon read as plastic, the wing had a weak silhouette, the ring read as jewellery.
- **Why blades:** 140 repeated, slightly different edges catch the light one after another, so a small camera move
  makes a highlight travel around the whole form. It also keeps the old vocabulary: loosen, gather into an iris,
  become architecture.
- **Construction:** circular spine (radius 2.6 m); the blade direction turns 360° around the loop, so the ring closes
  without a seam. Each blade is a lens section 0.34 × 0.045 m, tapered to a fine tip, curved and twisted along its length.
  Five blades form a plate; each plate has two hinged halves (164° at rest, 104° at the iris).
- **Empty centre:** "the space between" is now literally the middle of the sculpture.

## Colour: espresso, gold and amber (December 2026 redesign)
The first version was obsidian with lavender and persimmon. It read as cool and technical. The redesign asks for
something rich and warm that a recruiter remembers: dark coffee brown instead of black, warm ivory instead of
white, and gold used the way it is used on a good object — on edges, light and one button, never on everything.
Amber is the light source (seams, sun, selected state). Copper exists only because gold text on ivory is
unreadable. Measured contrast: ivory on espresso 16.6, gold 9.6, amber 8.1, copper on ivory 6.1, copper on the
finale sky 5.1.

## The five effects, and the five left out
| Used | Where | Why it belongs |
|---|---|---|
| Portal zoom | Iris passage | The story already has a doorway; now it feels like going through one. |
| Sunset scroll | Whole journey | Gives the scroll a clock: night, dusk in the hall, golden day at the end. |
| Ink reveal | Exhibits, case studies | Work appears like ink on paper; one transition instead of six different ones. |
| Liquid glass | Captions, panels, header, menu | Text stays readable over a moving 3D scene. |
| Pond ripple | Finale | A quiet last moment that answers the visitor's hand beside the contact links. |

Left out: paper burn, glass shatter (destructive mood next to "hire me"), silk page (fights the hard metal
blades), particle text (named anti-pattern, hard to read), flashlight mode (the arrival already has a
pointer-following lamp, and hiding content from recruiters is a bad trade).

## Materials
Sculpture: one gold (roughness 0.3) with vertex colour from bronze to pale gold. Exhibits: champagne gold, dark bronze,
ivory porcelain, translucent amber glass. Architecture: espresso stone. The premium look comes from roughness contrast and environment reflections from a designed warm studio
environment (softboxes) — not from emissive glow.

## Light and atmosphere
- Toe-free Khronos Neutral tone mapping (stock Neutral crushed the darks — measured, then fixed).
- Arrival: warm key spot, orbiting amber sweep light, champagne rim, soft stage beam, dense fog that
  hides the hall. Passage: seams flare, key drops. Hall: lights ignite in sequence (cones, follow spot, floor
  guide lines). A low sun stands at the end of the hall and warms it exhibit by exhibit. Finale: environment, fog, sky,
  floor and dark materials shift to golden daylight over water; a second, bright studio environment takes over.
- Bloom is high-threshold and weak; grain, vignette and slight lateral aberration in a display-referred grade.

## Typography
Archivo variable at 125% width and light weights for the name and statements (wide, architectural);
Instrument Serif italic for the human counter-voice ("Abstract", "first.", "founder."); Geist Mono for
indices and labels. The name lives in 3D (occluded and mirrored by the scene); HTML type carries meaning
and accessibility.

## Gallery
Each exhibit: real screenshot (or labelled conceptual illustration) in a graphite frame, porcelain plinth
with a printed label, a folded triptych partition made of the Fold's plates, an overhead beam, and one
signature object (channel panes, topographic peak, waveform, folded linen, polished keystone, flight arc).
Captions sit on the opposite third of the frame on desktop and at the bottom on mobile.

## Decisions log
- Hash routes (`#/work/<id>`) instead of vue-router: deep links survive any static host; no dependency.
- No Lenis: native scroll + engine damping keeps one source of truth and avoids double smoothing.
- No Blender on this machine → all geometry procedural (`foldGeometry.js`); no GLTF/Draco/KTX2 needed.
- FXAA instead of MSAA in the composer (MSAA + bloom rendered black on ANGLE/D3D11).
- Reduced motion and no-WebGL get a designed static editorial page, not a stripped canvas.
- Static mode never downloads three.js (navigation constants split from the engine).
- Fades live on the glass elements themselves: an ancestor with opacity becomes the backdrop root and kills the blur.
- Bloom high-pass clamps and drops NaN pixels: a single one spread through the blur chain and blacked out the frame.
- Transmission renders at half resolution: the finale went from 22 to 31 fps in the same headless test, with no
  visible change in the amber plates.
- Raahee copy changed from "independent product" to a freelance project built with the client, to match the resume.
