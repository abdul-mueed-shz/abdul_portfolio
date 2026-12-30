<template>
  <header class="site-header" :class="{ 'is-light': light, 'is-hidden': hidden, 'over-menu': menuOpen }">
    <a class="brand" href="#/journey" @click.prevent="$emit('navigate', 'journey')" :aria-label="`${profile.name} — back to the beginning`">
      {{ profile.name }}
    </a>
    <div class="header-right">
    <a class="resume-link glass-pill" :class="light ? 'glass-light' : 'glass'" :href="profile.links.resume" target="_blank" rel="noopener noreferrer">RESUME <span aria-hidden="true">↗</span><span class="sr-only"> (opens in a new tab)</span></a>
    <button
      ref="menuButton"
      class="menu-button glass-pill"
      :class="light ? 'glass-light' : 'glass'"
      type="button"
      :aria-expanded="menuOpen"
      aria-controls="site-menu"
      @click="$emit('toggle-menu')"
    >
      <span class="menu-word">{{ menuOpen ? 'CLOSE' : 'MENU' }}</span>
      <span class="menu-plus" :class="{ open: menuOpen }" aria-hidden="true"></span>
    </button>
    </div>
  </header>
</template>

<script setup>
import { ref } from 'vue'
import { profile } from '../../data/profile.js'
defineProps({ light: Boolean, hidden: Boolean, menuOpen: Boolean })
defineEmits(['navigate', 'toggle-menu'])
const menuButton = ref(null)
defineExpose({ focusMenuButton: () => menuButton.value?.focus() })
</script>

<style scoped>
.site-header {
  position: fixed;
  inset: 0 0 auto 0;
  z-index: 60;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: clamp(14px, 2.4vw, 30px) var(--gutter);
  pointer-events: none;
  color: var(--ivory);
  transition: color 0.8s var(--ease-out), opacity 0.6s var(--ease-out), transform 0.6s var(--ease-out);
}
/* The menu scrolls under the header: fade its text out before it reaches the buttons */
.site-header.over-menu::before { content: ''; position: absolute; inset: 0 0 -14px; z-index: -1; background: linear-gradient(var(--espresso) 62%, transparent); }
.site-header.is-light { color: var(--espresso); }
.site-header.is-hidden { opacity: 0; transform: translateY(-12px); }
.site-header > * { pointer-events: auto; }
.brand {
  font: 500 var(--step--1) / 1 var(--font-display);
  font-stretch: 125%;
  letter-spacing: 0.22em;
  text-decoration: none;
  padding: 12px 0;
}
.menu-button {
  display: inline-flex;
  align-items: center;
  gap: 14px;
  border: 0;
  min-height: 46px;
  padding: 0 20px 0 22px;
  cursor: pointer;
  font: 500 var(--step--1) / 1 var(--font-display);
  font-stretch: 125%;
  letter-spacing: 0.16em;
}
.header-right { display: flex; align-items: center; gap: 10px; }
.resume-link { font: 500 var(--step--1) / 1 var(--font-display); font-stretch: 125%; letter-spacing: 0.16em; text-decoration: none; display: inline-flex; align-items: center; gap: 10px; min-height: 46px; padding: 0 22px; }
.resume-link:hover, .menu-button:hover { color: var(--gold); }
.is-light .resume-link:hover, .is-light .menu-button:hover { color: var(--copper); }
@media (max-width: 760px) { .resume-link { display: none; } }
.menu-plus { position: relative; width: 14px; height: 14px; transition: transform 0.6s var(--ease-out); }
.menu-plus::before, .menu-plus::after {
  content: ''; position: absolute; left: 0; top: 50%; width: 100%; height: 1.5px; background: currentColor;
}
.menu-plus::after { transform: rotate(90deg); }
.menu-plus.open { transform: rotate(45deg); }
.menu-button:hover .menu-plus { transform: rotate(90deg); }
.menu-button:hover .menu-plus.open { transform: rotate(135deg); }
</style>
import { profile } from '../../data/profile.js'
