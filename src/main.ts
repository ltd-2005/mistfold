import './styles.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { $, $$, reduced, lowPower, state, scrollToEl, fontsReady } from './env';
import { setupHero, heroIn } from './hero';
import { runIntro } from './intro';
import { setupSections } from './sections';
import { setupCursor, setupMagnetic, setupLight, setupTilt, setupGrain } from './fx';
import { setupPhotos } from './photos';

gsap.registerPlugin(ScrollTrigger);
gsap.config({ force3D: true });
ScrollTrigger.config({ ignoreMobileResize: true });

// smooth ease-out scroll, driven by the GSAP ticker so ScrollTrigger stays in step
if (!reduced && !lowPower) {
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
const spy = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) $$('nav.links a').forEach(a => a.toggleAttribute('aria-current', a.getAttribute('href') === '#' + e.target.id));
}), { rootMargin: '-45% 0px -50% 0px' });
['cottages', 'farm', 'do', 'visit', 'faq'].forEach(id => { const s = document.getElementById(id); if (s) spy.observe(s); });

setupGrain();
setupHero();
setupSections();
setupCursor();
setupMagnetic();
setupLight();
setupTilt();
setupPhotos();
runIntro(() => heroIn());

addEventListener('load', () => ScrollTrigger.refresh());
fontsReady().then(() => ScrollTrigger.refresh());
