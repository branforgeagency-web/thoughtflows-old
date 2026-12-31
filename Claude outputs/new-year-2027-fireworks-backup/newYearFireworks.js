/* =========================================================================
   Midnight fireworks renderer (WebGL2, no dependencies).

   Every star's flight is solved on the GPU from a closed-form drag + gravity
   equation, so the CPU only schedules shells. The light is drawn in HDR, bloomed,
   tone-mapped like a camera exposure, and laid over the hero video on a
   transparent canvas.

   createFireworks({ canvas, getAvoidRects, onReady, onLost })
     -> { start, stop, resize, renderStill, destroy }
   Returns null when the device can't run it (caller shows the still image).
   ========================================================================= */

const CYCLE = 17;              // seconds between two "HAPPY NEW YEAR 2027" shows
const TEXT_HOLD = 6.6;         // seconds the words stay lit before they fall
const MAX_LIGHTS = 5;

/* ---------- shaders ---------- */
const HEAD = `#version 300 es
precision highp float;
precision highp int;
`;

const NOISE = `
float h1(float n){ n = fract(n * .1031 + .317); n *= n + 33.33; n *= n + n; return fract(n); }
float h2(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vn(vec2 p){
  vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
  return mix(mix(h2(i), h2(i+vec2(1,0)), f.x), mix(h2(i+vec2(0,1)), h2(i+vec2(1,1)), f.x), f.y);
}
float fbm(vec2 p){
  float a = .5, s = 0.;
  for (int i = 0; i < 3; i++) { s += a * vn(p); p = mat2(1.6,1.2,-1.2,1.6) * p + 7.3; a *= .5; }
  return s;
}
`;

const FULL_VS = `${HEAD}
out vec2 uv;
void main(){ vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2); uv = p; gl_Position = vec4(p*2.-1., 0, 1); }`;

/* Shared flight maths for shells */
const FLIGHT = `
uniform vec2 O; uniform float R, K, G, seed, N, inner; uniform vec2 wind;
vec3 dirOf(float i){
  float z = 1. - 2. * (i + .5) / N;
  float a = i * 2.3999632 + seed * 6.28;
  z += (h1(i + seed) - .5) * .12; z = clamp(z, -1., 1.); a += (h1(i * 1.7 + seed) - .5) * .34;
  return vec3(cos(a) * sqrt(1. - z*z), z, sin(a) * sqrt(1. - z*z));
}
vec2 starPos(float i, float t){
  vec3 d = dirOf(i);
  float sp = mix(1., .62 + .38 * h1(i * 3.1 + seed), .55);
  if (h1(i * 5.3 + seed) < inner) sp *= .48;
  float e = 1. - exp(-K * t);
  vec2 p = O + d.xy * R * sp * e * (1. + .16 * d.z);
  p.y += G * (t - e / K);
  p += wind * t * t * .5;
  return p;
}
`;

/* Continuous light streaks. mode 0 shell star, 1 rising shell, 2 ground fountain, 3 letter star */
const STREAK_VS = `${HEAD}
uniform vec2 res; uniform float t, trail, life, segs, width, gain, px; uniform int mode;
uniform vec3 cA, cB; uniform vec2 A; uniform float hold, dur;
layout(location=0) in vec4 aT; layout(location=1) in vec4 aR;
out float vv; out float vu; out vec3 col;
${NOISE}${FLIGHT}
float bt;
vec2 pos(float id, float q){
  if (mode == 0) return starPos(id, q);
  if (mode == 1) { float u = clamp(q / dur, 0., 1.); float e = 1. - (1. - u) * (1. - u);
    vec2 p = mix(O, A, e); p.x += sin(u * 9. + seed * 6.) * 2.2 * (1. - u); return p; }
  if (mode == 2) { float c = floor(bt / life + h1(id)); float an = (h1(id * 2.3 + c) - .5) * .78; 
    float v = R * (.62 + .38 * h1(id * 4.1 + c * 1.3)); float e = (1. - exp(-K * q)) / K;
    return O + vec2(sin(an), -cos(an)) * v * e + vec2(wind.x * q, G * q * q * .5); }
  float e = 1. - exp(-K * q);
  vec2 p = mix(aT.zw, aT.xy, e) + vec2(0, sin(e * 3.14159) * -R * (.3 + aR.y));
  float f = max(0., q - hold - aR.y * .9);
  p += vec2((aR.y - .5) * 26. * f, G * f * f);
  p += .5 * vec2(sin(q * 2.1 + aR.y * 40.), cos(q * 1.7 + aR.y * 60.));
  return p;
}
void main(){
  float id = float(gl_InstanceID); float u = float(gl_VertexID / 2) / segs; float sd = float(gl_VertexID % 2) * 2. - 1.;
  float tt = t, L = life * (.72 + .4 * h1(id * 1.9 + seed)); bt = t;
  if (mode == 2) tt = fract(t / life + h1(id)) * life;
  if (mode == 3) tt = t - aR.x;
  float tl = trail * (mode == 0 ? .7 + .5 * h1(id * 7.7) : 1.);
  float q = max(0., tt - u * tl);
  vec2 p = pos(id, q), vel = pos(id, q + .012) - pos(id, max(0., q - .012));
  vec2 n = length(vel) > .0008 ? normalize(vec2(-vel.y, vel.x)) : vec2(0, 1);
  float w = width * (1. - .72 * u), ww = max(w, 1.15 * px);
  p += n * sd * ww;
  float I = gain * w / ww;
  vec3 c = cA;
  if (mode == 0) {
    if (h1(id * 5.3 + seed) < inner) c = cB;
    float k = clamp(tt / L, 0., 1.);
    I *= pow(1. - k, 1.35) * exp(-u * 2.6);
    c = mix(vec3(1., .93, .82) * 1.9, c, smoothstep(.0, .22, tt + u * tl * .5));
    c = mix(c, vec3(1., .34, .07) * .55, smoothstep(.55, 1., k) * .7 + u * .35);
    if (tt >= L) I = 0.;
  } else if (mode == 1) {
    I *= exp(-u * 3.2) * (.7 + .3 * h1(floor(t * 50.) + u * 7.)) * smoothstep(dur, dur * .8, t + .12);
  } else if (mode == 2) {
    float k = tt / life; I *= (1. - k) * exp(-u * 1.8) * step(tt, bt);
    c = mix(vec3(1., .86, .6) * 1.5, cA, smoothstep(0., .5, k));
  } else {
    float f = max(0., tt - hold - aR.y * .9);
    I *= step(0., tt) * exp(-u * 2.4) * exp(-f * 1.15);
    float tw = .74 + .26 * sin(t * (9. + 9. * aR.y) + aR.y * 90.);
    I *= mix(1., tw, smoothstep(.5, 1.2, tt)) * (1. + 1.4 * exp(-tt * 5.));
    c = mix(mix(cA, cB, aR.z), vec3(1., .36, .08), clamp(f * .7, 0., .8));
  }
  col = c * I; vv = sd; vu = u;
  gl_Position = vec4(p.x / res.x * 2. - 1., 1. - p.y / res.y * 2., 0, 1);
}`;
const STREAK_FS = `${HEAD}
in float vv; in float vu; in vec3 col; out vec4 o;
void main(){ o = vec4(col * exp(-vv * vv * 3.2) * (1. - vu * vu), 1); }`;

/* Glowing heads and crackling glitter. mode 0 shell heads, 1 crackle, 3 letter heads, 4 embers dripping off letters */
const POINT_VS = `${HEAD}
uniform vec2 res; uniform float t, life, size, gain, scale, from, span; uniform int mode;
uniform vec3 cA, cB; uniform float hold;
layout(location=0) in vec4 aT; layout(location=1) in vec4 aR;
out vec3 col;
${NOISE}${FLIGHT}
void main(){
  float id = float(gl_VertexID); vec2 p; float I = gain, s = size; vec3 c = cA;
  if (mode == 0) {
    float L = life * (.72 + .4 * h1(id * 1.9 + seed)), k = clamp(t / L, 0., 1.);
    p = starPos(id, t);
    if (h1(id * 5.3 + seed) < inner) c = cB;
    I *= pow(1. - k, 1.1) * step(t, L);
    c = mix(vec3(1., .94, .85) * 2.2, c, smoothstep(0., .26, t));
    I *= mix(1., step(.42, h1(floor(t * 22.) + id)) * 1.7, smoothstep(.5, .7, k));
  } else if (mode == 1) {
    float star = mod(id, N), te = from + span * h1(id * 2.17 + seed), a = t - te, L = .22 + .5 * h1(id * 9.1);
    p = starPos(star, te);
    float an = h1(id * 3.7) * 6.28; float r = 34. * h1(id * 6.1) * R / 200.;
    p += vec2(cos(an), sin(an)) * r * (1. - exp(-5. * max(a, 0.))) + vec2(0, 30. * a * a);
    float on = step(0., a) * step(a, L);
    I *= on * (1. - a / L) * (.12 + 1.9 * step(.62, h1(floor(t * 30.) + id * 1.3)));
    s *= .55 + .7 * h1(id * 4.4);
  } else if (mode == 3) {
    float q = t - aR.x, e = 1. - exp(-K * max(q, 0.));
    float f = max(0., q - hold - aR.y * .9);
    p = mix(aT.zw, aT.xy, e) + vec2(0, sin(e * 3.14159) * -R * (.3 + aR.y));
    p += vec2((aR.y - .5) * 26. * f, G * f * f) + .5 * vec2(sin(q * 2.1 + aR.y * 40.), cos(q * 1.7 + aR.y * 60.));
    float tw = .62 + .38 * sin(t * (9. + 9. * aR.y) + aR.y * 90.);
    I *= step(0., q) * exp(-f * 1.5) * mix(1.5, tw, smoothstep(.35, 1.1, q));
    I *= .35 + 1.3 * h1(aR.y * 53.); s *= .7 + .75 * h1(aR.y * 29.);
    I *= 1. + 2.2 * step(.985, h1(floor(t * 14.) + aR.y * 777.));
    c = mix(cA, cB, aR.z);
  } else {
    float L = .7 + .9 * aR.y, ph = t / L + aR.y * 17., a = fract(ph) * L * 1.5; L *= 1.5;
    p = aT.xy + vec2((h1(aR.y * 91. + floor(ph)) - .5) * 26. * a, 14. * a + 46. * a * a);
    I *= step(aR.x + 1.1, t) * step(t, hold + 1.6) * pow(1. - a / L, 1.5) * step(.72, h1(aR.y * 311. + floor(ph)));
    s *= .7;
  }
  col = c * I;
  float d = max(s * scale, 1.6);
  col *= min(1., pow(s * scale / d, 2.));
  gl_PointSize = d; 
  gl_Position = I <= .001 ? vec4(2, 2, 0, 1) : vec4(p.x / res.x * 2. - 1., 1. - p.y / res.y * 2., 0, 1);
}`;
const POINT_FS = `${HEAD}
in vec3 col; out vec4 o;
void main(){ vec2 q = gl_PointCoord * 2. - 1.; float r = dot(q, q); if (r > 1.) discard;
  o = vec4(col * (exp(-r * 5.) + 1.4 * exp(-r * 26.)) * (1. - r), 1); }`;

/* Smoke left behind by each shell, lit by whatever is burning near it */
const SMOKE_VS = `${HEAD}
uniform vec2 res; uniform float t, seed, R; uniform vec2 O;
uniform vec4 lp[${MAX_LIGHTS}]; uniform vec3 lc[${MAX_LIGHTS}];
out vec2 q; out vec3 lit; out float al; out float sd;
${NOISE}
void main(){
  float i = float(gl_InstanceID); vec2 c = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2. - 1.;
  float a = h1(i * 3.3 + seed) * 6.28, r = R * .62 * sqrt(h1(i * 5.1 + seed)) * (1. - exp(-2.2 * t));
  vec2 p = O + vec2(cos(a), sin(a) * .85) * r + vec2(11. * t, 5. * t + 1.2 * t * t * .4);
  float s = R * (.34 + .30 * h1(i * 7.7 + seed)) * (.5 + .55 * sqrt(t));
  lit = vec3(.010,.012,.018);
  for (int k = 0; k < ${MAX_LIGHTS}; k++) { vec2 d = (p - lp[k].xy) / lp[k].z; lit += mix(vec3(dot(lc[k], vec3(.33))), lc[k], .5) * vec3(1.08,1.,.9) * lp[k].w * .17 / (1. + dot(d,d) * 3.5); }
  al = .34 * smoothstep(0., .5, t) * exp(-t * .42); q = c; sd = seed * 31. + i * 5.7;
  p += c * s; gl_Position = vec4(p.x / res.x * 2. - 1., 1. - p.y / res.y * 2., 0, 1);
}`;
const SMOKE_FS = `${HEAD}
in vec2 q; in vec3 lit; in float al; in float sd; out vec4 o; uniform float t;
${NOISE}
void main(){ float r = length(q); if (r > 1. || al < .02) discard;
  float n = fbm(q * 1.9 + sd + vec2(t * .05, 0)); 
  float a = al * smoothstep(1., .1, r) * smoothstep(.28, .72, n + .16 * (1. - r));
  o = vec4(lit * a * (.6 + n), a); }`;

/* Soft light flash the instant a shell breaks */
const FLASH_VS = `${HEAD}
uniform vec2 res, O; uniform float R; out vec2 q;
void main(){ q = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2. - 1.; vec2 p = O + q * R;
  gl_Position = vec4(p.x / res.x * 2. - 1., 1. - p.y / res.y * 2., 0, 1); }`;
const FLASH_FS = `${HEAD}
in vec2 q; out vec4 o; uniform vec3 cA;
void main(){ float r = length(q); float a = max(0., 1. - r); o = vec4(cA * (a * a * a * .5 + 2.5 * exp(-r * r * 90.)), 1); }`;

const BLUR_FS = `${HEAD}
in vec2 uv; out vec4 o; uniform sampler2D src; uniform vec2 d;
vec3 s(vec2 p){ return texture(src, p).rgb; }
void main(){ vec3 c = s(uv) * .227027;
  c += (s(uv + d*1.3846) + s(uv - d*1.3846)) * .316216;
  c += (s(uv + d*3.2308) + s(uv - d*3.2308)) * .070270; o = vec4(c, 1); }`;

const DOWN_FS = `${HEAD}
in vec2 uv; out vec4 o; uniform sampler2D src; uniform vec2 d; uniform float cut;
void main(){ vec3 c = vec3(0);
  for (int y = 0; y < 4; y++) for (int x = 0; x < 4; x++)
    c += max(min(texture(src, uv + (vec2(x, y) - 1.5) * .25 * d).rgb, vec3(14.)) - cut, 0.);
  o = vec4(c / 16., 1); }`;

const FINAL_FS = `${HEAD}
in vec2 uv; out vec4 o;
uniform sampler2D scene, b1, b2, b3;
vec3 aces(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14), 0., 1.); }
void main(){
  vec3 c = texture(scene, uv).rgb + texture(b1, uv).rgb * .34 + texture(b2, uv).rgb * .30 + texture(b3, uv).rgb * .30;
  c = pow(aces(c * 1.25), vec3(1. / 2.2));
  float a = max(c.r, max(c.g, c.b));
  a = max(0., a - .035) / .965;                      // drop the faint tail so the video stays clean
  o = vec4(min(c, vec3(a)), a);                      // premultiplied light over the page
}`;

/* ---------- shell recipes (linear light colours) ---------- */
const GOLD = [1.0, 0.56, 0.16];
const PALE = [1.0, 0.80, 0.46];
const COLOURS = {
  gold: GOLD,
  pale: PALE,
  red: [1.0, 0.10, 0.07],
  teal: [0.10, 0.66, 0.72],     // ThoughtFlows teal
  blue: [0.10, 0.30, 1.0],
  violet: [0.62, 0.26, 1.0],
  green: [0.16, 0.95, 0.30],
  rose: [1.0, 0.20, 0.42],
};
const RECIPES = [
  // chrysanthemum: long trailing petals
  { name: 'chrys', n: 240, trail: 0.70, life: 2.3, k: 1.9, g: 20, w: 1.25, gain: 1.5, head: 1.5, crackle: 0, smoke: 6 },
  // peony: clean round ball of colour with a contrasting heart
  { name: 'peony', n: 260, trail: 0.26, life: 1.9, k: 2.3, g: 17, w: 1.35, gain: 1.7, head: 2.4, crackle: 0, smoke: 5, inner: 0.3 },
  // golden willow: hangs and drips
  { name: 'willow', n: 180, trail: 1.35, life: 3.9, k: 1.35, g: 27, w: 1.1, gain: 1.35, head: 0.9, crackle: 420, from: 0.7, span: 2.6, smoke: 7 },
  // crackling crossette: gold stars that break into popping crackers
  { name: 'crackle', n: 120, trail: 0.42, life: 1.7, k: 2.0, g: 18, w: 1.25, gain: 1.5, head: 1.6, crackle: 900, from: 1.05, span: 1.15, smoke: 7 },
];
const PAIRS = [
  ['gold', 'pale'], ['red', 'gold'], ['teal', 'pale'], ['violet', 'gold'],
  ['blue', 'pale'], ['gold', 'red'], ['green', 'pale'], ['rose', 'gold'], ['teal', 'gold'],
];

const prng = (seed) => {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

/* One composed exposure, used for reduced motion and the still images.
   [x, y (share of the hero), age in seconds, recipe, colours, scale] */
const STILL_WIDE = [
  [0.115, 0.50, 1.05, 0, 'gold', 'pale', 1.35], [0.895, 0.46, 0.85, 1, 'violet', 'gold', 1.25],
  [0.255, 0.17, 0.62, 1, 'teal', 'pale', 0.80], [0.765, 0.15, 1.25, 2, 'gold', 'pale', 1.0],
  [0.50, 0.12, 0.50, 0, 'red', 'gold', 0.72], [0.30, 0.60, 0.70, 1, 'rose', 'gold', 0.70],
  [0.70, 0.63, 1.55, 3, 'gold', 'pale', 0.80],
];
const STILL_TALL = [
  [0.20, 0.67, 0.95, 0, 'gold', 'pale', 1.1], [0.72, 0.655, 0.75, 1, 'violet', 'gold', 1.1],
  [0.70, 0.225, 0.70, 1, 'teal', 'pale', 1.0], [0.44, 0.13, 1.1, 2, 'gold', 'pale', 1.1],
];

/* ---------- letters ---------- */
const FONT = '"Plus Jakarta Sans", "Montserrat", "Segoe UI", Arial, sans-serif';

const layoutText = (W, H) => {
  const narrow = W < 700;
  const lines = narrow
    ? [['HAPPY', 1], ['NEW YEAR', 1], ['2027', 1.7]]
    : [['HAPPY NEW YEAR', 1], ['2027', 1.95]];
  const probe = document.createElement('canvas').getContext('2d');
  const spaced = (txt, size) => {
    probe.font = `700 ${size}px ${FONT}`;
    const gap = size * 0.09;
    let x = 0;
    const glyphs = [...txt].map((ch) => {
      const w = probe.measureText(ch).width;
      const g = { ch, x, w };
      x += w + gap;
      return g;
    });
    return { glyphs, width: x - gap };
  };
  const unit = Math.max(...lines.map(([t, s]) => spaced(t, 100 * s).width));
  // Leave clear sky for the offer tag (left) and the badge (right)
  const maxW = narrow ? W * 0.80 : W * (W < 1100 ? 0.60 : 0.54);
  const size = Math.min((maxW / unit) * 100, H * (narrow ? 0.085 : 0.118));
  const gapY = size * 0.30;
  const total = lines.reduce((s, [, k]) => s + size * k * 0.74, 0) + gapY * (lines.length - 1);
  let y = H * (narrow ? 0.445 : 0.385) - total / 2;
  const out = [];
  lines.forEach(([txt, k], li) => {
    const s = size * k;
    const { glyphs, width } = spaced(txt, s);
    const x0 = (W - width) / 2;
    y += s * 0.74;
    glyphs.forEach((g) => {
      if (g.ch !== ' ') out.push({ ch: g.ch, x: x0 + g.x, y, w: g.w, size: s, line: li, year: li === lines.length - 1 });
    });
    y += gapY;
  });
  const widest = Math.max(...lines.map(([t, k]) => spaced(t, size * k).width));
  return { glyphs: out, rect: { x: (W - widest) / 2, y: y - gapY - total, w: widest, h: total } };
};

const sampleLetters = (layout, budget, rand) => {
  const cv = document.createElement('canvas');
  const cx = cv.getContext('2d', { willReadFrequently: true });
  const area = layout.glyphs.reduce((s, g) => s + g.size * g.size * 0.30, 0);
  const step = Math.max(1.7, Math.sqrt(area / budget));
  const data = [];
  let delay = 0;
  layout.glyphs.forEach((g, i) => {
    const pad = 4;
    cv.width = Math.ceil(g.w + pad * 2);
    cv.height = Math.ceil(g.size * 1.1);
    cx.font = `700 ${g.size}px ${FONT}`;
    cx.fillStyle = '#fff';
    cx.fillText(g.ch, pad, g.size * 0.86);
    const px = cx.getImageData(0, 0, cv.width, cv.height).data;
    if (i && layout.glyphs[i - 1].line !== g.line) delay += g.year ? 0.22 : 0.05;
    const ox = g.x + g.w / 2;
    const oy = g.y - g.size * 0.36;
    let row = 0;
    for (let yy = step / 2; yy < cv.height; yy += step * 0.87) {
      row += 1;
      for (let xx = (row % 2) * step * 0.5; xx < cv.width; xx += step) {
        if (px[((yy | 0) * cv.width + (xx | 0)) * 4 + 3] > 120) {
          const tx = g.x + xx - pad + (rand() - 0.5) * step * 0.55;
          const ty = g.y - g.size * 0.86 + yy + (rand() - 0.5) * step * 0.55;
          data.push(tx, ty, ox, oy, delay + rand() * 0.05, rand(), g.year ? 0.35 + rand() * 0.5 : rand() * 0.45, g.year ? 1 : 0);
        }
      }
    }
    delay += g.year ? 0.11 : 0.055;
  });
  // shuffle whole records so a partial draw is an even subset
  const n = data.length / 8;
  const arr = new Float32Array(data);
  const tmp = new Float32Array(8);
  for (let i = n - 1; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1));
    tmp.set(arr.subarray(i * 8, i * 8 + 8));
    arr.copyWithin(i * 8, j * 8, j * 8 + 8);
    arr.set(tmp, j * 8);
  }
  return { arr, n, step };
};

/* ---------- engine ---------- */
export default function createFireworks({ canvas, getAvoidRects, onReady, onLost, preserve = false }) {
  const gl = canvas.getContext('webgl2', {
    alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false,
    powerPreference: 'high-performance', preserveDrawingBuffer: preserve,
    failIfMajorPerformanceCaveat: !preserve,
  });
  if (!gl) return null;
  if (!gl.getExtension('EXT_color_buffer_float') && !gl.getExtension('EXT_color_buffer_half_float')) return null;

  const program = (vs, fs) => {
    const p = gl.createProgram();
    [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]].forEach(([type, src]) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      gl.attachShader(p, s);
      gl.deleteShader(s);
    });
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
      const log = [gl.getProgramInfoLog(p), ...gl.getAttachedShaders(p).map((s) => gl.getShaderInfoLog(s))].join('\n');
      throw new Error(log);
    }
    const u = {};
    const count = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
    for (let i = 0; i < count; i += 1) {
      const name = gl.getActiveUniform(p, i).name.replace('[0]', '');
      u[name] = gl.getUniformLocation(p, name);
    }
    return { p, u };
  };

  let P;
  try {
    P = {
      streak: program(STREAK_VS, STREAK_FS),
      point: program(POINT_VS, POINT_FS),
      smoke: program(SMOKE_VS, SMOKE_FS),
      flash: program(FLASH_VS, FLASH_FS),
      down: program(FULL_VS, DOWN_FS),
      blur: program(FULL_VS, BLUR_FS),
      final: program(FULL_VS, FINAL_FS),
    };
  } catch (e) {
    if (process.env.NODE_ENV !== 'production') console.warn('[fireworks]', e.message);
    return null;
  }

  const phone = Math.min(window.innerWidth, window.innerHeight) < 600;
  let quality = 1;
  let W = 0; let H = 0; let RW = 0; let RH = 0;
  let targets = null;
  let layout = null;
  let letters = { n: 0, step: 3 };
  let clock = 0;
  let raf = 0;
  let last = 0;
  let destroyed = false;
  let ready = false;
  let rand = prng(2027);
  let shells = [];          // { t0 (burst time), ... }
  let nextShell = 0;
  let cycleAt = 0;          // when the current word show began
  let side = 0;

  const emptyVao = gl.createVertexArray();
  const letterBuf = gl.createBuffer();
  const mkVao = (divisor) => {
    const v = gl.createVertexArray();
    gl.bindVertexArray(v);
    gl.bindBuffer(gl.ARRAY_BUFFER, letterBuf);
    [0, 1].forEach((i) => {
      gl.enableVertexAttribArray(i);
      gl.vertexAttribPointer(i, 4, gl.FLOAT, false, 32, i * 16);
      gl.vertexAttribDivisor(i, divisor);
    });
    return v;
  };
  const vaoInst = mkVao(1);
  const vaoPts = mkVao(0);
  gl.bindVertexArray(emptyVao);

  const target = (w, h) => {
    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA16F, w, h);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    const fbo = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
    return { tex, fbo, w, h };
  };
  const freeTargets = () => {
    if (targets) Object.values(targets).forEach((x) => { gl.deleteTexture(x.tex); gl.deleteFramebuffer(x.fbo); });
    targets = null;
  };

  const buildLetters = () => {
    layout = layoutText(W, H);
    letters = sampleLetters(layout, phone ? 1700 : 3400, prng(77));
    gl.bindBuffer(gl.ARRAY_BUFFER, letterBuf);
    gl.bufferData(gl.ARRAY_BUFFER, letters.arr, gl.STATIC_DRAW);
  };

  const allocate = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const budget = phone ? 0.9e6 : 1.7e6;
    const scale = Math.min(dpr, Math.sqrt(budget / (W * H))) * quality;
    RW = Math.max(2, Math.round(W * scale));
    RH = Math.max(2, Math.round(H * scale));
    canvas.width = RW;
    canvas.height = RH;
    freeTargets();
    const q = (d) => [Math.max(2, Math.round(RW / d)), Math.max(2, Math.round(RH / d))];
    targets = {
      scene: target(RW, RH),
      a1: target(...q(3)), b1: target(...q(3)),
      a2: target(...q(9)), b2: target(...q(9)),
      a3: target(...q(24)), b3: target(...q(24)),
    };
  };

  const resize = () => {
    const w = canvas.clientWidth; const h = canvas.clientHeight;
    if (!w || !h || (w === W && h === H)) return;
    // Mobile browsers resize when the address bar hides; keep the show running through it
    const small = W && w === W && Math.abs(h - H) < 130;
    W = w; H = h;
    allocate();
    buildLetters();
    if (!small) shells = [];
  };

  /* ---------- choreography ---------- */
  const hits = (x, y, r, box) =>
    x + r > box.x && x - r < box.x + box.w && y + r > box.y && y - r < box.y + box.h;

  const addShell = (burstAt, opts = {}) => {
    const recipe = RECIPES[opts.recipe ?? [0, 1, 1, 0, 2, 3][Math.floor(rand() * 6)]];
    const pair = PAIRS[Math.floor(rand() * PAIRS.length)];
    const base = Math.min(W * 0.62, H) * (phone ? 0.27 : 0.26);
    const size = base * (0.78 + rand() * 0.55) * (recipe.name === 'willow' ? 1.12 : 1) * (opts.scale || 1);
    let R = size; let x = opts.x; let y = opts.y;
    if (x === undefined) {
      const keep = getAvoidRects ? getAvoidRects() : [];
      const t = burstAt - cycleAt;
      const words = t > -0.5 && t < TEXT_HOLD + 2.2 ? [layout.rect] : [];
      side = 1 - side;
      let best = null;
      for (let i = 0; i < 26; i += 1) {
        const cx = side ? W * (0.52 + rand() * 0.44) : W * (0.04 + rand() * 0.44);
        const cy = H * (0.13 + rand() * (phone ? 0.58 : 0.47));
        const shrink = i < 16 ? 1 : 0.7;
        const clash = keep.some((b) => hits(cx, cy, size * shrink * 0.92, b))
          || words.some((b) => hits(cx, cy, size * shrink * 0.62, b));
        if (!clash) { best = [cx, cy, shrink]; break; }
      }
      if (!best) return;
      [x, y] = best; R *= best[2];
    }
    const gold = recipe.name === 'willow' || recipe.name === 'crackle';
    shells.push({
      t0: burstAt, x, y, R, recipe,
      seed: rand() * 90 + 1,
      cA: opts.a || (gold ? GOLD : COLOURS[pair[0]]),
      cB: opts.b || COLOURS[pair[1]],
      rise: 1.05 + rand() * 0.35,
      from: Math.min(W * 0.96, Math.max(W * 0.04, x + (rand() - 0.5) * W * 0.10)),
      gain: opts.gain || 1,
    });
  };

  const plan = () => {
    // one word show per cycle, opening almost immediately
    if (clock >= cycleAt + CYCLE) cycleAt += CYCLE;
    while (nextShell < clock + 1.6) {
      const t = nextShell - cycleAt;
      const p = ((t % CYCLE) + CYCLE) % CYCLE;
      if (p > 10.2 && p < 14.2) {                        // finale once the words have fallen
        addShell(nextShell, { scale: 1.18, recipe: rand() < 0.45 ? 2 : undefined });
        nextShell += 0.42 + rand() * 0.38;
      } else {
        addShell(nextShell);
        nextShell += (phone ? 0.70 : 0.36) + rand() * 0.42;
      }
    }
    shells = shells.filter((s) => clock - s.t0 < 8);
  };

  const reset = () => { clock = 0; cycleAt = 0.95; nextShell = 0.35; shells = []; rand = prng(2027); side = 0; };

  /* ---------- drawing ---------- */
  const use = (prog) => { gl.useProgram(prog.p); return prog.u; };
  const lp = new Float32Array(MAX_LIGHTS * 4);
  const lc = new Float32Array(MAX_LIGHTS * 3);

  const collectLights = (wordsT) => {
    const list = [];
    shells.forEach((s) => {
      const t = clock - s.t0;
      if (t < 0 || t > s.recipe.life) return;
      const f = t / s.recipe.life;
      list.push([s.x, s.y + 10 * t, s.R * 1.5, s.gain * (5 * Math.exp(-t * 9) + 1.5 * (1 - f) ** 1.5), s.cA]);
    });
    if (wordsT > 0 && wordsT < TEXT_HOLD + 2) {
      const r = layout.rect;
      const k = Math.min(1, wordsT / 1.2) * Math.min(1, (TEXT_HOLD + 2 - wordsT) / 2);
      list.push([r.x + r.w / 2, r.y + r.h / 2, r.w * 0.5, 0.75 * k, GOLD]);
    }
    list.sort((a, b) => b[3] - a[3]);
    for (let i = 0; i < MAX_LIGHTS; i += 1) {
      const l = list[i];
      lp.set(l ? [l[0], l[1], Math.max(l[2], 1), l[3]] : [0, 0, 1, 0], i * 4);
      lc.set(l ? l[4] : [0, 0, 0], i * 3);
    }
  };

  const pass = (u, from, to, dx, dy) => {
    gl.bindFramebuffer(gl.FRAMEBUFFER, to.fbo);
    gl.viewport(0, 0, to.w, to.h);
    gl.bindTexture(gl.TEXTURE_2D, from.tex);
    gl.uniform2f(u.d, dx, dy);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  const blur = (src, tmp, dst, cut) => {
    let u = use(P.down);
    gl.uniform1i(u.src, 0);
    gl.uniform1f(u.cut, cut);
    pass(u, src, dst, 1 / dst.w, 1 / dst.h);
    u = use(P.blur);
    gl.uniform1i(u.src, 0);
    pass(u, dst, tmp, 1 / dst.w, 0);
    pass(u, tmp, dst, 0, 1 / dst.h);
  };

  const draw = () => {
    const wy = H + 4;
    const ps = RW / W;
    const wordsT = clock - cycleAt;
    collectLights(wordsT);

    gl.activeTexture(gl.TEXTURE0);
    gl.bindVertexArray(emptyVao);
    gl.bindFramebuffer(gl.FRAMEBUFFER, targets.scene.fbo);
    gl.viewport(0, 0, RW, RH);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    let u;

    gl.enable(gl.BLEND);

    // smoke
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    u = use(P.smoke);
    gl.uniform2f(u.res, W, H);
    gl.uniform4fv(u.lp, lp);
    gl.uniform3fv(u.lc, lc);
    shells.forEach((s) => {
      const t = clock - s.t0;
      if (t <= 0 || t > 7) return;
      gl.uniform1f(u.t, t);
      gl.uniform1f(u.seed, s.seed);
      gl.uniform1f(u.R, s.R);
      gl.uniform2f(u.O, s.x, s.y);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, phone ? 3 : s.recipe.smoke - 1);
    });

    gl.blendFunc(gl.ONE, gl.ONE);

    // break flash
    u = use(P.flash);
    gl.uniform2f(u.res, W, H);
    shells.forEach((s) => {
      const t = clock - s.t0;
      if (t < 0 || t > 0.4) return;
      const k = Math.exp(-t * 13) * s.gain;
      gl.uniform2f(u.O, s.x, s.y);
      gl.uniform1f(u.R, s.R * 1.1);
      gl.uniform3f(u.cA, (0.6 + s.cA[0]) * k, (0.5 + s.cA[1]) * k, (0.4 + s.cA[2]) * k);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    });

    const thick = phone ? 0.85 : Math.max(0.9, Math.min(1.5, H / 850));

    // streaks
    u = use(P.streak);
    gl.uniform2f(u.res, W, H);
    gl.uniform1f(u.px, 0.5 / ps);
    gl.uniform2f(u.wind, 5, 0);
    const strip = (segs, n) => {
      gl.uniform1f(u.segs, segs);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, (segs + 1) * 2, n);
    };
    shells.forEach((s) => {
      const r = s.recipe;
      const t = clock - s.t0;
      gl.uniform1f(u.seed, s.seed);
      if (t < 0 && t > -s.rise) {
        gl.uniform1i(u.mode, 1);
        gl.uniform2f(u.O, s.from, wy - 6);
        gl.uniform2f(u.A, s.x, s.y);
        gl.uniform1f(u.t, t + s.rise);
        gl.uniform1f(u.dur, s.rise);
        gl.uniform1f(u.trail, 0.34);
        gl.uniform1f(u.life, 1);
        gl.uniform1f(u.width, 1.7 * thick);
        gl.uniform1f(u.gain, 1.5);
        gl.uniform3fv(u.cA, PALE);
        strip(14, 1);
      } else if (t >= 0 && t < r.life * 1.15) {
        gl.uniform1i(u.mode, 0);
        gl.uniform2f(u.O, s.x, s.y);
        gl.uniform1f(u.R, s.R);
        gl.uniform1f(u.K, r.k);
        gl.uniform1f(u.G, r.g);
        gl.uniform1f(u.N, r.n);
        gl.uniform1f(u.inner, r.inner || 0);
        gl.uniform1f(u.t, t);
        gl.uniform1f(u.trail, r.trail);
        gl.uniform1f(u.life, r.life);
        gl.uniform1f(u.width, r.w * thick);
        gl.uniform1f(u.gain, r.gain * s.gain);
        gl.uniform3fv(u.cA, s.cA);
        gl.uniform3fv(u.cB, s.cB);
        strip(r.trail > 1 ? 14 : 9, r.n);
      }
    });

    // ground crackers: golden fountains along the bottom edge
    const fount = Math.sin(clock * 0.9) * 0.5 + 0.5;
    const spots = W < 700 ? [0.32] : [0.24, 0.60];       // clear of the pause button and tagline
    gl.uniform1i(u.mode, 2);
    gl.uniform1f(u.t, clock + 3);
    gl.uniform1f(u.life, 0.8);
    gl.uniform1f(u.trail, 0.07);
    gl.uniform1f(u.R, H * 0.44);
    gl.uniform1f(u.K, 1.5);
    gl.uniform1f(u.G, H * 0.26);
    gl.uniform1f(u.width, 0.62 * thick);
    gl.uniform3fv(u.cA, GOLD);
    spots.forEach((fx, i) => {
      gl.uniform1f(u.seed, 10 + i);
      gl.uniform1f(u.gain, 0.85 + 0.35 * (i % 2 ? fount : 1 - fount));
      gl.uniform2f(u.O, W * fx, wy - 3);
      strip(4, phone ? 130 : 240);
    });

    // letters
    const wordsOn = wordsT > 0 && wordsT < TEXT_HOLD + 4.5 && letters.n;
    const wordK = 4.6;
    const wordG = 17;
    const wordR = layout.glyphs[0].size * 0.16;
    if (wordsOn) {
      gl.bindVertexArray(vaoInst);
      gl.uniform1i(u.mode, 3);
      gl.uniform1f(u.t, wordsT);
      gl.uniform1f(u.hold, TEXT_HOLD);
      gl.uniform1f(u.K, wordK);
      gl.uniform1f(u.G, wordG);
      gl.uniform1f(u.R, wordR);
      gl.uniform1f(u.trail, 0.30);
      gl.uniform1f(u.life, 1);
      gl.uniform1f(u.width, Math.max(0.55, letters.step * 0.24));
      gl.uniform1f(u.gain, 0.95);
      gl.uniform3f(u.cA, 1.0, 0.60, 0.20);
      gl.uniform3f(u.cB, 1.0, 0.82, 0.50);
      strip(7, letters.n);
      gl.bindVertexArray(emptyVao);
    }

    // heads + crackle
    u = use(P.point);
    gl.uniform2f(u.res, W, H);
    gl.uniform1f(u.scale, ps);
    gl.uniform2f(u.wind, 5, 0);
    shells.forEach((s) => {
      const r = s.recipe;
      const t = clock - s.t0;
      if (t < 0 || t > r.life + 1.2) return;
      gl.uniform1f(u.seed, s.seed);
      gl.uniform2f(u.O, s.x, s.y);
      gl.uniform1f(u.R, s.R);
      gl.uniform1f(u.K, r.k);
      gl.uniform1f(u.G, r.g);
      gl.uniform1f(u.N, r.n);
      gl.uniform1f(u.inner, r.inner || 0);
      gl.uniform1f(u.t, t);
      gl.uniform1f(u.life, r.life);
      gl.uniform1i(u.mode, 0);
      gl.uniform1f(u.size, 6.5 * thick);
      gl.uniform1f(u.gain, r.head * s.gain);
      gl.uniform3fv(u.cA, s.cA);
      gl.uniform3fv(u.cB, s.cB);
      gl.drawArrays(gl.POINTS, 0, r.n);
      if (r.crackle && t > r.from) {
        gl.uniform1i(u.mode, 1);
        gl.uniform1f(u.from, r.from);
        gl.uniform1f(u.span, r.span);
        gl.uniform1f(u.size, (r.name === 'crackle' ? 6 : 4.5) * thick);
        gl.uniform1f(u.gain, (r.name === 'crackle' ? 3.8 : 2.2) * s.gain);
        gl.uniform3f(u.cA, 1.0, 0.80, 0.50);
        gl.drawArrays(gl.POINTS, 0, phone ? r.crackle * 0.6 : r.crackle);
      }
    });
    if (wordsOn) {
      gl.bindVertexArray(vaoPts);
      gl.uniform1f(u.t, wordsT);
      gl.uniform1f(u.hold, TEXT_HOLD);
      gl.uniform1f(u.K, wordK);
      gl.uniform1f(u.G, wordG);
      gl.uniform1f(u.R, wordR);
      gl.uniform1i(u.mode, 3);
      gl.uniform1f(u.size, Math.max(3.2, letters.step * 1.9));
      gl.uniform1f(u.gain, 1.25);
      gl.uniform3f(u.cA, 1.0, 0.60, 0.20);
      gl.uniform3f(u.cB, 1.0, 0.84, 0.54);
      gl.drawArrays(gl.POINTS, 0, letters.n);
      gl.uniform1i(u.mode, 4);
      gl.uniform1f(u.size, 5 * thick);
      gl.uniform1f(u.gain, 1.5);
      gl.drawArrays(gl.POINTS, 0, Math.floor(letters.n * 0.6));
      gl.bindVertexArray(emptyVao);
    }

    // camera: bloom and tone map
    gl.disable(gl.BLEND);
    blur(targets.scene, targets.a1, targets.b1, 0.10);
    blur(targets.b1, targets.a2, targets.b2, 0);
    blur(targets.b2, targets.a3, targets.b3, 0);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, RW, RH);
    u = use(P.final);
    ['scene', 'b1', 'b2', 'b3'].forEach((k, i) => {
      gl.activeTexture(gl.TEXTURE0 + i);
      gl.bindTexture(gl.TEXTURE_2D, targets[k].tex);
      gl.uniform1i(u[k], i);
    });
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.activeTexture(gl.TEXTURE0);
  };

  /* ---------- loop with automatic quality control ---------- */
  let slow = 0;
  let frames = 0;
  const tick = (now) => {
    raf = 0;
    if (destroyed) return;
    const gap = last ? now - last : 16;
    last = now;
    const dt = Math.min(0.05, gap / 1000);
    if (gap < 400) {
      frames += 1;
      if (gap > 24) slow += 1;
      if (frames >= 50) {
        if (slow > 24 && quality > 0.65) { quality *= 0.8; allocate(); }
        frames = 0; slow = 0;
      }
    }
    clock += dt;
    plan();
    draw();
    if (!ready) { ready = true; if (onReady) onReady(); }
    raf = requestAnimationFrame(tick);
  };

  const onContextLost = (e) => {
    e.preventDefault();
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
    destroyed = true;
    if (onLost) onLost();
  };
  canvas.addEventListener('webglcontextlost', onContextLost);

  resize();
  reset();

  return {
    start() { if (!raf && !destroyed && W) { last = 0; raf = requestAnimationFrame(tick); } },
    stop() { if (raf) cancelAnimationFrame(raf); raf = 0; },
    resize,
    relayout() { if (W && !destroyed) buildLetters(); },
    /* One fixed frame: the composed exposure, or the show exactly `seconds` in */
    renderStill(seconds) {
      if (destroyed || !W) return;
      reset();
      if (seconds === undefined) {
        clock = cycleAt + 4.6;
        (W < 700 ? STILL_TALL : STILL_WIDE).forEach(([x, y, age, recipe, a, b, scale]) => {
          addShell(clock - age, { x: x * W, y: y * H, recipe, a: COLOURS[a], b: COLOURS[b], scale });
        });
      } else {
        while (clock < seconds) { clock = Math.min(seconds, clock + 0.05); plan(); }
      }
      draw();
      if (!ready) { ready = true; if (onReady) onReady(); }
    },
    destroy() {
      destroyed = true;
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      canvas.removeEventListener('webglcontextlost', onContextLost);
      if (gl.isContextLost()) return;
      freeTargets();
      Object.values(P).forEach((x) => gl.deleteProgram(x.p));
      gl.deleteBuffer(letterBuf);
    },
  };
}
