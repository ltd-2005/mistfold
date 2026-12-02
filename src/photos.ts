// Photo slots. Each .ph has data-img="NN-name"; drop public/img/NN-name.jpg in and it fades in over the tint.
// Hero photos live in public/img/hero/. Until a file exists the tinted block (or the painted valley) stays.
import { $$ } from './env';

const BASE = 'img/';

function probe(src: string) {
  return new Promise<HTMLImageElement | null>(res => {
    const im = new Image(); im.decoding = 'async';
    im.onload = () => res(im); im.onerror = () => res(null); im.src = src;
  });
}

export async function setupPhotos() {
  const slots = $$('.ph[data-img]');
  // caption shows the file code so the slot, the prompt heading and the filename match
  slots.forEach(ph => { const s = ph.querySelector('span'); if (s && !s.querySelector('b')) s.insertAdjacentHTML('afterbegin', `<b>${ph.dataset.img!.slice(0, 2)}</b>`); });

  // hero layers
  $$('[data-hero]').forEach(async el => {
    const im = await probe(`${BASE}hero/${el.dataset.hero}.${el.dataset.ext || 'jpg'}`);
    if (!im) return;
    im.alt = el.dataset.alt || ''; el.appendChild(im); el.closest('.hero')?.classList.add('has-photos');
  });

  // season photos: same view as the hero, one per season; summer falls back to the hero's midday photo
  $$('[data-season]').forEach(async el => {
    let im = await probe(`${BASE}seasons/${el.dataset.season}.jpg`);
    if (!im && el.dataset.fallback) im = await probe(`${BASE}${el.dataset.fallback}.jpg`);
    if (!im) return;
    im.alt = el.dataset.alt || ''; el.appendChild(im);
    const view = el.closest('.sea-view');
    if (view && view.querySelectorAll('.sp img').length === view.querySelectorAll('.sp').length) view.classList.add('photos');
  });

  // footer photo: a dedicated footer.jpg if there is one, otherwise the hero's night view
  (async () => {
    const bg = document.getElementById('footBg'); if (!bg) return;
    const im = (await probe(BASE + 'footer.jpg')) || (await probe(BASE + 'hero/h4-night.jpg'));
    if (im) { im.alt = ''; bg.appendChild(im); }
  })();

  // try one slot first; if the folder is empty, skip the rest quietly
  const first = slots[0];
  if (!first || !(await probe(`${BASE}${first.dataset.img}.jpg`))) return;
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; io.unobserve(e.target);
    const ph = e.target as HTMLElement;
    probe(`${BASE}${ph.dataset.img}.jpg`).then(im => {
      if (!im) return;
      im.alt = ph.querySelector('span')?.textContent?.replace(/^\d\d/, '').trim() || '';
      ph.appendChild(im); requestAnimationFrame(() => ph.classList.add('loaded'));
    });
  }), { rootMargin: '200% 200%' });
  slots.forEach(s => io.observe(s));
}
