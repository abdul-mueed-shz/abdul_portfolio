<template>
  <Transition name="case" appear :duration="{ enter: 1150, leave: 800 }" @enter="floodIn" @after-enter="onEntered" @before-leave="$emit('leaving')" @leave="drainOut">
    <article
      v-if="project"
      :key="project.id"
      ref="root"
      class="case"
      role="dialog"
      aria-modal="true"
      :aria-labelledby="`case-title-${project.id}`"
      :style="{ '--accent': project.accent, '--accent-ink': project.accentInk }"
      tabindex="-1"
      @keydown="onKeydown"
    >
      <canvas class="case-ink" aria-hidden="true"></canvas>
      <div ref="scroller" class="case-scroll">
        <div class="case-bar">
          <button ref="backButton" class="back mono glass glass-pill" type="button" @click="$emit('close')">
            <span aria-hidden="true">←</span> Back to the exhibition
          </button>
          <span class="mono position">{{ project.index }} / {{ String(projects.length).padStart(2, '0') }}</span>
        </div>

        <header class="case-hero">
          <p class="mono kicker"><span class="dot" aria-hidden="true"></span>{{ project.kicker }}</p>
          <h1 :id="`case-title-${project.id}`" class="display title">{{ project.title }}</h1>
          <dl class="facts">
            <div><dt class="mono">Role</dt><dd>{{ project.role }}</dd></div>
            <div><dt class="mono">Context</dt><dd>{{ project.org }}</dd></div>
            <div><dt class="mono">Period</dt><dd>{{ project.period }}</dd></div>
          </dl>
        </header>

        <figure class="case-media">
          <div class="frame">
            <InkImage :key="project.id" :src="heroSrc" :alt="heroAlt" :seed="idx * 2.3" :delay="650" width="1440" height="960" decoding="async" />
          </div>
          <figcaption class="mono">{{ project.imageCaption || `Illustrative portfolio artwork for ${project.title}; project imagery can be added later.` }}</figcaption>
        </figure>

        <div class="case-body">
          <section class="lead">
            <h2 class="mono">Overview</h2>
            <p class="lead-text">{{ project.overview }}</p>
          </section>

          <section class="split">
            <div>
              <h2 class="mono">The problem</h2>
              <p>{{ project.problem }}</p>
            </div>
            <div>
              <h2 class="mono">My role</h2>
              <p>{{ project.responsibility }}</p>
            </div>
          </section>

          <section>
            <h2 class="mono">Key features</h2>
            <ol class="numbered">
              <li v-for="(f, i) in project.features" :key="i"><span class="mono n">{{ String(i + 1).padStart(2, '0') }}</span><span>{{ f }}</span></li>
            </ol>
          </section>

          <figure v-if="project.gallery" class="case-gallery">
            <InkImage v-for="(src, i) in project.gallery" :key="src" :src="src" :seed="i + 4" :origin="[0.6 - i * 0.3, 0.5]" :alt="`${project.title} — public product page, detail ${i + 1}`" width="1440" height="960" loading="lazy" decoding="async" />
            <figcaption class="mono">Public product pages of {{ project.title }}.</figcaption>
          </figure>

          <section class="split">
            <div>
              <h2 class="mono">Engineering challenges</h2>
              <ul class="ticks"><li v-for="(c, i) in project.challenges" :key="i">{{ c }}</li></ul>
            </div>
            <div>
              <h2 class="mono">Implementation</h2>
              <ul class="ticks"><li v-for="(c, i) in project.implementation" :key="i">{{ c }}</li></ul>
            </div>
          </section>

          <section class="outcomes">
            <h2 class="mono">Results and deliverables</h2>
            <ul><li v-for="(o, i) in project.outcomes" :key="i">{{ o }}</li></ul>
          </section>

          <section class="stack">
            <h2 class="mono">Stack</h2>
            <p>{{ project.stack.join('  ·  ') }}</p>
          </section>

          <section v-if="project.links.length" class="links">
            <h2 class="mono">Live</h2>
            <ul>
              <li v-for="l in project.links" :key="l.href">
                <a :href="l.href" target="_blank" rel="noopener noreferrer">{{ l.label }} <span aria-hidden="true">↗</span><span class="sr-only">(opens in a new tab)</span></a>
              </li>
            </ul>
          </section>
          <p v-else class="mono private-note">Internal enterprise software — no public link.</p>
          <p v-if="permalink" class="mono permalink">Shareable page: <a class="ink-link" :href="permalink">{{ permalink }}</a></p>
        </div>

        <nav class="case-next" aria-label="More case studies">
          <a :href="`#/work/${prev.id}`" class="prev"><span class="mono">Previous</span><span class="t">{{ prev.title }}</span></a>
          <a :href="`#/work/${next.id}`" class="next"><span class="mono">Next</span><span class="t">{{ next.title }}</span></a>
        </nav>
      </div>
    </article>
  </Transition>
</template>

<script setup>
import { computed, nextTick, ref, watch } from 'vue'
import { projects } from '../data/profile.js'
import { Ink } from '../utils/ink.js'
import InkImage from './ui/InkImage.vue'
import { conceptDataURL } from '../experience/world/conceptArt.js'

const props = defineProps({ project: Object })

/**
 * Ink reveal. A drop of ink lands where the exhibit stood (they alternate sides) and floods the screen;
 * the page is written on top of it. Closing drains the ink back into the same drop.
 */
const inks = new WeakMap()
const originOf = i => [i % 2 ? 0.36 : 0.64, 0.42 + (i % 3) * 0.08]
function floodIn(el) {
  const ink = new Ink(el.querySelector('.case-ink'), { origin: originOf(idx.value), seed: idx.value * 5.1 })
  inks.set(el, ink)
  ink.play(1, 950)
}
function drainOut(el) {
  // Moving straight to another case study: this page stays solid while the next one floods over it.
  if (props.project) { el.classList.add('is-under'); return }
  const ink = inks.get(el)
  if (!ink) return
  ink.draw(1)
  ink.play(0, 760)
}
const emit = defineEmits(['close', 'entered', 'leaving'])
const root = ref(null)
const scroller = ref(null)
const backButton = ref(null)

const idx = computed(() => projects.findIndex(p => p.id === props.project?.id))
const next = computed(() => projects[(idx.value + 1) % projects.length])
const prev = computed(() => projects[(idx.value - 1 + projects.length) % projects.length])
// Prerendered, crawlable copy of this case study (built by scripts/prerender-plugin.mjs)
const permalink = computed(() => (import.meta.env.PROD && props.project ? `/work/${props.project.id}/` : null))
const heroSrc = computed(() => (props.project?.concept ? conceptDataURL(props.project.id) : props.project?.image))
const heroAlt = computed(() => `${props.project?.title} — illustrative portfolio artwork`)

function onEntered() {
  emit('entered')
  backButton.value?.focus({ preventScroll: true })
}

watch(() => props.project?.id, async (id, old) => {
  if (id && old) {
    await nextTick()
    scroller.value?.scrollTo({ top: 0 })
    backButton.value?.focus({ preventScroll: true })
  }
})

function onKeydown(e) {
  if (e.key === 'Escape') { e.preventDefault(); emit('close'); return }
  if (e.key !== 'Tab') return
  const list = [...root.value.querySelectorAll('a[href], button')]
  const first = list[0], last = list[list.length - 1]
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
}
</script>

<style scoped>
.case {
  position: fixed;
  inset: 0;
  z-index: 70;
  background: var(--project-primary);
  color: var(--ivory);
  outline: none;
}
.case::before {
  content: '';
  position: fixed; inset: 0;
  background:
    radial-gradient(70% 45% at 80% 0%, color-mix(in srgb, var(--accent) 16%, transparent), transparent 70%),
    radial-gradient(50% 40% at 0% 30%, color-mix(in srgb, var(--project-primary) 88%, var(--accent)), transparent 70%);
  pointer-events: none;
}
.case-ink { position: absolute; inset: 0; width: 100%; height: 100%; visibility: hidden; }
.case-enter-active, .case-leave-active { background: transparent; }
.case-enter-active .case-ink, .case-leave-active .case-ink { visibility: visible; }
.case-leave-active { pointer-events: none; } /* the outgoing page never takes a click meant for the next one */
.case-leave-active .case-bar > * { pointer-events: none; }
.case-leave-active.is-under { background: var(--project-primary); z-index: 69; }
.case-leave-active.is-under .case-ink { visibility: hidden; }
.case-scroll {
  position: relative;
  height: 100%;
  overflow-y: auto;
  overscroll-behavior: contain;
  -webkit-overflow-scrolling: touch;
}
.case-bar {
  position: sticky; top: 0; z-index: 2;
  display: flex; justify-content: space-between; align-items: center;
  padding: clamp(14px, 2.4vw, 30px) var(--gutter);
  pointer-events: none;
}
.case-bar > * { pointer-events: auto; }
.back {
  border: 0; cursor: pointer; min-height: 46px; padding: 0 22px; color: var(--ivory);
  display: inline-flex; gap: 10px; align-items: center;
}
.back:hover span { transform: translateX(-4px); }
.back span { transition: transform 0.4s var(--ease-out); }
.position { opacity: 0.75; }

.case-hero { padding: clamp(32px, 8vh, 96px) var(--gutter) clamp(28px, 5vh, 56px); max-width: 1500px; }
.kicker { display: flex; align-items: center; gap: 12px; color: var(--ink-soft); margin-bottom: 22px; }
.dot { width: 8px; height: 8px; border-radius: 50%; background: var(--accent); box-shadow: 0 0 0 4px color-mix(in srgb, var(--accent) 20%, transparent); }
.title { font-size: clamp(2.6rem, 1.4rem + 6vw, 8.4rem); font-weight: 250; letter-spacing: -0.03em; overflow-wrap: anywhere; }
.facts { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; margin-top: clamp(28px, 5vh, 56px); max-width: 1100px; }
.facts dt { opacity: 0.68; margin-bottom: 8px; }
.facts dd { margin: 0; font-size: var(--step-0); }

.case-media { padding: 0 var(--gutter); }
.frame {
  position: relative;
  border: 1px solid var(--line);
  border-radius: 18px;
  padding: clamp(8px, 1.2vw, 16px);
  background: linear-gradient(145deg, color-mix(in srgb, var(--project-primary) 82%, var(--accent)), var(--project-primary));
  box-shadow: 0 40px 80px -40px rgba(0, 0, 0, 0.8);
}
.frame :deep(.ink-image) { border-radius: 8px; }
.frame :deep(img) { width: 100%; height: auto; aspect-ratio: 3 / 2; object-fit: cover; }
figcaption { margin-top: 14px; color: var(--ink-faint); text-transform: none; letter-spacing: 0.02em; }

.case-body { padding: clamp(48px, 10vh, 120px) var(--gutter); display: grid; gap: clamp(48px, 9vh, 110px); max-width: 1500px; }
h2.mono { color: var(--ink-faint); margin-bottom: 18px; font-weight: 400; }
.lead-text { font-family: var(--font-serif); font-size: clamp(1.6rem, 1.1rem + 2.1vw, 3.2rem); line-height: 1.15; max-width: 30ch; }
.split { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(28px, 6vw, 96px); }
.split p, .ticks { color: var(--ink-soft); max-width: 58ch; }
.numbered { list-style: none; padding: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0 clamp(28px, 6vw, 96px); }
.numbered li { display: grid; grid-template-columns: 3em 1fr; gap: 10px; padding: 18px 0; border-top: 1px solid var(--line); }
.numbered .n { color: var(--accent); padding-top: 3px; }
.ticks { list-style: none; padding: 0; display: grid; gap: 12px; }
.ticks li { padding-left: 22px; position: relative; }
.ticks li::before { content: ''; position: absolute; left: 0; top: 0.72em; width: 10px; height: 1px; background: var(--accent); }
.case-gallery { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.case-gallery :deep(.ink-image) { border-radius: 12px; }
.case-gallery :deep(img) { width: 100%; border: 1px solid var(--line); aspect-ratio: 3 / 2; object-fit: cover; }
.case-gallery figcaption { grid-column: 1 / -1; }
.outcomes ul { list-style: none; padding: 0; display: grid; gap: 4px; }
.outcomes li { font-size: var(--step-2); font-stretch: 110%; font-weight: 300; line-height: 1.2; padding: 14px 0; border-bottom: 1px solid var(--line); }
.stack p { font-family: var(--font-mono); font-size: var(--step-0); color: var(--ink-soft); }
.links ul { list-style: none; padding: 0; display: flex; flex-wrap: wrap; gap: 12px; }
.links a {
  display: inline-flex; gap: 10px; align-items: center; min-height: 48px; padding: 0 22px;
  border: 1px solid var(--accent); border-radius: 999px; text-decoration: none;
  transition: background 0.4s var(--ease-out), color 0.4s;
}
.links a:hover, .links a:focus-visible { background: var(--accent); border-color: var(--accent); color: var(--accent-ink); }
.private-note, .permalink { color: var(--ink-faint); text-transform: none; letter-spacing: 0.02em; }

.case-next { display: grid; grid-template-columns: 1fr 1fr; border-top: 1px solid var(--line); }
.case-next a { display: grid; gap: 8px; padding: clamp(28px, 6vh, 64px) var(--gutter); text-decoration: none; transition: background 0.5s var(--ease-out); }
.case-next a:hover { background: color-mix(in srgb, var(--accent) 10%, var(--project-primary)); }
.case-next .next { text-align: right; border-left: 1px solid var(--line); }
.case-next .t { font-size: var(--step-3); font-stretch: 120%; font-weight: 250; line-height: 1; }
.case-next .mono { opacity: 0.7; }

.case::before { transition: opacity 0.6s var(--ease-out); }
.case-enter-active .case-scroll { transition: opacity 0.55s 0.5s var(--ease-out), transform 0.7s 0.45s var(--ease-out); }
.case-leave-active .case-scroll { transition: opacity 0.25s; }
.case-enter-from .case-scroll { opacity: 0; transform: translateY(26px); }
.case-leave-to .case-scroll, .case-enter-from::before, .case-leave-to::before { opacity: 0; }
.is-under .case-scroll { opacity: 1 !important; }

@media (max-width: 760px) {
  .facts, .split, .numbered, .case-gallery { grid-template-columns: 1fr; }
  .case-next { grid-template-columns: 1fr; }
  .case-next .next { text-align: left; border-left: 0; border-top: 1px solid var(--line); }
}
</style>
