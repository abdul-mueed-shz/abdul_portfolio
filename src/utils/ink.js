/**
 * Ink reveal for the DOM. A small canvas (about 300 px wide, scaled up by the browser) holds an "arrival
 * time" map: distance from a drop plus layered noise. Playing it floods the element with ink, or lets
 * the ink drain away from an image, with a wet gold rim. No dependencies, no filters, about 1 ms per frame.
 */
const hash = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s) }
function noise(x, y) {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf)
  const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1)
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v
}
const fbm = (x, y) => noise(x, y) * 0.52 + noise(x * 2.1 + 5, y * 2.1 + 9) * 0.28 + noise(x * 4.3 + 2, y * 4.3 + 7) * 0.2
const clamp01 = v => (v < 0 ? 0 : v > 1 ? 1 : v)

const INK = [21, 14, 10]
const RIM = [221, 177, 92]
export const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches

export class Ink {
  /**
   * @param {HTMLCanvasElement} canvas
   * @param {{ origin?: [number, number], drain?: boolean, seed?: number }} options
   *   origin: where the drop lands (0..1). drain: ink covers the element first, then clears.
   */
  constructor(canvas, { origin = [0.5, 0.5], drain = false, seed = 0 } = {}) {
    this.canvas = canvas
    this.drain = drain
    const box = canvas.getBoundingClientRect()
    const aspect = clamp01((box.height || 2) / (box.width || 3) / 2.4) * 2.4 || 0.66
    const w = (canvas.width = aspect > 1 ? 180 : 300)
    const h = (canvas.height = Math.max(8, Math.round(w * aspect)))
    this.ctx = canvas.getContext('2d')
    this.image = this.ctx.createImageData(w, h)
    this.map = new Float32Array(w * h)
    let lo = Infinity, hi = -Infinity
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const u = x / w, v = y / w
      const d = Math.hypot(u - origin[0], v - origin[1] * aspect)
      const m = d * 0.95 + fbm(u * 6 + seed, v * 6 + seed) * 0.62 + noise(u * 34, v * 34 + seed) * 0.05
      this.map[y * w + x] = m
      if (m < lo) lo = m
      if (m > hi) hi = m
    }
    for (let i = 0; i < this.map.length; i++) this.map[i] = (this.map[i] - lo) / (hi - lo)
    this.t = 0
    this.draw(0)
  }

  draw(t) {
    this.t = t
    const { map, image, drain } = this
    const px = image.data
    const front = t * 1.14
    for (let i = 0, j = 0; i < map.length; i++, j += 4) {
      const lead = front - map[i]
      const wet = clamp01(lead / 0.05)
      const rim = lead > 0 && t < 1 ? wet * (1 - clamp01((lead - 0.02) / 0.09)) : 0
      for (let c = 0; c < 3; c++) px[j + c] = INK[c] + (RIM[c] - INK[c]) * rim
      px[j + 3] = 255 * (drain ? Math.max(1 - wet, rim * 0.8) : wet)
    }
    this.ctx.putImageData(image, 0, 0)
  }

  /** Animate to `to` (0 or 1). Resolves when finished; jumps when the visitor prefers reduced motion. */
  play(to = 1, duration = 1000) {
    cancelAnimationFrame(this.raf)
    if (reducedMotion()) { this.draw(to); return Promise.resolve() }
    const from = this.t, start = performance.now()
    return new Promise(resolve => {
      const step = now => {
        const k = clamp01((now - start) / duration)
        this.draw(from + (to - from) * (k * k * (3 - 2 * k)))
        if (k < 1) this.raf = requestAnimationFrame(step)
        else resolve()
      }
      this.raf = requestAnimationFrame(step)
    })
  }

  stop() { cancelAnimationFrame(this.raf) }
}
