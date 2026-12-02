// Welcome: a chalet window draws itself, the shutters swing open on the dawn view,
// then the camera pushes through the pane and the wall flies past the edges of the screen.
import gsap from 'gsap';
import { $, $$, reduced, fontsReady, state } from './env';

export function runIntro(onReveal: () => void) {
  const intro = $('#intro');
  let seen = false;
  try { seen = sessionStorage.getItem('mf-intro') === '1'; } catch { /* storage blocked */ }
  if (reduced || seen || !intro) { intro?.classList.add('gone'); onReveal(); return; }
  try { sessionStorage.setItem('mf-intro', '1'); } catch { /* ignore */ }
  state.lenis?.stop();
  document.documentElement.style.overflow = 'hidden';
  document.documentElement.classList.add('intro-on');

  const paths = $$<SVGPathElement>('.intro-frame .d', intro);
  const shL = $('.intro-sh.l', intro), shR = $('.intro-sh.r', intro);
  const bar = $('#introBar');
  let revealed = false;
  const reveal = () => { if (!revealed) { revealed = true; document.documentElement.classList.remove('intro-on'); onReveal(); } };

  const tl = gsap.timeline({ paused: true, defaults: { ease: 'power3.inOut' } });
  tl.to('.intro-name', { opacity: 1, duration: .6, ease: 'power1.out' }, 0)
    .to(paths, { strokeDashoffset: 0, duration: 1.15, stagger: .18 }, .1)
    .to([shL, shR], { opacity: 1, duration: .45, ease: 'power1.out' }, .75)
    .from($$('.heart', intro), { scale: 0, transformOrigin: '50% 50%', duration: .5, ease: 'back.out(2)', stagger: .06 }, 1.05)
    .to(shL, { rotateY: -112, duration: 1.15 }, 1.65)
    .to(shR, { rotateY: 112, duration: 1.15 }, 1.72)
    .to('.intro-name, .intro-bar', { opacity: 0, duration: .4 }, 1.9)
    .to(intro, { scale: 11, duration: 1.35, ease: 'power3.in' }, 2.55)
    .add(reveal, 3.35)
    .to(intro, { opacity: 0, duration: .3, ease: 'none' }, 3.6)
    .add(() => finish());

  // the progress line fills as fonts arrive, then the timeline plays
  gsap.to(bar, { scaleX: .7, duration: .8, ease: 'power2.out' });
  fontsReady().then(() => gsap.to(bar, { scaleX: 1, duration: .35, ease: 'power2.out', onComplete: () => { tl.play(); } }));

  const skip = () => { if (tl.progress() < .95) { tl.progress(1); } };
  intro.addEventListener('click', skip, { once: true });
  window.addEventListener('keydown', skip, { once: true });
  setTimeout(() => { if (!revealed) skip(); }, 7000); // failsafe

  function finish() {
    reveal();
    intro.classList.add('gone');
    document.documentElement.style.overflow = '';
    state.lenis?.start();
  }
}
