// Photo slots. Each .ph has data-img="NN-name"; drop public/img/NN-name.jpg in and it fades in over the tint.
// Hero photos live in public/img/hero/. Until a file exists the tinted block (or the painted valley) stays.
//
// Speed: scripts/optimize-images.py makes AVIF and WebP copies (640 px and full width) and src/img-manifest.ts.
// Photos in the manifest load as the smallest format the browser takes, at the size the slot needs,
// with a blurred preview shown at once. The hero loads first; then, while the browser is idle, every
// other photo is fetched in page order, so they are ready before anyone scrolls to them.
import { $$ } from './env';
import { IMG } from './img-manifest';

const BASE = 'img/';
type Fmt = 'avif' | 'webp' | 'jpg';

const decodes = (uri: string) => new Promise<boolean>(res => {
  const im = new Image(); im.onload = () => res(im.width > 0); im.onerror = () => res(false); im.src = uri;
});
const fmtReady: Promise<Fmt> = (async () => {
  if (await decodes('data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADrbWV0YQAAAAAAAAAhaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAAAAAAAOcGl0bQAAAAAAAQAAAB5pbG9jAAAAAEQAAAEAAQAAAAEAAAETAAAAKAAAAChpaW5mAAAAAAABAAAAGmluZmUCAAAAAAEAAGF2MDFDb2xvcgAAAABqaXBycAAAAEtpcGNvAAAAFGlzcGUAAAAAAAAAAgAAAAIAAAAQcGl4aQAAAAADCAgIAAAADGF2MUOBAAwAAAAAE2NvbHJuY2x4AAEADQAGgAAAABdpcG1hAAAAAAAAAAEAAQQBAoMEAAAAMG1kYXQSAAoIGAA2iAhoNCAyGhlHh4Yhh5555oAAAJBAyRxhQ/3bY9aJUq1g')) return 'avif';
  if (await decodes('data:image/webp;base64,UklGRjgAAABXRUJQVlA4ICwAAACQAQCdASoCAAIAAsBMJaACdLoAA5gA/u+ax9CjZRKpf/SbP+Js/4mz45gAAA==')) return 'webp';
  return 'jpg';
})();

// Load one photo. Resolves with the decoded <img>, or null if there is no such photo.
async function photo(key: string, sizes: string, ext = 'jpg', priority: 'high' | 'low' | 'auto' = 'auto') {
  const e = IMG[key], fmt = await fmtReady;
  const make = (fast: boolean) => new Promise<HTMLImageElement | null>(res => {
    const im = new Image(); im.decoding = 'async';
    (im as any).fetchPriority = priority;
    if (fast && e) {
      const url = (w: number) => `${BASE}opt/${key.replace(/\//g, '-')}.${e.v}.${w}.${fmt}`;
      im.sizes = sizes; im.srcset = e.s.map(w => `${url(w)} ${w}w`).join(', '); im.src = url(e.w);
    } else im.src = `${BASE}${key}.${ext}`;
    im.onload = () => (im.decode ? im.decode().catch(() => {}) : Promise.resolve()).then(() => res(im));
    im.onerror = () => res(null);
  });
  return (e && fmt !== 'jpg' && await make(true)) || make(false);
}

// the width a slot is drawn at, for picking the right file (photos sit 12% oversized in their frames)
function slotSizes(el: HTMLElement) {
  if (el.closest('.pan')) return '(max-width: 900px) 100vw, 50vw'; // a panel photo is shown at its open width as well, so ask for that size up front
  if (el.closest('.acc')) return '(max-width: 900px) 100vw, 928px'; // farm cards open wide: always fetch the full-size copy
  if (el.closest('.act')) return '(max-width: 700px) 100vw, 50vw'; // also shown large in the open panel
  const w = el.getBoundingClientRect().width;
  return w > 0 ? `${Math.ceil(w * 1.12)}px` : '50vw';
}

const slowNet = () => {
  const c = (navigator as any).connection;
  return !!c && (c.saveData || /(^|-)2g$/.test(c.effectiveType || ''));
};
const idle = (fn: () => void) => ('requestIdleCallback' in window ? (window as any).requestIdleCallback(fn, { timeout: 1500 }) : setTimeout(fn, 200));

export function setupPhotos() {
  const slots = $$('.ph[data-img]');
  slots.forEach(ph => {
    // caption shows the file code so the slot, the prompt heading and the filename match
    const s = ph.querySelector('span'); if (s && !s.querySelector('b')) s.insertAdjacentHTML('afterbegin', `<b>${ph.dataset.img!.slice(0, 2)}</b>`);
    // blurred preview straight away, so a slot never looks empty
    const lq = IMG[ph.dataset.img!]?.lq;
    if (lq) { ph.style.setProperty('--lq', `url("${lq}")`); ph.classList.add('lq'); }
  });

  // hero first: the opening view at high priority, the other times of day right behind it
  const hero = $$('[data-hero]').map((el, n) => photo(`hero/${el.dataset.hero}`, '100vw', el.dataset.ext || 'jpg', n === 0 || el.classList.contains('hero-fg') ? 'high' : 'auto').then(im => {
    if (!im) return;
    im.alt = el.dataset.alt || ''; el.appendChild(im); el.closest('.hero')?.classList.add('has-photos');
  }));

  // everything else, in page order: a slot loads when it comes within two screens, or earlier during idle time
  const jobs = new Map<Element, () => Promise<unknown>>();
  $$('.ph[data-img], [data-season], #footBg').forEach(el => jobs.set(el, () => {
    if (el.matches('.ph')) return photo(el.dataset.img!, slotSizes(el)).then(im => {
      if (!im) return;
      im.alt = el.querySelector('span')?.textContent?.replace(/^\d\d/, '').trim() || '';
      el.appendChild(im); requestAnimationFrame(() => el.classList.add('loaded'));
    });
    if (el.id === 'footBg') return photo('footer', '100vw').then(im => im || photo('hero/h4-night', '100vw')).then(im => {
      if (im) { im.alt = ''; el.appendChild(im); }
    });
    // season photos: same view as the hero, one per season; summer falls back to the hero's midday photo
    const own = `seasons/${el.dataset.season}`, fb = el.dataset.fallback;
    const first = fb && !IMG[own] && IMG[fb] ? Promise.resolve(null) : photo(own, slotSizes(el)); // skip a known-missing file
    return first.then(im => im || (fb ? photo(fb, slotSizes(el)) : null)).then(im => {
      if (!im) return;
      im.alt = el.dataset.alt || ''; el.appendChild(im);
      const view = el.closest('.sea-view');
      if (view && view.querySelectorAll('.sp img').length === view.querySelectorAll('.sp').length) view.classList.add('photos');
    });
  }));
  const run = (el: Element) => { const job = jobs.get(el); if (!job) return Promise.resolve(); jobs.delete(el); io.unobserve(el); return job(); };

  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) run(e.target); }), { rootMargin: '200% 200%' });
  jobs.forEach((_, el) => io.observe(el));

  // warm the rest once the hero is in and the page has settled, three at a time, nearest first
  const slow = slowNet();
  const start = () => idle(() => {
    const worker = async (): Promise<void> => {
      const y = scrollY;
      let next: Element | undefined, best = Infinity;
      jobs.forEach((_, el) => { const d = Math.abs(el.getBoundingClientRect().top + scrollY - y); if (d < best) { best = d; next = el; } });
      if (!next) return;
      await run(next); return worker();
    };
    worker(); worker(); worker();
  });
  // the farm panels animate on first hover, so their photos and the display font's width axis are ready before anyone gets there:
  // they load right behind the hero, ahead of the idle queue
  (document as any).fonts?.load?.('500 40px Anybody');
  Promise.all(hero).then(() => Promise.all($$('#acc .ph[data-img]').map(run))).then(() => { if (!slow) document.readyState === "complete" ? start() : addEventListener("load", start, { once: true }); });
}
