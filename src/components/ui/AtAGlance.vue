<template>
  <section class="glance glass" :aria-labelledby="`${uid}-title`">
    <div class="g-top">
      <span class="g-face"><img :src="profile.portrait" :alt="`Portrait of ${profile.name}`" width="810" height="1080" loading="lazy" decoding="async" /></span>
      <div>
      <p class="mono g-kicker">At a glance — for recruiters</p>
      <h2 :id="`${uid}-title`" class="g-title">{{ atAGlance.headline }}</h2>
      </div>
    </div>
    <dl class="g-facts">
      <div v-for="f in atAGlance.facts" :key="f.label">
        <dt class="mono">{{ f.label }}</dt>
        <dd>{{ f.value }}</dd>
      </div>
    </dl>
    <ul class="g-highlights">
      <li v-for="(h, i) in atAGlance.highlights" :key="i">{{ h }}</li>
    </ul>
    <h3 class="mono g-sub">How I work</h3>
    <ol class="g-steps">
      <li v-for="s in approach" :key="s.title">
        <strong>{{ s.title }}</strong>
        <span>{{ s.text }}</span>
      </li>
    </ol>
    <h3 class="mono g-sub">Certifications</h3>
    <ul class="g-certs">
      <li v-for="c in certifications" :key="c.name">
        <a v-if="c.href" :href="c.href" target="_blank" rel="noopener noreferrer">
          <img :src="c.image" alt="" width="720" height="480" loading="lazy" decoding="async" />
          {{ c.name }} ↗<span class="sr-only"> (opens certificate image in a new tab)</span>
        </a>
        <template v-else>{{ c.name }}</template>
        <span class="g-issuer">{{ c.issuer }}</span>
      </li>
    </ul>
    <a class="g-certs-more" :href="certificationDirectory.href" target="_blank" rel="noopener noreferrer">{{ certificationDirectory.label }} ↗</a>
    <div class="g-actions">
      <a class="btn-gold" :href="profile.links.resume" target="_blank" rel="noopener noreferrer" @click="trackContact('resume')">
        View resume <span aria-hidden="true">↗</span><span class="sr-only"> (opens in a new tab)</span>
      </a>
      <a class="mono ink-link" :href="profile.links.linkedin" target="_blank" rel="noopener noreferrer" @click="trackContact('linkedin')">LinkedIn ↗<span class="sr-only"> (opens in a new tab)</span></a>
      <a class="mono ink-link" :href="profile.links.email" @click="trackContact('email')">{{ profile.email }}</a>
    </div>
  </section>
</template>

<script setup>
import { approach, atAGlance, certificationDirectory, certifications, profile } from '../../data/profile.js'
import { trackContact } from '../../utils/tracking.js'

defineProps({ uid: { type: String, default: 'glance' } })
</script>

<style scoped>
.glance { display: grid; gap: 22px; padding: clamp(20px, 2.4vw, 32px); }
.g-top { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 18px; align-items: center; }
.g-face { width: 84px; height: 84px; border-radius: 50%; overflow: hidden; background: var(--portrait-backdrop); box-shadow: 0 0 0 1px var(--gold), 0 8px 24px rgba(0, 0, 0, 0.25); }
.g-face img { width: 100%; height: 100%; object-fit: cover; object-position: center 12%; filter: none; mix-blend-mode: normal; transform: scale(1.3); transform-origin: center 12%; }
.g-kicker { color: var(--gold); margin-bottom: 10px; }
.g-title { font-size: var(--step-2); font-stretch: 112%; font-weight: 300; line-height: 1.1; }
.g-facts { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px 24px; margin: 0; }
.g-facts dt { color: var(--ink-faint); margin-bottom: 4px; }
.g-facts dd { margin: 0; font-size: var(--step--1); line-height: 1.45; color: var(--ink-soft); }
.g-highlights { padding: 0; list-style: none; display: grid; gap: 8px; }
.g-highlights li { position: relative; padding-left: 20px; font-size: var(--step--1); line-height: 1.5; }
.g-highlights li::before { content: ''; position: absolute; left: 0; top: 0.7em; width: 10px; height: 1px; background: var(--gold); }
.g-sub { color: var(--gold); font-weight: 400; margin: 6px 0 -8px; }
.g-steps { list-style: none; padding: 0; margin: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px 28px; }
.g-steps li { display: grid; gap: 4px; align-content: start; font-size: var(--step--1); line-height: 1.5; }
.g-steps strong { font-size: var(--step-0); font-stretch: 112%; font-weight: 450; }
.g-steps span { color: var(--ink-soft); }
.g-certs { list-style: none; padding: 0; margin: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px 20px; font-size: var(--step--1); line-height: 1.45; }
.g-certs a { color: inherit; text-decoration: none; }
.g-certs a:hover, .g-certs a:focus-visible { color: var(--gold); }
.g-certs img { display: block; width: 100%; height: auto; aspect-ratio: 16 / 9; object-fit: contain; object-position: center; padding: 4px; background: #f1f3f2; border-radius: 10px; border: 1px solid var(--line); margin-bottom: 8px; }
.g-issuer { display: block; color: var(--ink-faint); }
.g-certs-more { justify-self: start; display: inline-flex; align-items: center; min-height: 40px; padding: 0 15px; border: 1px solid var(--line); border-radius: 999px; color: var(--ivory); text-decoration: none; }
.g-certs-more:hover, .g-certs-more:focus-visible { color: var(--espresso); background: var(--gold); border-color: var(--gold); }
.g-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 14px 22px; }
@media (max-width: 560px) { .g-facts, .g-steps { grid-template-columns: 1fr; } .g-certs { gap: 18px 14px; } }
</style>
