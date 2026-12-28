import { BufferGeometry, Color, Float32BufferAttribute, Matrix4, Quaternion, Vector3 } from 'three'

/**
 * The Fold's spine: a circle. The direction the blades point in turns one full revolution along the loop, so the
 * row of blades passes through the inside of the ring and comes out again without a seam.
 */
export class BandCurve {
  constructor({ a = 2.6, b = 2.6, n = 2, saddle = 0, twist0 = 0.5, turns = 1, span = 2.5, samples = 2048 } = {}) {
    Object.assign(this, { a, b, n, saddle, twist0, turns, span })
    this.lengths = new Float32Array(samples + 1)
    this.samples = samples
    let prev = this.raw(0), total = 0
    this.lengths[0] = 0
    for (let i = 1; i <= samples; i++) {
      const p = this.raw((i / samples) * Math.PI * 2)
      total += p.distanceTo(prev)
      this.lengths[i] = total
      prev = p
    }
    this.total = total
  }

  raw(th, out = new Vector3()) {
    const { a, b, n, saddle } = this
    const s = Math.sin(th), c = Math.cos(th)
    const e = 2 / n
    return out.set(
      a * Math.sign(s) * Math.pow(Math.abs(s), e),
      b * Math.sign(c) * Math.pow(Math.abs(c), e),
      saddle * Math.sin(2 * th)
    )
  }

  /** Arc-length parameter s ∈ [0,1) → angle θ. */
  theta(s) {
    s = ((s % 1) + 1) % 1
    const target = s * this.total
    let lo = 0, hi = this.samples
    while (lo < hi) {
      const mid = (lo + hi) >> 1
      if (this.lengths[mid] < target) lo = mid + 1
      else hi = mid
    }
    const i = Math.max(1, lo)
    const l0 = this.lengths[i - 1], l1 = this.lengths[i]
    const f = l1 > l0 ? (target - l0) / (l1 - l0) : 0
    return ((i - 1 + f) / this.samples) * Math.PI * 2
  }

  /** Orthonormal frame at s: T tangent, W across the band, D surface normal (thickness). */
  frame(s) {
    const th = this.theta(s)
    const p = this.raw(th)
    const T = this.raw(th + 1e-3).sub(this.raw(th - 1e-3)).normalize()
    const radial = new Vector3(p.x, p.y, 0).normalize()
    const N0 = radial.sub(T.clone().multiplyScalar(radial.dot(T))).normalize()
    const B0 = new Vector3().crossVectors(T, N0).normalize()
    const phi = this.turns * th + this.twist0
    const W = N0.clone().multiplyScalar(Math.cos(phi)).add(B0.multiplyScalar(Math.sin(phi))).normalize()
    const D = new Vector3().crossVectors(T, W).normalize()
    return { p, T, W, D, th, width: this.span, radial: new Vector3(p.x, p.y, 0).normalize() }
  }
}

/**
 * Half a plate as a small fan of slender blades. Each blade is a lens in section, tapers to a fine tip and
 * curves as it leaves the spine, so light runs along it like a drawn line. Vertex colour deepens to bronze at
 * the spine and pales towards the tip. Everything is expressed in the local frame of the plate centre.
 */
export function buildBlades(curve, s0, s1, side, frame0, {
  count = 5, nu = 16, na = 10, chord = 0.34, thickness = 0.045, pitch = 0.75, twist = 0.7, bow = 0.2, sweep = 0.55, colors
} = {}) {
  const inv = new Matrix4().makeBasis(frame0.T, frame0.W, frame0.D).invert()
  const pos = [], nor = [], col = [], idx = []
  const e1 = new Vector3(), e2 = new Vector3(), n = new Vector3(), c = new Color()
  const eps = 1e-3
  for (let b = 0; b < count; b++) {
    const f = curve.frame(s0 + ((s1 - s0) * (b + 0.5)) / count)
    const half = f.width / 2
    /** v: spine (0) to tip (1); a: angle around the lens section. */
    const point = (v, a) => {
      const k = Math.min(1, Math.abs(v))
      const taper = Math.max(0.02, Math.pow(1 - Math.pow(k, 2.4), 0.75))
      const ang = pitch + twist * v * side
      const x = Math.cos(a) * (chord / 2) * taper
      const y = Math.sin(a) * (thickness / 2) * Math.max(0.35, taper)
      return f.p.clone()
        .addScaledVector(f.W, side * v * half)
        .addScaledVector(f.D, bow * v * v + x * Math.sin(ang) + y * Math.cos(ang))
        .addScaledVector(f.T, sweep * v * v * side + x * Math.cos(ang) - y * Math.sin(ang))
    }
    const base = pos.length / 3
    for (let i = 0; i <= nu; i++) for (let j = 0; j <= na; j++) {
      const v = i / nu, a = (j / na) * Math.PI * 2
      const p = point(v, a)
      e1.subVectors(point(v + eps, a), point(v - eps, a))
      e2.subVectors(point(v, a + eps), point(v, a - eps))
      n.crossVectors(e1, e2).multiplyScalar(-side).normalize().transformDirection(inv)
      p.sub(frame0.p).applyMatrix4(inv)
      pos.push(p.x, p.y, p.z)
      nor.push(n.x, n.y, n.z)
      c.copy(colors[0]).lerp(colors[1], Math.min(1, v * 2.2)).lerp(colors[2], Math.max(0, v * 1.7 - 0.7))
      col.push(c.r, c.g, c.b)
      if (i < nu && j < na) {
        const k = base + i * (na + 1) + j, m = k + na + 1
        if (side > 0) idx.push(k, k + 1, m, k + 1, m + 1, m)
        else idx.push(k, m, k + 1, k + 1, m, m + 1)
      }
    }
  }
  const g = new BufferGeometry()
  g.setAttribute('position', new Float32BufferAttribute(pos, 3))
  g.setAttribute('normal', new Float32BufferAttribute(nor, 3))
  g.setAttribute('color', new Float32BufferAttribute(col, 3))
  g.setIndex(idx)
  g.computeBoundingSphere()
  return g
}

export const quatFromBasis = (x, y, z) => new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(x, y, z))
