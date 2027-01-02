import {
  AdditiveBlending, Color, DoubleSide, ShaderMaterial, UniformsLib, UniformsUtils, Vector2, Vector3, Vector4
} from 'three'
import { palette } from '../palette.js'

const noiseGLSL = /* glsl */`
float hash12(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f*f*(3.-2.*f);
  return mix(mix(hash12(i), hash12(i+vec2(1,0)), u.x), mix(hash12(i+vec2(0,1)), hash12(i+vec2(1,1)), u.x), u.y); }
float fbm(vec2 p){ return vnoise(p) * .5 + vnoise(p * 2.03 + 7.1) * .27 + vnoise(p * 4.1 + 3.7) * .15 + vnoise(p * 8.3 + 1.9) * .08; }
`

/** Sunset light on the horizon. Shared by the sky and the distant floor so both meet without a seam. */
const horizonGLSL = /* glsl */`
vec3 horizonGlow(vec3 dir, vec3 sunDir, vec3 band, float amount){
  float facing = pow(max(dot(normalize(dir.xz + 1e-5), normalize(sunDir.xz)), 0.), 3.);
  return band * amount * facing * (exp(-abs(dir.y) * 9.) + .35 * exp(-abs(dir.y) * 2.6));
}
`

/**
 * Crease seams of the Fold. aS is the global position along the band (0..1), so pulses travel around
 * the whole loop continuously even though each seam is a separate mesh on its own plate.
 */
export function seamMaterial() {
  return new ShaderMaterial({
    name: 'seam',
    uniforms: {
      uTime: { value: 0 },
      uGlow: { value: 0.6 },
      uBase: { value: new Color(palette.gold) },
      uPulse: { value: new Color(palette.amber) }
    },
    vertexShader: /* glsl */`
      attribute float aS; varying float vS;
      void main(){ vS = aS; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,
    fragmentShader: /* glsl */`
      uniform float uTime, uGlow; uniform vec3 uBase, uPulse; varying float vS;
      void main(){
        float a = fract(vS - uTime * 0.045);
        float b = fract(vS * 2. + uTime * 0.03 + .37);
        float pulse = pow(smoothstep(0.0, 0.08, a) * smoothstep(0.16, 0.08, a), 2.) + 0.6 * pow(smoothstep(0.0,0.03,b)*smoothstep(0.06,0.03,b),2.);
        vec3 col = uBase * 0.22 + uPulse * pulse * 2.4;
        gl_FragColor = vec4(col * uGlow, 1.);
        #include <colorspace_fragment>
      }`,
    toneMapped: false
  })
}

/** Soft, view-dependent light cone (fake volumetric beam). */
export function coneMaterial(color = palette.ivory) {
  return new ShaderMaterial({
    name: 'light-cone',
    uniforms: { uIntensity: { value: 0 }, uColor: { value: new Color(color) }, uTime: { value: 0 } },
    vertexShader: /* glsl */`
      varying vec3 vN; varying vec3 vV; varying float vH; varying vec3 vW;
      void main(){ vec4 wp = modelMatrix * vec4(position,1.); vW = wp.xyz; vN = normalize(mat3(modelMatrix) * normal);
        vV = normalize(cameraPosition - wp.xyz); vH = uv.y; gl_Position = projectionMatrix * viewMatrix * wp; }`,
    fragmentShader: /* glsl */`
      uniform float uIntensity, uTime; uniform vec3 uColor; varying vec3 vN; varying vec3 vV; varying float vH; varying vec3 vW;
      ${noiseGLSL}
      void main(){
        float edge = pow(abs(dot(normalize(vN), normalize(vV))), 3.0);
        float fall = pow(vH, 1.6) * smoothstep(0.0, 0.25, vH);
        float motes = 0.85 + 0.15 * vnoise(vW.xz * 2.0 + vec2(0., uTime * 0.2) + vW.y);
        float a = edge * fall * motes * uIntensity * 0.16;
        gl_FragColor = vec4(uColor * a, 1.);
        #include <colorspace_fragment>
      }`,
    transparent: true,
    blending: AdditiveBlending,
    depthWrite: false,
    side: DoubleSide,
    toneMapped: false
  })
}

export const RIPPLES = 6

/** Shader for three/examples Reflector: blurred, fresnel-weighted reflection over a tinted base. */
export const FloorReflectorShader = {
  name: 'ObsidianFloor',
  uniforms: UniformsUtils.merge([
    UniformsLib.fog,
    {
      color: { value: null },
      tDiffuse: { value: null },
      textureMatrix: { value: null },
      uBase: { value: new Color(palette.espresso) },
      uStrength: { value: 1 },
      uBlur: { value: 2.5 },
      uTexel: { value: new Vector2(1 / 1024, 1 / 1024) },
      uGlowPos: { value: new Vector3() },
      uGlowColor: { value: new Color(palette.amber) },
      uGlow: { value: 0.0 },
      uTime: { value: 0 },
      uFogLinear: { value: new Color(palette.espresso) },
      uSunDir: { value: new Vector3(0, 0.1, -1) },
      uBand: { value: new Color(palette.amber) },
      uDusk: { value: 0 },
      uPond: { value: 0 },
      uGlint: { value: new Color(palette.gold) },
      // Pond ripples: x, z, age in seconds, strength
      uRipples: { value: Array.from({ length: RIPPLES }, () => new Vector4(0, 0, 99, 0)) }
    }
  ]),
  vertexShader: /* glsl */`
    uniform mat4 textureMatrix; varying vec4 vUvR; varying vec3 vWorld;
    #include <common>
    #include <fog_pars_vertex>
    void main(){ vUvR = textureMatrix * vec4(position, 1.0); vec4 wp = modelMatrix * vec4(position, 1.0); vWorld = wp.xyz;
      vec4 mvPosition = viewMatrix * wp; gl_Position = projectionMatrix * mvPosition;
      #include <fog_vertex>
    }`,
  fragmentShader: /* glsl */`
    uniform sampler2D tDiffuse; uniform vec3 uBase; uniform float uStrength, uBlur, uGlow, uTime; uniform vec2 uTexel;
    uniform vec3 uGlowPos, uGlowColor, uFogLinear, uSunDir, uBand, uGlint; uniform float uDusk, uPond; uniform vec4 uRipples[${RIPPLES}];
    varying vec4 vUvR; varying vec3 vWorld;
    #include <common>
    #include <fog_pars_fragment>
    ${noiseGLSL}
    ${horizonGLSL}
    void main(){
      vec2 uv = vUvR.xy / vUvR.w;
      float n = vnoise(vWorld.xz * 0.9) - 0.5; float n2 = vnoise(vWorld.xz * 6.0) - 0.5;
      uv += vec2(n, n2) * 0.0035;
      vec3 V = normalize(cameraPosition - vWorld);
      float dist = length(cameraPosition - vWorld);
      vec2 slope = vec2(0.);
      if (uPond > 0.001) {
        for (int i = 0; i < ${RIPPLES}; i++) {
          vec4 q = uRipples[i];
          vec2 d2 = vWorld.xz - q.xy;
          float L = length(d2) + 1e-4;
          float x = L - q.z * 1.7;
          float env = exp(-x * x * 2.4) * exp(-q.z * 0.85) * q.w;
          slope += (d2 / L) * cos(x * 8.5) * env;
        }
        slope += vec2(vnoise(vWorld.xz * 1.6 + uTime * 0.22) - .5, vnoise(vWorld.xz * 1.6 - uTime * 0.18 + 9.) - .5) * 0.16;
        uv += slope * 0.05 * uPond;
      }
      float r = uBlur * (1.0 + clamp(dist * 0.06, 0.0, 2.5));
      vec3 refl = texture2D(tDiffuse, uv).rgb * 0.2;
      refl += texture2D(tDiffuse, uv + vec2( 1.0, 0.3) * r * uTexel).rgb * 0.1;
      refl += texture2D(tDiffuse, uv + vec2(-0.9, 0.5) * r * uTexel).rgb * 0.1;
      refl += texture2D(tDiffuse, uv + vec2( 0.4,-1.0) * r * uTexel).rgb * 0.1;
      refl += texture2D(tDiffuse, uv + vec2(-0.5,-0.8) * r * uTexel).rgb * 0.1;
      refl += texture2D(tDiffuse, uv + vec2( 2.0, 0.6) * r * uTexel).rgb * 0.1;
      refl += texture2D(tDiffuse, uv + vec2(-1.8, 1.0) * r * uTexel).rgb * 0.1;
      refl += texture2D(tDiffuse, uv + vec2( 0.8,-2.1) * r * uTexel).rgb * 0.1;
      refl += texture2D(tDiffuse, uv + vec2(-1.0,-1.9) * r * uTexel).rgb * 0.1;
      float fres = 0.05 + 0.95 * pow(1.0 - clamp(V.y, 0.0, 1.0), 4.0);
      float k = mix(0.32, 0.95, fres) * uStrength * (0.9 + n2 * 0.25);
      vec3 col = uBase * (0.85 + n * 0.3) + refl * k;
      float d = length(vWorld.xz - uGlowPos.xz);
      col += uGlowColor * uGlow * exp(-d * d * 0.09) * 0.35;
      col += uGlint * max(dot(slope, -V.xz), 0.) * uPond * 0.95;
      col -= col * max(dot(slope, V.xz), 0.) * uPond * 0.7;
      // Fog is applied here, in linear light, so the far floor can carry the same sunset as the sky.
      float fogAmount = 1.0 - exp(-fogDensity * fogDensity * vFogDepth * vFogDepth);
      col = mix(col, uFogLinear + horizonGlow(vec3(-V.x, 0., -V.z), uSunDir, uBand, uDusk), fogAmount);
      gl_FragColor = vec4(col, 1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`
}

/** Vertical gradient sky dome. */
export function skyMaterial() {
  return new ShaderMaterial({
    name: 'sky',
    uniforms: {
      uTop: { value: new Color(palette.espresso) },
      uHorizon: { value: new Color('#191c1a') },
      uBottom: { value: new Color(palette.espresso) },
      uSunDir: { value: new Vector3(0, 0.1, -1).normalize() },
      uBand: { value: new Color(palette.amber) },
      uDusk: { value: 0 },
      uSunColor: { value: new Color(palette.gold) },
      uSun: { value: 0 }
    },
    vertexShader: /* glsl */`varying vec3 vDir; void main(){ vDir = normalize(position); vec4 p = projectionMatrix * modelViewMatrix * vec4(position,1.); gl_Position = p.xyww; }`,
    fragmentShader: /* glsl */`
      uniform vec3 uTop, uHorizon, uBottom, uSunDir, uBand, uSunColor; uniform float uDusk, uSun; varying vec3 vDir;
      ${noiseGLSL}
      ${horizonGLSL}
      void main(){
        float y = vDir.y;
        vec3 col = y > 0. ? mix(uHorizon, uTop, pow(clamp(y,0.,1.), 0.55)) : mix(uHorizon, uBottom, pow(clamp(-y,0.,1.),0.4));
        col += horizonGlow(normalize(vDir), uSunDir, uBand, uDusk);
        float s = max(dot(normalize(vDir), uSunDir), 0.);
        col += uSunColor * uSun * (smoothstep(.9966, .9976, s) * 1.1 + pow(s, 220.) * .5 + pow(s, 26.) * .22);
        col += (hash12(gl_FragCoord.xy) - 0.5) / 255.0;
        gl_FragColor = vec4(col, 1.);
        #include <colorspace_fragment>
      }`,
    depthWrite: false,
    side: 1,
    toneMapped: false
  })
}

export function dustMaterial(pixelRatio = 1) {
  return new ShaderMaterial({
    name: 'dust',
    uniforms: { uTime: { value: 0 }, uOpacity: { value: 0.6 }, uScale: { value: 22 * pixelRatio }, uColor: { value: new Color(palette.gold) } },
    vertexShader: /* glsl */`
      attribute float aSeed; uniform float uTime, uScale; varying float vA;
      void main(){ vec3 p = position;
        p.y += sin(uTime * 0.13 + aSeed * 40.) * 0.35; p.x += sin(uTime * 0.07 + aSeed * 13.) * 0.4; p.z += cos(uTime * 0.05 + aSeed * 7.) * 0.3;
        vec4 mv = modelViewMatrix * vec4(p,1.); gl_Position = projectionMatrix * mv;
        gl_PointSize = min(uScale * (0.4 + aSeed) / -mv.z, 3.5 * uScale / 22.0); vA = 0.35 + 0.65 * fract(aSeed * 91.7); }`,
    fragmentShader: /* glsl */`
      uniform float uOpacity; uniform vec3 uColor; varying float vA;
      void main(){ float d = length(gl_PointCoord - .5); float a = smoothstep(.5, .0, d) * vA * uOpacity; gl_FragColor = vec4(uColor * a, 1.);
        #include <colorspace_fragment>
      }`,
    transparent: true,
    blending: AdditiveBlending,
    depthWrite: false,
    toneMapped: false
  })
}

/** Floor guide lines that draw themselves into the hall. aLen is normalised distance along the line. */
export function guideMaterial(color = palette.ivory) {
  return new ShaderMaterial({
    name: 'guide',
    uniforms: { uDraw: { value: 0 }, uTime: { value: 0 }, uColor: { value: new Color(color) }, uIntensity: { value: 1 } },
    vertexShader: /* glsl */`attribute float aLen; varying float vL; varying vec2 vUv; void main(){ vL = aLen; vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,
    fragmentShader: /* glsl */`
      uniform float uDraw, uTime, uIntensity; uniform vec3 uColor; varying float vL; varying vec2 vUv;
      void main(){
        float head = smoothstep(uDraw, uDraw - 0.02, vL);
        float flow = 0.55 + 0.45 * pow(0.5 + 0.5 * sin(vL * 160. - uTime * 2.4), 6.);
        float across = smoothstep(0., .35, vUv.y) * smoothstep(1., .65, vUv.y);
        gl_FragColor = vec4(uColor * head * flow * across * uIntensity * 0.9, 1.);
        #include <colorspace_fragment>
      }`,
    transparent: true,
    blending: AdditiveBlending,
    depthWrite: false,
    toneMapped: false
  })
}

/**
 * Exhibit image: ink reveal (the artwork bleeds in from a drop, with a wet gold rim), desaturated until
 * in focus, pointer ripple and slight chromatic split on hover.
 */
export function exhibitImageMaterial(map) {
  return new ShaderMaterial({
    name: 'exhibit-image',
    uniforms: {
      map: { value: map },
      uReveal: { value: 0 },
      uFocus: { value: 0 },
      uHover: { value: 0 },
      uPointer: { value: new Vector2(0.5, 0.5) },
      uTime: { value: 0 },
      uEdge: { value: new Color(palette.gold) },
      uDrop: { value: new Vector2(0.5, 0.5) },
      uSeed: { value: 0 }
    },
    vertexShader: /* glsl */`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,
    fragmentShader: /* glsl */`
      uniform sampler2D map; uniform float uReveal, uFocus, uHover, uTime; uniform vec2 uPointer, uDrop; uniform float uSeed; uniform vec3 uEdge; varying vec2 vUv;
      ${noiseGLSL}
      void main(){
        vec2 uv = vUv;
        float d = distance(uv, uPointer);
        uv += (uv - uPointer) * sin(d * 28. - uTime * 3.) * 0.006 * uHover * smoothstep(0.45, 0., d);
        uv = (uv - .5) * (1. - 0.035 * uFocus) + .5;
        float ca = 0.0025 * uHover;
        vec3 col = vec3(texture2D(map, uv + vec2(ca,0.)).r, texture2D(map, uv).g, texture2D(map, uv - vec2(ca,0.)).b);
        float lum = dot(col, vec3(.299,.587,.114));
        col = mix(vec3(lum) * vec3(1.0,.9,.76), col, 0.35 + 0.65 * uFocus);
        // Keep captured product screens subdued in the gallery, even when focused.
        col *= (0.55 + 0.45 * uFocus) * 0.72;
        if (uReveal < 0.999) {
          vec2 q = (vUv - uDrop) * vec2(1.5, 1.);
          float ink = length(q) * .72 + fbm(vUv * vec2(6., 4.) + uSeed) * .62 + fbm(vUv * 22. + uSeed) * .07;
          float lead = uReveal * 1.62 - .1 - ink;
          float shown = smoothstep(0., .05, lead);
          float rim = smoothstep(-.012, .012, lead) * (1. - smoothstep(.012, .075, lead));
          col = col * shown * mix(.45, 1., smoothstep(.02, .3, lead)) + uEdge * rim * .95 * step(.004, uReveal);
        }
        float vig = smoothstep(1.2, 0.35, length((vUv - .5) * vec2(1.3, 1.0)));
        col *= mix(0.82, 1.0, vig);
        gl_FragColor = vec4(col, 1.);
        #include <colorspace_fragment>
      }`,
    toneMapped: false
  })
}

/** Reactive streams in the Engineer atrium: marbles travelling along routed paths. */
export function streamMaterial(color = palette.amber) {
  return new ShaderMaterial({
    name: 'stream',
    uniforms: { uTime: { value: 0 }, uDraw: { value: 0 }, uColor: { value: new Color(color) }, uBase: { value: new Color(palette.gold) } },
    vertexShader: /* glsl */`attribute float aLen; attribute float aSeed; varying float vL; varying float vSeed; varying vec2 vUv;
      void main(){ vL = aLen; vSeed = aSeed; vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,
    fragmentShader: /* glsl */`
      uniform float uTime, uDraw; uniform vec3 uColor, uBase; varying float vL; varying float vSeed; varying vec2 vUv;
      void main(){
        float drawn = step(vL, uDraw);
        float t = fract(vL * 3.0 - uTime * (0.18 + vSeed * 0.12) + vSeed);
        float marble = smoothstep(0.035, 0.0, abs(t - 0.5));
        float across = smoothstep(0., .4, vUv.y) * smoothstep(1., .6, vUv.y);
        vec3 col = uBase * 0.16 + uColor * marble * 2.2;
        gl_FragColor = vec4(col * across * drawn, 1.);
        #include <colorspace_fragment>
      }`,
    transparent: true,
    blending: AdditiveBlending,
    depthWrite: false,
    toneMapped: false
  })
}

/**
 * The portal: a skin of golden light stretched across the iris. It gathers as the plates close, then tears
 * open from the centre while the camera flies through it. One plane, no extra render target.
 */
export function portalMaterial() {
  return new ShaderMaterial({
    name: 'portal',
    uniforms: { uTime: { value: 0 }, uPortal: { value: 0 }, uOpen: { value: 0 }, uGold: { value: new Color(palette.gold) }, uAmber: { value: new Color(palette.amber) } },
    vertexShader: /* glsl */`varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,
    fragmentShader: /* glsl */`
      uniform float uTime, uPortal, uOpen; uniform vec3 uGold, uAmber; varying vec2 vP;
      ${noiseGLSL}
      void main(){
        float r = length(vP), a = atan(vP.y, vP.x);
        // Swirl: rotate the noise domain more toward the centre
        float tw = 1.6 * exp(-r * .5) + uTime * .12;
        vec2 p = mat2(cos(tw), -sin(tw), sin(tw), cos(tw)) * vP;
        float n = fbm(p * .85 + vec2(0., uTime * .1));
        float rings = pow(.5 + .5 * sin(r * 5.2 - uTime * 1.5 + n * 6.), 3.);
        float edge = uOpen * 7.2 + (n - .5) * 1.5 - .7;
        float skin = smoothstep(edge, edge + .5, r);
        float lip = smoothstep(edge - .05, edge + .12, r) * (1. - smoothstep(edge + .12, edge + .75, r)) * step(.001, uOpen);
        float fall = 1. - smoothstep(1.4, 5.6, r);
        vec3 col = mix(uAmber, uGold, n) * (.16 + rings * .42) * skin * fall + uGold * exp(-r * r * .9) * .55 * skin + vec3(0.82, .96, .87) * lip * .95;
        // Fades out above the floor, so the plane never shows as a hard line where it meets it
        gl_FragColor = vec4(col * uPortal * smoothstep(-3.35, -1.3, vP.y), 1.);
        #include <colorspace_fragment>
      }`,
    transparent: true,
    blending: AdditiveBlending,
    depthWrite: false,
    side: DoubleSide,
    toneMapped: false
  })
}

/** Final display-referred grade: vignette, film grain, subtle lateral chromatic aberration, warm flash. */
export const GradeShader = {
  name: 'Grade',
  uniforms: {
    tDiffuse: { value: null },
    uTime: { value: 0 },
    uVignette: { value: 0.32 },
    uGrain: { value: 0.03 },
    uAberration: { value: 0.0012 },
    uLift: { value: new Color(palette.espresso) },
    uLiftAmount: { value: 0.06 },
    uFlash: { value: 0 },
    uZoom: { value: 0 }
  },
  vertexShader: /* glsl */`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,
  fragmentShader: /* glsl */`
    uniform sampler2D tDiffuse; uniform float uTime, uVignette, uGrain, uAberration, uLiftAmount, uFlash, uZoom; uniform vec3 uLift; varying vec2 vUv;
    ${noiseGLSL}
    void main(){
      vec2 c = vUv - .5; float r2 = dot(c,c);
      vec2 off = c * r2 * uAberration * 8.;
      vec3 col = vec3(texture2D(tDiffuse, vUv + off).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv - off).b);
      // Portal zoom: radial streaks toward the vanishing point, only paid for during the passage
      if (uZoom > .004) {
        vec3 acc = col; float jitter = hash12(gl_FragCoord.xy) * .5;
        for (int i = 1; i < 8; i++) acc += texture2D(tDiffuse, .5 + c * (1. - uZoom * .3 * (float(i) + jitter) / 8. * smoothstep(0., .3, sqrt(r2)))).rgb;
        col = acc / 8.;
      }
      col = col + uLift * uLiftAmount * (1. - col);
      col *= 1. - uVignette * smoothstep(0.08, 0.6, r2);
      float g = hash12(vUv * 1000. + fract(uTime) * 100.) - 0.5;
      col += g * uGrain * (0.6 + 0.4 * (1. - dot(col, vec3(.333))));
      col = mix(col, vec3(1., .68, .32), uFlash);
      gl_FragColor = vec4(col, 1.);
    }`
}
