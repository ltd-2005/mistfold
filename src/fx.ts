// Pointer-reactive layer: cursor, magnetic buttons, light patches, tilt, grain.
import gsap from 'gsap';
import { $, $$, fine, reduced, rnd } from './env';

export function setupCursor() {
  if (!fine || reduced) return;
  document.documentElement.classList.add('has-cur');
  const c = $('#cur'), lab = $('#curL');
  const xTo = gsap.quickTo(c, 'x', { duration: .35, ease: 'power3' });
  const yTo = gsap.quickTo(c, 'y', { duration: .35, ease: 'power3' });
  addEventListener('pointermove', e => { xTo(e.clientX); yTo(e.clientY); }, { passive: true });
  document.addEventListener('pointerover', e => {
    const t = e.target as HTMLElement;
    const field = t.closest('input:not([type=range]):not([type=checkbox]),textarea,select');
    const labelled = t.closest<HTMLElement>('[data-cursor]');
    const hero = t.closest('#hero') && !t.closest('a,button,.dial');
    const link = t.closest('a,button,summary,label,input[type=checkbox],input[type=range]');
    c.classList.toggle('hidden', !!field);
    const text = labelled ? labelled.dataset.cursor! : hero ? 'Move the sun' : '';
    c.classList.toggle('big', !!text);
    c.classList.toggle('link', !text && !!link);
    lab.textContent = text;
  });
  document.addEventListener('pointerleave', () => c.classList.add('hidden'));
  document.addEventListener('pointerenter', () => c.classList.remove('hidden'));
}

export function setupMagnetic() {
  $$('.btn').forEach(b => {
    b.addEventListener('pointerenter', e => { const r = b.getBoundingClientRect(); b.style.setProperty('--x', e.clientX - r.left + 'px'); b.style.setProperty('--y', e.clientY - r.top + 'px'); });
    b.addEventListener('pointerleave', e => { const r = b.getBoundingClientRect(); b.style.setProperty('--x', e.clientX - r.left + 'px'); b.style.setProperty('--y', e.clientY - r.top + 'px'); });
  });
  if (!fine || reduced) return;
  $$('[data-mag]').forEach(b => {
    const xTo = gsap.quickTo(b, 'x', { duration: .6, ease: 'elastic.out(1,0.4)' });
    const yTo = gsap.quickTo(b, 'y', { duration: .6, ease: 'elastic.out(1,0.4)' });
    b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); xTo((e.clientX - r.left - r.width / 2) * .28); yTo((e.clientY - r.top - r.height / 2) * .38); });
    b.addEventListener('pointerleave', () => { xTo(0); yTo(0); });
  });
}

// soft light that follows the pointer over photos, panels and cards
export function setupLight() {
  if (!fine) return;
  $$('[data-light], .act-open, .pick li').forEach(el => {
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--lx', e.clientX - r.left + 'px');
      el.style.setProperty('--ly', e.clientY - r.top + 'px');
    });
  });
}

// cards lean toward the pointer, photos inside drift the other way
export function setupTilt() {
  if (!fine || reduced) return;
  $$('[data-tilt], .cot-media, .act-open, .kit-hero, .trav-ph').forEach(el => {
    const inner = el.querySelector('.ph>i') as HTMLElement | null;
    const rx = gsap.quickTo(el, 'rotationX', { duration: .8, ease: 'power3' });
    const ry = gsap.quickTo(el, 'rotationY', { duration: .8, ease: 'power3' });
    const ix = inner ? gsap.quickTo(inner, 'xPercent', { duration: 1, ease: 'power3' }) : null;
    const iy = inner ? gsap.quickTo(inner, 'yPercent', { duration: 1, ease: 'power3' }) : null;
    gsap.set(el, { transformPerspective: 900 });
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      rx(-y * 6); ry(x * 8); ix?.(-x * 3); iy?.(-y * 3);
    });
    el.addEventListener('pointerleave', () => { rx(0); ry(0); ix?.(0); iy?.(0); });
  });
}

export function setupGrain() {
  const c = document.createElement('canvas'); c.width = c.height = 160;
  const t = c.getContext('2d')!, im = t.createImageData(160, 160);
  for (let i = 0; i < im.data.length; i += 4) { const v = rnd() * 255; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 255; }
  t.putImageData(im, 0, 0);
  $('.grain').style.backgroundImage = `url(${c.toDataURL()})`;
}

// small burst of alpenrose petals when a booking button is pressed
export function petals(x: number, y: number, n = 10) {
  if (reduced) return;
  for (let i = 0; i < n; i++) {
    const p = document.createElement('i');
    p.style.cssText = `position:fixed;left:${x}px;top:${y}px;width:9px;height:6px;border-radius:60% 40% 60% 40%;background:${i % 3 ? 'var(--accent)' : '#F2C6D2'};pointer-events:none;z-index:170`;
    document.body.appendChild(p);
    const a = rnd() * Math.PI * 2, d = 40 + rnd() * 70;
    gsap.to(p, { x: Math.cos(a) * d, y: Math.sin(a) * d - 30, rotate: rnd() * 360, duration: .7, ease: 'power3.out' });
    gsap.to(p, { y: `+=${60 + rnd() * 40}`, opacity: 0, duration: .9, delay: .55, ease: 'power1.in', onComplete: () => p.remove() });
  }
}
