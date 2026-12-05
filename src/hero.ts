// "The pointer is the sun": the balcony view moves from dawn to night as the pointer crosses the hero.
import gsap from 'gsap';
import { $, $$, reduced, fine, lowPower, compact, mix, rnd } from './env';
import { TIME_KEYS, TIME_PAL, TIME_FOG, TIME_MIN, TIME_LABEL } from './data';
import { buildScene } from './scene';

const hero = $('#hero');
const stage = $('#heroStage');
const svg = $<SVGSVGElement>('#heroScene');
const photos = $$('.hp', hero);
const fg = $('.hero-fg', hero);
const range = $<HTMLInputElement>('#timeRange');
const dialT = $('#dialT'), dialL = $('#dialL');
const arc = $<SVGPathElement>('#arcP'), sunMark = $<SVGGElement>('#sun');

let t = 0, target = 0, lastInput = performance.now(), visible = true, running = false, last = performance.now();
let px = 0, py = 0, tx = 0, ty = 0; // parallax
const scene = buildScene(svg, { id: 'h', sun: true });

// blend palette for time t
function segment(t: number) {
  let i = 0;
  while (i < TIME_KEYS.length - 2 && t > TIME_KEYS[i + 1]) i++;
  const k = (t - TIME_KEYS[i]) / (TIME_KEYS[i + 1] - TIME_KEYS[i]);
  return [i, Math.max(0, Math.min(1, k))] as const;
}
function minutes(t: number) {
  for (let i = 0; i < TIME_MIN.length - 1; i++) {
    const [a, ma] = TIME_MIN[i], [b, mb] = TIME_MIN[i + 1];
    if (t <= b) return ma + (mb - ma) * ((t - a) / (b - a));
  }
  return TIME_MIN[TIME_MIN.length - 1][1];
}
const hhmm = (m: number) => { const r = Math.round(m / 5) * 5; return String(Math.floor(r / 60) % 24).padStart(2, '0') + ':' + String(r % 60).padStart(2, '0'); };
const label = (m: number) => (TIME_LABEL.find(([lim]) => m < lim) || TIME_LABEL[TIME_LABEL.length - 1])[1];

let fogDensity = 1, fogRGB = '244,246,241';
const arcLen = arc.getTotalLength();
let lastPainted = -1, photoMode = false, lastClock = '';
const heroPhotos = $('.hero-photos');

function paint() {
  if (Math.abs(t - lastPainted) < 0.0008) return;
  lastPainted = t;
  const [i, k] = segment(t);
  const A = TIME_PAL[i], B = TIME_PAL[i + 1];
  if (!photoMode) for (const key in A) {
    if (key === 'scrimA' || key === 'scrimC' || key === 'fog' || key === 'ink' || key === 'bg') continue;
    svg.style.setProperty('--' + key, mix(A[key] as any, B[key] as any, k));
  }
  const ink = mix(A.ink as string, B.ink as string, k), bg = mix(A.bg as string, B.bg as string, k);
  const sc = mix(A.scrimC as string, B.scrimC as string, k), sa = +mix(A.scrimA as number, B.scrimA as number, k);
  hero.style.setProperty('--hero-ink', ink);
  hero.style.setProperty('--hero-bg', bg);
  const r = parseInt(sc.slice(1, 3), 16), g = parseInt(sc.slice(3, 5), 16), b = parseInt(sc.slice(5, 7), 16);
  hero.style.setProperty('--scrim', `rgba(${r},${g},${b},${sa})`);
  const f = mix(A.fog as string, B.fog as string, k);
  fogRGB = `${parseInt(f.slice(1, 3), 16)},${parseInt(f.slice(3, 5), 16)},${parseInt(f.slice(5, 7), 16)}`;
  fogDensity = TIME_FOG[i] + (TIME_FOG[i + 1] - TIME_FOG[i]) * k;
  hero.classList.toggle('is-night', t > .8);
  document.getElementById('top')?.classList.toggle('on-dark', t > .8);
  // photo weights
  // two neighbours crossfade: the lower layer stays opaque under the upper one, so the painting never ghosts through
  const w = photos.map((_, n) => Math.max(0, 1 - Math.abs(t - TIME_KEYS[n]) / .33));
  photos.forEach((p, n) => { const under = w[n] > 0 && w.slice(n + 1).some(v => v > 0) && !!p.querySelector('img') && !!photos[n + 1]?.querySelector('img'); p.style.opacity = String(under ? 1 : w[n]); });
  // sun in the painted scene: rises left of centre, sets behind the peaks, the moon climbs at night
  if (scene.sun && !photoMode) {
    const x = 640 + t * 820;
    const y = t < .74 ? 520 - Math.sin(Math.PI * Math.min(1, (t + .06) / .82)) * 380 : 560 - ((t - .74) / .26) * 420;
    scene.sun.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
  }
  const pt = arc.getPointAtLength(t * arcLen);
  sunMark.setAttribute('transform', `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})`);
  hero.style.setProperty('--moon', String(Math.max(0, (t - .76) / .2)));
  const m = minutes(t), clock = hhmm(m);
  if (clock !== lastClock) {
    lastClock = clock;
    dialT.textContent = clock;
    dialL.textContent = label(m);
    range.value = String(Math.round(t * 1000));
    range.setAttribute('aria-valuetext', `${clock}, ${label(m).toLowerCase()}`);
  }
}

/* ---- mist: tileable noise drawn at quarter resolution, parted gently by the pointer ---- */
const cv = $<HTMLCanvasElement>('#fog'), cx = cv.getContext('2d')!;
const SC = compact ? 8 : lowPower ? 6 : 4, CELL = 14;
let W = 0, H = 0, fw = 0, fh = 0, gw = 0, gh = 0, field = new Float32Array(1);
const fcv = document.createElement('canvas'), fctx = fcv.getContext('2d')!;
let fimg: ImageData;
const tex = document.createElement('canvas'); tex.width = 256; tex.height = 128;
{
  const tc = tex.getContext('2d')!, im = tc.createImageData(256, 128), g: number[] = [];
  for (let i = 0; i < 64 * 32; i++) g.push(rnd());
  const val = (x: number, y: number, p: number, q: number) => {
    const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, s = (v: number) => v * v * (3 - 2 * v);
    const a = g[(yi % q) * 64 + (xi % p)], b = g[(yi % q) * 64 + ((xi + 1) % p)], c = g[((yi + 1) % q) * 64 + (xi % p)], d = g[((yi + 1) % q) * 64 + ((xi + 1) % p)];
    return a + (b - a) * s(xf) + (c - a) * s(yf) + (a - b - c + d) * s(xf) * s(yf);
  };
  for (let y = 0; y < 128; y++) for (let x = 0; x < 256; x++) {
    let n = 0, amp = .5, fr = 1;
    for (let o = 0; o < 4; o++) { n += amp * val(x / 256 * 8 * fr, y / 128 * 4 * fr, 8 * fr, 4 * fr); amp *= .5; fr *= 2; }
    const a = Math.max(0, Math.min(1, (n - .28) * 1.9)), i = (y * 256 + x) * 4;
    im.data[i] = im.data[i + 1] = im.data[i + 2] = 255; im.data[i + 3] = a * 255;
  }
  tc.putImageData(im, 0, 0);
}
const tinted = document.createElement('canvas'); tinted.width = 256; tinted.height = 128;
let tintedFor = '';
function tint() {
  if (tintedFor === fogRGB) return; tintedFor = fogRGB;
  const tc = tinted.getContext('2d')!;
  tc.clearRect(0, 0, 256, 128); tc.globalCompositeOperation = 'source-over'; tc.drawImage(tex, 0, 0);
  tc.globalCompositeOperation = 'source-in'; tc.fillStyle = `rgb(${fogRGB})`; tc.fillRect(0, 0, 256, 128); tc.globalCompositeOperation = 'source-over';
}
function size() {
  const r = hero.getBoundingClientRect(); W = r.width; H = r.height;
  fw = Math.ceil(W / SC); fh = Math.ceil(H / SC); cv.width = fw; cv.height = fh;
  gw = Math.ceil(W / CELL); gh = Math.ceil(H / CELL); field = new Float32Array(gw * gh);
  fcv.width = gw; fcv.height = gh; fimg = fctx.createImageData(gw, gh);
}
const ptr = { x: -1, y: -1, px: -1, py: -1, on: false };
function splat(x: number, y: number, r: number, s: number) {
  const cg = x / CELL, rg = y / CELL, R = r / CELL;
  for (let j = Math.max(0, rg - R | 0); j <= Math.min(gh - 1, rg + R | 0); j++) for (let i = Math.max(0, cg - R | 0); i <= Math.min(gw - 1, cg + R | 0); i++) {
    const d = Math.hypot(i - cg, j - rg) / R; if (d < 1) { const k = j * gw + i; field[k] = Math.min(1, field[k] + s * (1 - d * d)); }
  }
}
function drawFog(now: number, dt: number) {
  tint();
  if (ptr.on && ptr.px >= 0) {
    const dx = ptr.x - ptr.px, dy = ptr.y - ptr.py, dist = Math.hypot(dx, dy), n = Math.max(1, dist / 20 | 0);
    for (let i = 1; i <= n; i++) splat(ptr.px + dx * i / n, ptr.py + dy * i / n, Math.min(W, H) * .1, .12 + Math.min(1, dist / 50) * .2);
  }
  ptr.px = ptr.x; ptr.py = ptr.y;
  const heal = Math.exp(-dt * .5);
  for (let k = 0; k < field.length; k++) field[k] *= heal;
  cx.clearRect(0, 0, fw, fh);
  if (fogDensity < .02) return;
  const tt = now / 1000;
  const lay = (sp: number, sc: number, a: number, y: number) => {
    const tw = fw * sc, th = tw / 2; const ox = -((tt * sp * fw) % tw);
    cx.globalAlpha = fogDensity * a; for (let x = ox; x < fw; x += tw) cx.drawImage(tinted, x, y * fh - th / 2, tw, th);
  };
  lay(.010, 1.4, .85, .7); lay(.019, .9, .7, .82); lay(.005, 1.9, .45, .5);
  const g = cx.createLinearGradient(0, fh * .5, 0, fh);
  g.addColorStop(0, `rgba(${fogRGB},0)`); g.addColorStop(.5, `rgba(${fogRGB},${.55 * fogDensity})`); g.addColorStop(1, `rgba(${fogRGB},${.2 * fogDensity})`);
  cx.globalAlpha = 1; cx.fillStyle = g; cx.fillRect(0, 0, fw, fh);
  const d = fimg.data; for (let k = 0; k < field.length; k++) d[k * 4 + 3] = Math.min(255, field[k] * 300);
  fctx.putImageData(fimg, 0, 0);
  cx.globalCompositeOperation = 'destination-out'; cx.drawImage(fcv, 0, 0, fw, fh); cx.globalCompositeOperation = 'source-over';
}

/* ---- loop ---- */
const qFar = { x: 0, y: 0 };
let lastPk = '', fogTick = 0;
function frame(now: number) {
  const dt = Math.min(.05, (now - last) / 1000); last = now;
  // idle: the day plays slowly by itself
  if (now - lastInput > 5000) { target += dt / 48; if (target > 1.0001) { target = 0; t = 0; } }
  t += (target - t) * (1 - Math.exp(-dt * 3.2));
  paint();
  // parallax: layers drift against the pointer at different depths
  px += (tx - px) * (1 - Math.exp(-dt * 4)); py += (ty - py) * (1 - Math.exp(-dt * 4));
  qFar.x = px; qFar.y = py;
  if (!photoMode && photos.every(p => p.querySelector('img'))) { photoMode = true; svg.style.display = 'none'; lastPainted = -1; }
  if (!photoMode) {
    scene.far.setAttribute('transform', `translate(${(-px * 10).toFixed(2)} ${(-py * 5).toFixed(2)})`);
    scene.mid.setAttribute('transform', `translate(${(-px * 22).toFixed(2)} ${(-py * 9).toFixed(2)})`);
    scene.near.setAttribute('transform', `translate(${(-px * 40).toFixed(2)} ${(-py * 14).toFixed(2)})`);
  }
  const pk = px.toFixed(3) + py.toFixed(3);
  if (pk !== lastPk) { // only touch the layers when the parallax actually moved (it never does on touch screens)
    lastPk = pk;
    heroPhotos.style.transform = `translate3d(${(-px * 12).toFixed(2)}px,${(-py * 8).toFixed(2)}px,0) scale(1.04)`;
    fg.style.transform = `translate3d(${(-px * 34).toFixed(2)}px,${(-py * 16).toFixed(2)}px,0) scale(1.06)`;
  }
  if (!compact || (++fogTick & 1)) drawFog(now, dt); // phones paint the mist at half rate
  if (running) requestAnimationFrame(frame);
}
function start() { if (!running && visible && !document.hidden && !reduced) { running = true; last = performance.now(); requestAnimationFrame(frame); } }
function stop() { running = false; }

export function setupHero() {
  size();
  new ResizeObserver(() => { size(); lastPainted = -1; if (reduced) { paint(); drawFog(performance.now(), 0); } }).observe(hero);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; visible ? start() : stop(); }).observe(hero);
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
  hero.addEventListener('pointermove', e => {
    const r = hero.getBoundingClientRect();
    ptr.x = e.clientX - r.left; ptr.y = e.clientY - r.top;
    if (!ptr.on) { ptr.px = ptr.x; ptr.py = ptr.y; } ptr.on = true;
    tx = (ptr.x / r.width - .5) * 2; ty = (ptr.y / r.height - .5) * 2;
    if (fine && !(e.target as HTMLElement).closest('.dial,.hero-copy a')) { target = Math.max(0, Math.min(1, (ptr.x / r.width - .04) / .92)); lastInput = performance.now(); }
  });
  hero.addEventListener('pointerleave', () => { ptr.on = false; ptr.px = -1; tx = 0; ty = 0; });
  range.addEventListener('input', () => { target = +range.value / 1000; lastInput = performance.now(); if (reduced) { t = target; paint(); } });
  t = target = 0; paint();
  if (reduced) { fogDensity = .5; drawFog(performance.now(), 0); } else start();
  // mist bands in the painted scene drift
  if (!reduced) gsap.to(svg.querySelectorAll('.mband'), { x: 140, duration: 16, ease: 'sine.inOut', yoyo: true, repeat: -1 });
}

// headline and controls rise as the intro clears
export function heroIn(immediate = false) {
  if (reduced || immediate) return;
  gsap.from('.hero h1 .ln>span', { yPercent: 115, rotate: 5, duration: 1.4, ease: 'expo.out', stagger: .1 });
  gsap.from('.hero-copy p, .hero .acts .btn, .dial', { y: 28, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: .08, delay: .35 });
  gsap.fromTo(stage, { scale: 1.16 }, { scale: 1, duration: 2.2, ease: 'expo.out' });
}
export { stage as heroStage };
