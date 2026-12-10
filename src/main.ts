import './styles.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { $, $$, reduced, lowPower, coarse, state, scrollToEl, fontsReady } from './env';
import { setupHero, heroIn } from './hero';
import { runIntro } from './intro';
import { setupSections } from './sections';
import { setupCursor, setupMagnetic, setupLight, setupTilt } from './fx';
import { setupPhotos } from './photos';
import { setupKinetic } from './kinetic';

gsap.registerPlugin(ScrollTrigger);
gsap.config({ force3D: true });
ScrollTrigger.config({ ignoreMobileResize: true });

// smooth ease-out scroll, driven by the GSAP ticker so ScrollTrigger stays in step
if (!reduced && !lowPower && !coarse) { // touch scrolling stays native: it is smoother than any JS smoothing
  const lenis = new Lenis({ lerp: .085, wheelMultiplier: .9, smoothWheel: true });
  state.lenis = lenis;
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}

// in-page links glide
$$<HTMLAnchorElement>('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
  const id = a.getAttribute('href')!; const t = id.length > 1 ? document.querySelector(id) : null;
  if (!t) return; e.preventDefault(); scrollToEl(t, id === '#hero' ? 0 : -10);
  if (id === '#main' || id === '#book') (t as HTMLElement).focus?.({ preventScroll: true });
}));

// header: frosts after 60px, hides on fast scroll down, returns on up; progress line; scroll spy
const head = $('#top'), prog = $('.prog');
let lastY = 0;
ScrollTrigger.create({
  start: 0, end: 'max',
  onUpdate: self => {
    const y = self.scroll(), dy = y - lastY;
    head.classList.toggle('solid', y > 60);
    if (y > 500 && dy > 8) head.classList.add('hide');
    if (dy < -4 || y < 500) head.classList.remove('hide');
    lastY = y; prog.style.setProperty('--p', self.progress.toFixed(4));
  }
});
// phone menu: a full-screen sheet under the header
{
  const btn = $('#menuBtn'), menu = $('#menu');
  const set = (on: boolean) => {
    btn.setAttribute('aria-expanded', String(on)); menu.classList.toggle('on', on); head.classList.toggle('menu-open', on);
    (menu as any).inert = !on; document.documentElement.style.overflow = on ? 'hidden' : '';
    if (on) { head.classList.remove('hide'); state.lenis?.stop(); } else state.lenis?.start();
  };
  btn.addEventListener('click', () => set(btn.getAttribute('aria-expanded') !== 'true'));
  menu.addEventListener('click', e => { if ((e.target as HTMLElement).closest('a')) set(false); }, true); // runs before the glide, so scrolling is unlocked
  addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('on')) { set(false); btn.focus(); } });
  matchMedia('(min-width: 861px)').addEventListener('change', m => { if (m.matches) set(false); });
}

// long lists fold on phones: the first part shows, a button opens the rest
$$('.fold').forEach((el, n) => {
  el.id ||= 'fold' + n;
  const label = el.dataset.fold || 'Show more';
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'fold-btn'; b.textContent = label;
  b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-controls', el.id);
  el.after(b);
  b.addEventListener('click', () => {
    const open = el.classList.toggle('open');
    b.setAttribute('aria-expanded', String(open)); b.textContent = open ? 'Show less' : label;
    if (!open) { const r = el.getBoundingClientRect(); if (r.top < 80) scrollTo({ top: scrollY + r.top - 90 }); }
    ScrollTrigger.refresh();
  });
});

const spy = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) $$('nav.links a').forEach(a => a.toggleAttribute('aria-current', a.getAttribute('href') === '#' + e.target.id));
}), { rootMargin: '-45% 0px -50% 0px' });
['cottages', 'farm', 'do', 'visit', 'faq'].forEach(id => { const s = document.getElementById(id); if (s) spy.observe(s); });

setupHero();
setupSections();
setupCursor();
setupMagnetic();
setupLight();
setupTilt();
setupPhotos();
setupKinetic();
runIntro(() => heroIn());

addEventListener('load', () => ScrollTrigger.refresh());
fontsReady().then(() => ScrollTrigger.refresh());
