<template>
  <span class="ink-image">
    <img ref="img" v-bind="$attrs" />
    <canvas v-if="covered" ref="canvas" aria-hidden="true"></canvas>
  </span>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { Ink, reducedMotion } from '../../utils/ink.js'

/** An image that bleeds in like ink the first time it is seen. A plain image under reduced motion. */
defineOptions({ inheritAttrs: false })
const props = defineProps({ origin: { type: Array, default: () => [0.35, 0.45] }, seed: { type: Number, default: 0 }, delay: { type: Number, default: 0 } })
const img = ref(null)
const canvas = ref(null)
const covered = ref(!reducedMotion())
let ink, observer, timer, safety

function reveal() {
  observer?.disconnect()
  if (!ink) return
  timer = setTimeout(async () => { await ink?.play(1, 1500); covered.value = false }, props.delay)
}
onMounted(() => {
  if (!covered.value) return
  ink = new Ink(canvas.value, { origin: props.origin, seed: props.seed, drain: true })
  // Never leave an image hidden: if it fails to load or the observer never fires, clear the cover.
  safety = setTimeout(() => { covered.value = false }, 12000)
  observer = new IntersectionObserver(entries => {
    if (!entries.some(e => e.isIntersecting)) return
    observer.disconnect()
    const el = img.value
    if (el.complete) reveal()
    else { el.addEventListener('load', reveal, { once: true }); el.addEventListener('error', reveal, { once: true }) }
  }, { threshold: 0.2 })
  observer.observe(img.value)
})
onBeforeUnmount(() => { observer?.disconnect(); clearTimeout(timer); clearTimeout(safety); ink?.stop(); ink = null })
</script>

<style scoped>
.ink-image { position: relative; display: block; overflow: hidden; }
.ink-image canvas { position: absolute; inset: -1px; width: calc(100% + 2px); height: calc(100% + 2px); pointer-events: none; }
</style>
