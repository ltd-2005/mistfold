// Kinetic type and scroll depth: headings lean with scroll speed, letters ripple under the pointer,
// activity cards drift at their own speeds while scrolling and shift against the pointer.
// All motion is transform-only and stays off with prefers-reduced-motion.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { $, $$, reduced, fine, compact, lowPower } from './env';

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

/* ---- headings lean into the scroll: skew follows velocity and settles when scrolling stops ---- */
function scrollLean() {
  if (lowPower) return;
  const heads = $$('h2:not(.sr), .statement').map(el => {
    el.style.transformOrigin = '0% 100%';
    return { el, to: gsap.quickTo(el, 'skewX', { duration: .7, ease: 'power3' }), on: false };
  });
  const io = new IntersectionObserver(es => es.forEach(e => { const h = heads.find(x => x.el === e.target)!; h.on = e.isIntersecting; if (!h.on) h.to(0); }), { rootMargin: '10% 0px' });
  heads.forEach(h => io.observe(h.el));
  ScrollTrigger.create({
    start: 0, end: 'max',
    onUpdate: self => { const k = clamp(self.getVelocity() / -380, -5, 5); for (const h of heads) if (h.on) h.to(k); }
  });
  ScrollTrigger.addEventListener('scrollEnd', () => heads.forEach(h => h.on && h.to(0)));
}

/* ---- letters ripple under the pointer (split on first hover, after the entrance reveal is done) ---- */
function splitChars(h: HTMLElement) {
  h.setAttribute('aria-label', h.textContent!.trim().replace(/\s+/g, ' '));
  const chars: HTMLElement[] = [];
  const walk = (n: Node) => {
    [...n.childNodes].forEach(c => {
      if (c.nodeType === 3) {
        const frag = document.createDocumentFragment();
        (c.textContent || '').split(/(\s+)/).forEach(w => {
          if (!w) return;
          if (/^\s+$/.test(w)) { frag.append(' '); return; }
          const word = document.createElement('span'); word.className = 'kw'; word.setAttribute('aria-hidden', 'true');
          [...w].forEach(ch => { const s = document.createElement('span'); s.className = 'kc'; s.textContent = ch; word.append(s); chars.push(s); });
          frag.append(word);
        });
        c.replaceWith(frag);
      } else if (c.nodeType === 1) walk(c);
    });
  };
  walk(h);
  return chars;
}

function ripple() {
  if (!fine) return;
  $$('h2:not(.sr)').forEach(h => {
    let chars: HTMLElement[] | null = null, boxes: { x: number; y: number }[] = [], vals: number[] = [];
    let mx = 0, my = 0, active = false, raf = 0;
    const R = 130;
    const tick = () => {
      let moving = false;
      chars!.forEach((c, i) => {
        const d = Math.hypot(boxes[i].x - mx, boxes[i].y - my);
        const goal = active ? Math.pow(Math.max(0, 1 - d / R), 2) : 0;
        vals[i] += (goal - vals[i]) * .16;
        if (Math.abs(goal - vals[i]) > .004) moving = true; else vals[i] = goal;
        c.style.transform = vals[i] ? `translate3d(0,${(-vals[i] * 0.09).toFixed(3)}em,0) scaleY(${(1 + vals[i] * .12).toFixed(3)})` : '';
      });
      raf = moving || active ? requestAnimationFrame(tick) : 0;
    };
    h.addEventListener('pointerenter', e => {
      if (h.querySelector('.rl')) return; // entrance reveal still running
      if (!chars) { chars = splitChars(h); vals = chars.map(() => 0); }
      boxes = chars.map(c => { const r = c.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
      mx = e.clientX; my = e.clientY; active = true;
      if (!raf) raf = requestAnimationFrame(tick);
    });
    h.addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; });
    h.addEventListener('pointerleave', () => { active = false; });
  });
}

/* ---- scroll parallax: activity cards and day-of-stay photos drift at different speeds ---- */
function scrollDepth() {
  if (compact) return;
  const trig = (el: Element) => ({ trigger: el, start: 'top bottom', end: 'bottom top', scrub: .6 });
  const speeds: Record<string, number> = { a1: 0, a2: 60, a3: 34, a4: -22, a5: 54 };
  $$('.act').forEach(el => {
    const s = speeds[[...el.classList].find(c => /^a\d$/.test(c)) || ''] || 0;
    if (s) gsap.fromTo(el, { y: s }, { y: -s, ease: 'none', scrollTrigger: trig(el) });
  });
  $$('.step .ph').forEach((el, i) => gsap.fromTo(el, { y: i % 2 ? 26 : -18 }, { y: i % 2 ? -26 : 18, ease: 'none', scrollTrigger: trig(el) }));
}

/* ---- cursor depth: activity cards slide against the pointer, each at its own depth ---- */
function pointerDepth() {
  if (!fine) return;
  const sec = $('#do'); if (!sec) return;
  const depth = [10, 26, 16, 30, 20];
  const items = $$('.act', sec).map((el, i) => {
    const o = { x: 0, y: 0 }, d = depth[i % depth.length];
    const set = () => { el.style.translate = `${o.x.toFixed(1)}px ${o.y.toFixed(1)}px`; };
    return { d, qx: gsap.quickTo(o, 'x', { duration: 1.2, ease: 'power3', onUpdate: set }), qy: gsap.quickTo(o, 'y', { duration: 1.2, ease: 'power3', onUpdate: set }) };
  });
  sec.addEventListener('pointermove', e => {
    const nx = e.clientX / innerWidth - .5, ny = e.clientY / innerHeight - .5;
    items.forEach(it => { it.qx(-nx * it.d * 2); it.qy(-ny * it.d); });
  }, { passive: true });
  sec.addEventListener('pointerleave', () => items.forEach(it => { it.qx(0); it.qy(0); }));
}

/* ---- marquees: words and photo pills drift sideways; hovering a word thickens it and shifts its colour ---- */
function marquees() {
  $$('.mq').forEach(mq => {
    const items = mq.dataset.mq!.split('|');
    const set = document.createDocumentFragment();
    items.forEach((t, i) => {
      if (t[0] === '#') {
        const p = document.createElement('span'); p.className = 'pill';
        const im = new Image(); im.src = `img/pill/${t.slice(1)}.webp`; im.alt = ''; im.width = 160; im.height = 70; im.loading = 'lazy'; im.decoding = 'async';
        p.append(im); set.append(p);
      } else {
        const w = document.createElement('span'); w.className = 'mw'; w.dataset.t = t; w.textContent = t; set.append(w);
      }
    });
    const track = document.createElement('div'); track.className = 'mq-track';
    track.append(set.cloneNode(true));
    mq.append(track);
    // repeat the set until one half is wider than the screen, then double it so the loop has no seam
    const one = track.scrollWidth || 1;
    const reps = Math.max(1, Math.ceil((innerWidth * 1.1) / one));
    const half = document.createDocumentFragment();
    for (let r = 0; r < reps; r++) half.append(set.cloneNode(true));
    track.replaceChildren(half.cloneNode(true), half);
    mq.style.setProperty('--dur', Math.max(30, Math.round(+(mq.dataset.dur || 60) * reps * one / 1400)) + 's');
    // loop distance in px (not %), so a hovered word growing and pushing its neighbours never shifts the track
    const setShift = () => mq.style.setProperty('--shift', `-${track.scrollWidth / 2}px`);
    setShift(); document.fonts?.ready.then(setShift); addEventListener('resize', setShift, { passive: true });
    if (!reduced) new IntersectionObserver(([e]) => mq.classList.toggle('off', !e.isIntersecting), { rootMargin: '50px' }).observe(mq);
  });
}

export function setupKinetic() {
  marquees();
  if (reduced) return;
  scrollLean(); ripple(); scrollDepth(); pointerDepth();
}
