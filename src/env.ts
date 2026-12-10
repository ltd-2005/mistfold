import type Lenis from 'lenis';

export const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const coarse = matchMedia('(pointer: coarse)').matches;
// phones and tablets: lighter motion, no pinned scroll scenes, no scrubbed parallax
export const compact = coarse || matchMedia('(max-width: 760px)').matches;
export const fine = matchMedia('(hover:hover) and (pointer:fine) and (min-width:1024px)').matches;
const nav: any = navigator;
export const lowPower = (nav.hardwareConcurrency || 8) <= 4 || (nav.deviceMemory || 8) <= 4 || !!(nav.connection && nav.connection.saveData);

export const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector(s) as T;
export const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll(s)] as T[];

export const state: { lenis: Lenis | null } = { lenis: null };

let seed = 11;
export const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

export const euro = (n: number) => '€' + Math.round(n).toLocaleString('en-US');

export function scrollToEl(el: Element | number, offset = -20) {
  if (state.lenis) state.lenis.scrollTo(el as any, { offset, duration: 1.8, easing: (x: number) => 1 - Math.pow(1 - x, 4) });
  else if (typeof el === 'number') window.scrollTo({ top: el, behavior: reduced ? 'auto' : 'smooth' });
  else (el as HTMLElement).scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
}

export const fontsReady = () =>
  Promise.race([(document as any).fonts ? (document as any).fonts.ready : Promise.resolve(), new Promise(r => setTimeout(r, 2500))]);

// hex helpers for palette blending
const hx = (h: string) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
export function mix(a: string | number, b: string | number, t: number): string {
  if (typeof a === 'number' && typeof b === 'number') return (a + (b - a) * t).toFixed(3);
  const A = hx(a as string), B = hx(b as string);
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join('');
}

// Scroll lock that keeps the scrollbar on screen: the page never switches to overflow:hidden, so nothing
// shifts when an overlay opens or closes. Scrolling is blocked in JS instead, except inside [data-scroll-ok].
let lockY: number | null = null;
const blockEvt = (e: Event) => { if (!(e.target as Element | null)?.closest?.('[data-scroll-ok]')) e.preventDefault(); };
const blockKey = (e: KeyboardEvent) => { if ([' ', 'PageUp', 'PageDown', 'Home', 'End', 'ArrowUp', 'ArrowDown'].includes(e.key) && !(e.target as Element).closest?.('input,textarea,select,[data-scroll-ok]')) e.preventDefault(); };
const holdY = () => { if (lockY !== null && scrollY !== lockY) scrollTo(0, lockY); }; // scrollbar thumb drags snap back
export function lockScroll(on: boolean) {
  if (on === (lockY !== null)) return;
  const o = { passive: false } as AddEventListenerOptions;
  if (on) {
    lockY = scrollY; state.lenis?.stop();
    addEventListener('wheel', blockEvt, o); addEventListener('touchmove', blockEvt, o); addEventListener('keydown', blockKey); addEventListener('scroll', holdY);
  } else {
    removeEventListener('wheel', blockEvt, o as any); removeEventListener('touchmove', blockEvt, o as any); removeEventListener('keydown', blockKey); removeEventListener('scroll', holdY);
    lockY = null; state.lenis?.start();
  }
}
