<template>
  <main class="static" id="journey">
    <p v-if="notice" class="notice mono" role="note">
      <span>{{ notice }}</span>
      <button v-if="canCinematic" type="button" class="ink-link" @click="$emit('switch-mode', 'experience')">Enter the cinematic experience →</button>
    </p>

    <header class="s-hero">
      <div class="s-hero-text">
        <p class="mono kicker">The Space Between — a portfolio</p>
        <h1 class="display s-name">{{ profile.name }}</h1>
        <p class="display s-role">{{ profile.role }}</p>
        <p class="s-line serif-italic">The space between an idea and a working product.</p>
        <p class="s-where">{{ profile.proof }}</p>
        <p class="s-where">{{ profile.roleLong }}. Based in {{ profile.location }}.</p>
      </div>
      <figure v-if="stillOk" class="s-still">
        <img :src="stillSrc" alt="Rendered still of The Impossible Fold, a ring of slender gold blades and the portfolio's signature sculpture" width="1600" height="1000" @error="stillOk = false" />
      </figure>
    </header>

    <div class="s-glance"><AtAGlance uid="static-glance" /></div>

    <section id="work" class="s-section" aria-labelledby="s-work">
      <h2 id="s-work" class="mono s-h">03 — Selected Work</h2>
      <ol class="s-work">
        <li v-for="(p, i) in projects" :key="p.id" :style="{ '--project-accent': p.accent }">
          <div class="s-item">
            <a :href="`#/work/${p.id}`" class="s-media" :aria-label="`Read the ${p.title} case study`">
              <InkImage :src="p.concept ? conceptDataURL(p.id) : p.image" :alt="`${p.title} — project display image`" width="1440" height="960" :seed="i * 2.3" decoding="async" />
            </a>
            <span class="mono s-idx">{{ p.index }} — {{ p.kicker }}</span>
            <span class="display s-title">
              <a v-if="p.links[0]" :href="p.links[0].href" target="_blank" rel="noopener noreferrer">{{ p.title }}<span class="sr-only"> (opens project website in a new tab)</span></a>
              <template v-else>{{ p.title }}</template>
            </span>
            <span class="s-role-line">{{ p.role }}</span>
            <a class="mono s-open" :href="p.links[0]?.href || `#/work/${p.id}`" :target="p.links[0] ? '_blank' : null" :rel="p.links[0] ? 'noopener noreferrer' : null">{{ p.links[0] ? `${p.links[0].label} ↗` : 'Read the case study →' }}</a>
          </div>
        </li>
      </ol>
      <nav class="s-explore" aria-label="Explore more projects">
        <span class="mono s-explore-label">Explore more</span>
        <a v-for="directory in projectDirectories" :key="directory.href" :href="directory.href" target="_blank" rel="noopener noreferrer">{{ directory.label }} ↗</a>
      </nav>
    </section>

    <section id="experience" class="s-section s-two" aria-labelledby="s-eng">
      <div>
        <h2 id="s-eng" class="mono s-h">04 — The Engineer</h2>
        <p class="display s-big">Distributed systems, <span class="serif-italic">built to scale.</span></p>
        <p class="s-soft">{{ expertise.statement }}</p>
        <p class="s-soft s-also"><span class="mono">Also</span> {{ expertise.additional.join(' · ') }}</p>
        <RxMarbles class="s-marbles" />
      </div>
      <ol class="s-timeline">
        <li v-for="e in experience" :key="e.id">
          <span class="mono">{{ e.period }}</span>
          <strong>{{ e.role }} — {{ e.org }}</strong>
          <span v-if="e.note" class="s-soft">{{ e.note }}</span>
        </li>
      </ol>
    </section>

    <section id="about" class="s-section s-two" aria-labelledby="s-about">
      <figure class="s-portrait"><img :src="profile.portrait" :alt="`Portrait of ${profile.name}`" width="810" height="1080" loading="lazy" /></figure>
      <div>
        <h2 id="s-about" class="mono s-h">05 — The Person</h2>
        <p class="display s-big">Product founder, <span class="serif-italic">enterprise engineer.</span></p>
        <p v-for="(line, i) in story" :key="i" class="s-soft">{{ line }}</p>
      </div>
    </section>

    <section id="contact" class="s-contact" aria-labelledby="s-contact">
      <p class="mono">06 — Contact</p>
      <h2 id="s-contact" class="display s-final">LET'S MAKE SOMETHING REMARKABLE.</h2>
      <p class="s-avail">{{ profile.availability }}</p>
      <ClientOffer class="s-offer" />
      <ContactLinks variant="light" />
      <p class="mono colophon">© 2026 {{ profile.fullName }} · {{ profile.location }}</p>
    </section>
  </main>
</template>

<script setup>
import { ref } from 'vue'
import { expertise, experience, profile, projectDirectories, projects, story } from '../data/profile.js'
import { conceptDataURL } from '../experience/world/conceptArt.js'
import ContactLinks from './ui/ContactLinks.vue'
import AtAGlance from './ui/AtAGlance.vue'
import ClientOffer from './ui/ClientOffer.vue'
import RxMarbles from './ui/RxMarbles.vue'
import InkImage from './ui/InkImage.vue'

defineProps({ notice: String, canCinematic: Boolean })
defineEmits(['switch-mode'])
const stillOk = ref(true)
const stillSrc = "/images/fold-still.webp"
</script>

<style scoped>
.static { padding-top: 88px; }
.notice {
  margin: 0 var(--gutter) 24px; padding: 14px 18px; border: 1px solid var(--line);
  display: flex; flex-wrap: wrap; gap: 10px 22px; align-items: center; color: var(--ink-soft); text-transform: none; letter-spacing: 0.02em;
}
.notice button { background: none; border: 0; color: var(--ivory); cursor: pointer; padding: 8px 0; font: inherit; }
.kicker { color: var(--ink-soft); margin-bottom: 22px; }
.s-hero { display: grid; grid-template-columns: 1fr 1.1fr; gap: var(--gutter); align-items: center; padding: clamp(24px, 6vh, 80px) var(--gutter) clamp(48px, 10vh, 120px); }
.s-name { font-size: clamp(3rem, 1rem + 8vw, 9.5rem); font-weight: 200; letter-spacing: 0.04em; }
.s-role { font-size: var(--step-1); margin-top: 16px; letter-spacing: 0.06em; }
.s-line { font-size: var(--step-2); margin-top: 28px; color: var(--gold); }
.s-where { margin-top: 18px; color: var(--ink-soft); max-width: 46ch; }
.s-still img { width: 100%; height: auto; border-radius: 20px; }
.s-glance { padding: 0 var(--gutter) clamp(48px, 9vh, 100px); max-width: 980px; }
.s-marbles { margin-top: 32px; }
.s-offer { margin-bottom: 36px; }
.s-section { padding: clamp(56px, 12vh, 140px) var(--gutter); border-top: 1px solid var(--line); }
.s-h { color: var(--ink-faint); margin-bottom: 32px; font-weight: 400; }
.s-work { list-style: none; padding: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: clamp(28px, 4vw, 64px); }
.s-item { display: grid; gap: 10px; text-decoration: none; }
.s-media { display: block; overflow: hidden; border: 1px solid color-mix(in srgb, var(--project-accent) 60%, transparent); border-radius: 16px; }
.s-media :deep(img) { aspect-ratio: 3 / 2; object-fit: cover; width: 100%; transition: transform 1s var(--ease-out); }
.s-item:hover :deep(img) { transform: scale(1.03); }
.s-idx { color: var(--project-accent); margin-top: 8px; }
.s-title { font-size: var(--step-3); font-weight: 250; }
.s-title a { color: inherit; text-decoration-color: transparent; text-decoration-thickness: 1px; text-underline-offset: .12em; }
.s-title a:hover, .s-title a:focus-visible { text-decoration-color: var(--project-accent); }
.s-role-line { color: var(--ink-soft); }
.s-open { color: var(--project-accent); }
.s-explore { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; margin-top: clamp(32px, 5vw, 64px); padding-top: 22px; border-top: 1px solid var(--line); }
.s-explore-label { color: var(--ink-faint); margin-right: 4px; }
.s-explore a { display: inline-flex; align-items: center; min-height: 42px; padding: 0 16px; border: 1px solid var(--line); border-radius: 999px; color: var(--ivory); text-decoration: none; transition: background .25s, color .25s, border-color .25s; }
.s-explore a:hover, .s-explore a:focus-visible { background: var(--gold); border-color: var(--gold); color: var(--espresso); }
.s-two { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(28px, 6vw, 110px); align-items: start; }
.s-big { font-size: var(--step-3); font-weight: 250; margin-bottom: 22px; }
.s-big .serif-italic { color: var(--gold); font-stretch: normal; }
.s-soft { color: var(--ink-soft); margin-top: 10px; max-width: 60ch; }
.s-also .mono { margin-right: 8px; color: var(--ink-faint); }
.s-timeline { list-style: none; padding: 0; }
.s-timeline li { display: grid; gap: 4px; padding: 18px 0; border-top: 1px solid var(--line); }
.s-timeline .mono { color: var(--ink-faint); }
.s-portrait { max-width: 360px; aspect-ratio: 3 / 4; overflow: hidden; border-radius: 16px; background: var(--portrait-backdrop); box-shadow: 0 14px 40px rgba(0, 0, 0, 0.28); }
.s-portrait img { width: 100%; height: 100%; object-fit: cover; object-position: center 12%; filter: none; mix-blend-mode: normal; transform: scale(1.12); transform-origin: center 12%; }
.s-contact { background: radial-gradient(80% 75% at 90% 0%, rgba(47, 180, 99, 0.18), transparent 68%), linear-gradient(145deg, var(--espresso), #1a251e 72%, var(--espresso)); color: var(--ivory); padding: clamp(64px, 14vh, 160px) var(--gutter) var(--gutter); border-top: 2px solid var(--amber); }
.s-final { font-size: clamp(2.4rem, 0.8rem + 6.6vw, 8.6rem); font-weight: 250; letter-spacing: -0.03em; margin: 22px 0 28px; max-width: 14ch; }
.s-avail { margin-bottom: 30px; color: var(--ink-soft); }
.colophon { margin-top: 26px; opacity: 0.82; }
@media (max-width: 800px) {
  .s-hero, .s-two, .s-work { grid-template-columns: 1fr; }
}
</style>
