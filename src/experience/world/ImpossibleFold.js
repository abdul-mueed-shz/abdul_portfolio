import {
  BufferAttribute, CatmullRomCurve3, Euler, Group, MathUtils, Matrix4, Mesh, Object3D, Quaternion, TubeGeometry, Vector3
} from 'three'
import { BandCurve, buildBlades, quatFromBasis } from './foldGeometry.js'
import { seamMaterial } from '../materials/shaders.js'
import { EXHIBITS, EXHIBIT_Y, FINAL_ORIGIN, SCULPTURE_ORIGIN } from '../layout.js'
import { focusYaw } from './exhibitFrame.js'

const N = 28
const IRIS_Z = SCULPTURE_ORIGIN.z - 1.2
const clamp01 = x => Math.min(1, Math.max(0, x))
const ease = t => t * t * (3 - 2 * t)
const stagger = (t, d, w) => ease(clamp01((t - d * (1 - w)) / w))

/**
 * THE IMPOSSIBLE FOLD — the portfolio's signature sculpture.
 * A ring of 140 slender gold blades whose direction turns once around the loop, held on a thin line of light.
 * The blades move in 28 groups of five ("plates"). Each plate has four authored poses:
 *   P0 assembled at the arrival, P1 opened into an iris the camera passes through,
 *   P2 gallery architecture (screens behind exhibits, ceiling fragments), P3 re-assembled at the finale.
 */
export class ImpossibleFold {
  constructor(materials, { quality = 'high' } = {}) {
    this.materials = materials
    this.group = new Group()
    this.group.name = 'impossible-fold'
    this.curve = new BandCurve()
    this.seam = seamMaterial()
    this.plates = []
    this.interactive = []
    this.hoverIndex = -1
    this.ripple = 0
    const res = quality === 'mobile' ? { nu: 10, na: 8 } : { nu: 16, na: 10 }

    const rootS = new Matrix4().compose(SCULPTURE_ORIGIN, new Quaternion().setFromEuler(new Euler(0, MathUtils.degToRad(-22), MathUtils.degToRad(5))), new Vector3(1, 1, 1))
    const rootF = new Matrix4().compose(FINAL_ORIGIN, new Quaternion().setFromEuler(new Euler(MathUtils.degToRad(-4), MathUtils.degToRad(2), MathUtils.degToRad(-4))), new Vector3(1, 1, 1))
    const qS = new Quaternion().setFromRotationMatrix(rootS)
    const qF = new Quaternion().setFromRotationMatrix(rootF)

    for (let i = 0; i < N; i++) {
      const s0 = i / N, s1 = (i + 1) / N, sc = (i + 0.5) / N
      const f = this.curve.frame(sc)

      const plate = new Object3D()
      plate.name = `plate-${i}`
      const pivotA = new Object3D(), pivotB = new Object3D()
      const opts = { ...res, colors: materials.bladeColors }
      const leafA = new Mesh(buildBlades(this.curve, s0, s1, 1, f, opts), materials.blade)
      const leafB = new Mesh(buildBlades(this.curve, s0, s1, -1, f, opts), materials.blade)
      for (const m of [leafA, leafB]) {
        m.castShadow = m.receiveShadow = true
        m.userData.plateIndex = i
        this.interactive.push(m)
      }
      pivotA.add(leafA)
      pivotB.add(leafB)
      plate.add(pivotA, pivotB)

      // The line of light every blade grows from
      const inv = new Matrix4().makeBasis(f.T, f.W, f.D).invert()
      const pts = []
      for (let k = 0; k <= 8; k++) pts.push(this.curve.frame(s0 + ((s1 - s0) * k) / 8).p.sub(f.p).applyMatrix4(inv))
      const tube = new TubeGeometry(new CatmullRomCurve3(pts), 16, 0.02, 6, false)
      const count = tube.attributes.position.count
      const aS = new Float32Array(count)
      for (let v = 0; v < count; v++) aS[v] = s0 + ((s1 - s0) * Math.floor(v / 7)) / 16
      tube.setAttribute('aS', new BufferAttribute(aS, 1))
      tube.deleteAttribute('uv')
      plate.add(new Mesh(tube, this.seam))

      // Pose P0 (assembled) and P3 (finale) from the band frame
      const qLocal = quatFromBasis(f.T, f.W, f.D)
      const p0 = f.p.clone().applyMatrix4(rootS)
      const p3 = f.p.clone().applyMatrix4(rootF)
      const r0 = qS.clone().multiply(qLocal)
      const r3 = qF.clone().multiply(qLocal)
      const radialWorld = f.radial.clone().applyQuaternion(qS)
      
      // Pose P1: a rotating elliptical tunnel around the passage axis (world -Z through the sculpture)
      const a = (i / N) * Math.PI * 2 * 1.0 + 0.35
      const p1Base = { angle: a, z: SCULPTURE_ORIGIN.z + 4.6 - (i / N) * 15.5, r: 4.7 + 0.5 * ((i * 7) % 3) }

      // Pose P2: gallery architecture
      let p2, r2, sc2
      if (i < 18) {
        const ex = EXHIBITS[Math.floor(i / 3)]
        const j = (i % 3) - 1
        const yaw = focusYaw(ex)
        const exQ = new Quaternion().setFromEuler(new Euler(0, yaw, 0))
        const local = new Vector3(j * 2.75, EXHIBIT_Y + 0.55 - ex.position.y, -1.7 + Math.abs(j) * 0.6)
        p2 = ex.position.clone().add(local.applyQuaternion(exQ))
        const lean = new Quaternion().setFromEuler(new Euler(0, -j * 0.42, 0))
        r2 = exQ.clone().multiply(lean).multiply(quatFromBasis(new Vector3(0, 1, 0), new Vector3(1, 0, 0), new Vector3(0, 0, -1)))
        sc2 = 1.8
      } else {
        const k = i - 18
        // A coffered ceiling rhythm: flat panels alternating either side of the hall's axis
        p2 = new Vector3((k % 2 ? 1 : -1) * 2.7, 10.4, -20 - k * 6.6)
        r2 = quatFromBasis(new Vector3(0, 0, -1), new Vector3(1, 0, 0), new Vector3(0, -1, 0))
          .multiply(new Quaternion().setFromEuler(new Euler((k % 2 ? 1 : -1) * 0.16, 0, 0)))
        sc2 = 1.9
      }

      plate.userData = { i, s: sc, pivotA, pivotB, p0, r0, p2, r2, sc2, p3, r3, radialWorld, p1Base, hover: 0 }
      this.plates.push(plate)
      this.group.add(plate)
    }

    this._v = new Vector3(); this._q = new Quaternion(); this._q2 = new Quaternion(); this._e = new Euler()
    this._x = new Vector3(); this._y = new Vector3(); this._z = new Vector3(); this._t = new Vector3()
  }

  /**
   * Evaluate every plate from the director state. All motion is a pure function of state + time,
   * so reverse scrolling reverses exactly.
   */
  update(st, time) {
    const { _v: v, _q: q, _q2: q2, _e: e } = this
    const sep = st.separate, ex = st.explode, tg = st.toGallery, tf = st.toFinal
    this.seam.uniforms.uTime.value = time
    this.seam.uniforms.uGlow.value = st.seam

    for (const plate of this.plates) {
      const d = plate.userData
      const i = d.i
      const alt = i % 2 ? 1 : -1

      // P0 with separation: plates slide off the band and tilt about their own tangent
      // The ring loosens evenly, each group turning a little further than the last.
      plate.position.copy(d.p0).addScaledVector(d.radialWorld, sep * 0.85)
      q.copy(d.r0).multiply(q2.setFromEuler(e.set(sep * 0.45, 0, 0)))
      let scale = 1

      // → P1 iris: the plates gather into an aperture around the passage axis, then open like
      // camera blades while the visitor flies through it.
      const te = stagger(ex, i / N, 0.55)
      if (te > 0) {
        const pb = d.p1Base
        const ang = pb.angle + ex * 0.5 + st.iris * 1.3
        const rx = MathUtils.lerp(2.75, 6.6, st.iris), ry = MathUtils.lerp(2.5, 3.05, st.iris)
        v.set(Math.cos(ang) * rx, SCULPTURE_ORIGIN.y + Math.sin(ang) * ry, IRIS_Z + (i % 2) * 0.14)
        const Y = this._y.set(Math.cos(ang), Math.sin(ang), 0)
        const Z = this._z.set(0, 0, 1).addScaledVector(this._t.set(-Math.sin(ang), Math.cos(ang), 0), 0.45).normalize()
        const X = this._x.crossVectors(Y, Z).normalize()
        Z.crossVectors(X, Y).normalize()
        q2.copy(quatFromBasis(X, Y, Z))
        plate.position.lerp(v, te)
        q.slerp(q2, te)
      }

      // → P2 gallery architecture, arcing up through the hall
      const tgi = stagger(tg, i < 18 ? Math.floor(i / 3) / 6 + (i % 3) * 0.02 : 0.25 + (i - 18) / 14, 0.42)
      if (tgi > 0) {
        plate.position.lerp(d.p2, tgi)
        plate.position.y += Math.sin(Math.PI * tgi) * 1.2
        q.slerp(d.r2, tgi)
        scale = MathUtils.lerp(scale, d.sc2, tgi)
      }

      // → P3 finale: plates stream forward and re-assemble
      const tfi = stagger(tf, ((i * 11) % N) / N, 0.5)
      if (tfi > 0) {
        plate.position.lerp(d.p3, tfi)
        plate.position.y += Math.sin(Math.PI * tfi) * 3.2
        q.slerp(d.r3, tfi)
        scale = MathUtils.lerp(scale, 1, tfi)
      }
      plate.quaternion.copy(q)
      plate.scale.setScalar(scale)

      // Hinge: dihedral angle in degrees, with breathing, hover response and click ripple
      d.hover += ((this.hoverIndex === i ? 1 : 0) - d.hover) * 0.12
      const rippleDist = Math.abs(((d.s - this.ripple * 1.15 + 1.5) % 1) - 0.5)
      const ripple = this.ripple > 0 && this.ripple < 1 ? Math.exp(-(rippleDist * rippleDist) / 0.004) * 38 : 0
      const breathe = Math.sin(time * 0.45 + i * 1.7) * (4 + 6 * sep)
      const dihedral = st.fold + breathe - d.hover * 26 - ripple
      const half = MathUtils.degToRad((180 - dihedral) / 2)
      d.pivotA.rotation.x = half
      d.pivotB.rotation.x = -half
    }
  }

  setHover(index) { this.hoverIndex = index }

  dispose() {
    this.group.traverse(o => { if (o.geometry) o.geometry.dispose() })
    this.seam.dispose()
  }
}
