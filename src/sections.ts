import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { $, $$, reduced, fine, compact, state, euro, scrollToEl, fontsReady, lockScroll } from './env';
import { SEASON_PAL, MAP_PINS, MIST, TRAVEL } from './data';
import { buildScene, applyPal } from './scene';
import { petals } from './fx';

// Entrance reveals play once, when their trigger reaches `at` of the viewport height.
// They are checked against the live layout on scroll rather than ScrollTrigger's cached positions, so a layout shift,
// a refresh or a jump past them can't leave one frozen half way.
const pending: { el: Element; at: number; fn: () => void }[] = [];
let checkQueued = 0;
function checkPending() {
  checkQueued = 0;
  const vh = innerHeight;
  if (!pending.length) return;
  const rects = pending.map(q => q.el.getBoundingClientRect()); // read all first, then run the writes
  const due: (() => void)[] = [];
  for (let i = pending.length - 1; i >= 0; i--) {
    const q = pending[i], r = rects[i];
    // in view at the trigger line, or already scrolled past (a jump link or a fast fling)
    if (r.top < vh * q.at && (r.bottom > 0 || r.top < 0)) { pending.splice(i, 1); due.push(q.fn); }
  }
  due.forEach(f => f());
}
const queueCheck = () => { if (!checkQueued) checkQueued = requestAnimationFrame(checkPending); };
addEventListener('scroll', queueCheck, { passive: true });
addEventListener('resize', queueCheck);
addEventListener('load', queueCheck);
function whenSeen(trigger: Element | string | null, at: number, fn: () => void) {
  const el = typeof trigger === 'string' ? document.querySelector(trigger) : trigger;
  if (!el) { fn(); return; }
  pending.push({ el, at, fn }); queueCheck();
}
function enter(targets: gsap.TweenTarget, vars: gsap.TweenVars, trigger: Element | string | null, at = .88) {
  const els = gsap.utils.toArray<Element>(targets); if (!els.length) return;
  gsap.set(els, { transition: 'none' });
  const tw = gsap.from(els, { ...vars, paused: true, immediateRender: true, onComplete: () => { gsap.set(els, { clearProps: 'transform,opacity,filter,transition' }); } });
  whenSeen(trigger, at, () => tw.play());
}

const motion = !reduced;

/* ---------- reveals ---------- */
// Rectangle text reveal: a block wipes across each line, the words appear under it, the block leaves to the right.
function rectReveal(node: HTMLElement, start = 'top 85%') {
  const orig = node.innerHTML;
  const words: string[] = [];
  const walk = (n: Node, bold: boolean) => n.childNodes.forEach(c => {
    if (c.nodeType === 3) (c.textContent || '').split(/(\s+)/).forEach(w => { if (!w) return; words.push(/^\s+$/.test(w) ? ' ' : bold ? `<b>${w}</b>` : w); });
    else if ((c as Element).tagName === 'B') walk(c, true);
    else words.push((c as Element).outerHTML);
  });
  walk(node, false);
  node.innerHTML = words.map(w => (w === ' ' ? ' ' : `<span class="wd">${w}</span>`)).join('');
  const lines: string[][] = []; let top: number | null = null;
  $$('.wd', node).forEach(w => { const t = w.offsetTop; if (top === null || Math.abs(t - top) > 4) { lines.push([]); top = t; } lines[lines.length - 1].push(w.innerHTML); });
  node.innerHTML = lines.map(l => `<span class="rl"><span class="rt"><span class="tx">${l.join(' ')}</span><i class="rb"></i></span></span>`).join('');
  const tl = gsap.timeline({ paused: true, onComplete: () => { node.innerHTML = orig; } });
  whenSeen(node, parseFloat(start.split(' ')[1]) / 100, () => tl.play());
  $$('.rt', node).forEach((r, i) => {
    const b = r.querySelector('.rb')!, tx = r.querySelector('.tx')!;
    gsap.set(tx, { opacity: 0 });
    tl.to(b, { scaleX: 1, duration: .55, ease: 'power4.inOut' }, i * .1)
      .set(tx, { opacity: 1 }, i * .1 + .55).set(b, { transformOrigin: 'right' }, i * .1 + .55)
      .to(b, { scaleX: 0, duration: .55, ease: 'power4.inOut' }, i * .1 + .55);
  });
}

// pictures: each kind opens differently so no two neighbours reveal the same way
const CLIPS: Record<string, string> = {
  clipUp: 'inset(100% 0% 0% 0%)', clipL: 'inset(0% 100% 0% 0%)', clipR: 'inset(0% 0% 0% 100%)', circle: 'circle(0% at 50% 60%)'
};
function pictureReveals() {
  $$('[data-r]').forEach(p => {
    let kind = p.dataset.r!;
    const inner = p.querySelector('i');
    if (kind === 'halftone') {
      // dots grow until they merge into the picture (lo-fi print); phones get a plain wipe
      if (compact) kind = 'clipUp';
      else {
        const o = { v: -1 };
        p.classList.add('ht'); p.style.setProperty('--ht', '-1');
        const th = gsap.to(o, { v: 8, duration: 1.7, ease: 'power2.inOut', paused: true,
          onUpdate: () => p.style.setProperty('--ht', o.v.toFixed(2)),
          onComplete: () => { p.classList.remove('ht'); p.style.removeProperty('--ht'); } });
        whenSeen(p, .9, () => th.play());
        return;
      }
    }
    if (kind === 'up') { enter(p, { y: 60, opacity: 0, duration: 1.2, ease: 'expo.out' }, p, .9); return; }
    if (kind === 'curtain') {
      const cur = document.createElement('b');
      cur.style.cssText = 'position:absolute;inset:0;background:var(--accent);z-index:4;transform:scaleY(0);transform-origin:bottom';
      p.appendChild(cur);
      const tc = gsap.timeline({ paused: true });
      whenSeen(p, .9, () => tc.play());
      tc.set(p, { clipPath: 'inset(0 0 0 0)' })
        .from(inner, { opacity: 0, duration: .01 })
        .to(cur, { scaleY: 1, duration: .6, ease: 'power4.inOut' }, 0)
        .set(cur, { transformOrigin: 'top' }).set(inner, { opacity: 1 })
        .to(cur, { scaleY: 0, duration: .8, ease: 'power4.inOut' })
        .from(inner, { scale: 1.3, duration: 1.6, ease: 'expo.out' }, '<');
      return;
    }
    const from = CLIPS[kind] || CLIPS.clipUp;
    const to = kind === 'circle' ? 'circle(75% at 50% 50%)' : 'inset(0% 0% 0% 0%)';
    gsap.set(p, { clipPath: from });
    const tp = gsap.timeline({ paused: true })
      .fromTo(p, { clipPath: from }, { clipPath: to, duration: 1.3, ease: 'power4.inOut', immediateRender: true })
      .from(inner, { scale: 1.3, duration: 1.7, ease: 'expo.out', immediateRender: true }, 0);
    whenSeen(p, .9, () => tp.play());
  });
  $$('[data-stagger]').forEach(g => enter(g.children, { y: 40, opacity: 0, duration: 1, ease: 'expo.out', stagger: .09 }, g, .88));
  // count-ups keep their final text in the HTML
  $$('[data-count]').forEach(b => {
    const end = +b.dataset.count!, txt = b.textContent!, suffix = txt.replace(/[\d,]+/, '');
    const o = { v: 0 };
    whenSeen(b, .92, () => gsap.to(o, { v: end, duration: 1.6, ease: 'power3.out', onUpdate: () => { b.textContent = Math.round(o.v).toLocaleString('en-US') + suffix; }, onComplete: () => { b.textContent = txt; } }));
  });
  // parallax on large pictures
  if (!compact) $$('.about-ph .ph>i, .trav-ph .ph>i, .book-side .ph>i, .faq-ph .ph>i').forEach(i => gsap.fromTo(i, { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: i.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } }));
}

/* ---------- roller ---------- */
function roller() {
  const ul = $('#rollList'), items = $$('li', ul), N = items.length, rp = { i: 0 };
  const paint = () => {
    const lh = items[0].offsetHeight;
    ul.style.transform = `translate3d(0,${-rp.i * lh}px,0)`;
    items.forEach((li, k) => { const d = Math.abs(k - rp.i); li.style.opacity = Math.max(.06, 1 - d * .38).toFixed(3); li.classList.toggle('on', d < .5); });
  };
  paint(); addEventListener('resize', paint);
  if (!motion) return;
  if (compact) { // no pinned scroll scene on phones: the words advance by themselves while the section is on screen
    let k = 0, timer = 0;
    const step = () => { if (k >= N - 1) { k = 0; rp.i = 0; paint(); } k++; gsap.to(rp, { i: k, duration: .75, ease: 'power3.inOut', onUpdate: paint }); };
    new IntersectionObserver(es => {
      if (es[0].isIntersecting) { if (!timer) timer = window.setInterval(step, 1700); }
      else { clearInterval(timer); timer = 0; }
    }).observe($('#roller'));
    return;
  }
  gsap.to(rp, { i: N - 1, ease: 'none', onUpdate: paint, scrollTrigger: { trigger: '#roller', start: 'top top', end: '+=240%', pin: true, scrub: .6, snap: { snapTo: 1 / (N - 1), duration: { min: .15, max: .4 }, ease: 'power2.out' } } });
}

/* ---------- cabins: pinned horizontal gallery ---------- */
function cabins() {
  const track = $('#track'), cards = $$('.cot', track), wrap = $('#trackWrap');
  const go = (dir: number) => { const w = cards[0].getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || '24'); track.scrollBy({ left: dir * w, behavior: reduced ? 'auto' : 'smooth' }); };
  $('#prev').onclick = () => go(-1); $('#next').onclick = () => go(1);
  track.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); go(1); } if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); } });
  track.addEventListener('scroll', () => { const m = track.scrollWidth - track.clientWidth; $('#tbar').style.setProperty('--p', m > 0 ? (.2 + .8 * track.scrollLeft / m).toFixed(3) : '1'); }, { passive: true });
  // drag with a mouse: the row follows the hand, then glides to the nearest cabin. Touch and trackpads scroll it natively.
  const snapTo = (x: number) => {
    const base = cards[0].offsetLeft, pts = cards.map(c => c.offsetLeft - base), max = track.scrollWidth - track.clientWidth;
    const best = pts.reduce((a, b) => Math.abs(b - x) < Math.abs(a - x) ? b : a, pts[0]);
    return Math.max(0, Math.min(max, best));
  };
  let down = false, moved = false, sx = 0, sl = 0, vx = 0, lx = 0, lt = 0, release = 0;
  track.addEventListener('pointerdown', e => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    down = true; moved = false; sx = lx = e.clientX; sl = track.scrollLeft; lt = performance.now(); vx = 0;
    clearTimeout(release); track.classList.add('dragging');
  });
  addEventListener('pointermove', e => {
    if (!down) return;
    const dx = e.clientX - sx; if (!moved && Math.abs(dx) > 5) { moved = true; track.setPointerCapture?.(e.pointerId); }
    if (!moved) return;
    track.scrollLeft = sl - dx;
    const now = performance.now(); vx = vx * .6 + .4 * (e.clientX - lx) / Math.max(1, now - lt); lx = e.clientX; lt = now;
  }, { passive: true });
  const up = () => {
    if (!down) return; down = false;
    const step = cards[0].offsetWidth, fling = Math.max(-step, Math.min(step, -vx * 220));
    const to = snapTo(track.scrollLeft + fling);
    track.scrollTo({ left: to, behavior: reduced ? 'auto' : 'smooth' });
    release = window.setTimeout(() => track.classList.remove('dragging'), 650);
  };
  addEventListener('pointerup', up); addEventListener('pointercancel', up);
  track.addEventListener('click', e => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
  track.addEventListener('dragstart', e => e.preventDefault());

  if (!motion) return;
  // cabins further from the middle sit back a little; photos drift inside their frames
  let raf = 0;
  const depth = () => {
    raf = 0;
    if (innerWidth < 900) return;
    const mid = track.scrollLeft + track.clientWidth / 2, base = cards[0].offsetLeft, cw = track.clientWidth;
    const pad = parseFloat(getComputedStyle(track).paddingLeft || '0');
    const ds = cards.map(c => Math.max(-1, Math.min(1, (c.offsetLeft - base + c.offsetWidth / 2 + pad - mid) / cw)));
    cards.forEach((c, n) => {
      const d = ds[n];
      c.style.setProperty('--d', Math.abs(d).toFixed(3));
      const i = c.querySelector<HTMLElement>('.ph>img, .ph>i'); if (i) i.style.setProperty('--dx', (d * 6).toFixed(2) + '%');
    });
  };
  track.addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(depth); }, { passive: true });
  addEventListener('resize', () => { if (!raf) raf = requestAnimationFrame(depth); });
  depth();
  void wrap;
}

/* ---------- farm: the band opens like a card, panels widen ---------- */
function farm() {
  const pans = $$('#acc .pan');
  const open = (p: HTMLElement) => pans.forEach(q => { const on = q === p; q.classList.toggle('on', on); q.setAttribute('aria-expanded', String(on)); });
  pans.forEach(p => {
    p.addEventListener('click', () => open(p));
    if (fine) p.addEventListener('mouseenter', () => open(p));
    p.addEventListener('focus', () => { if (!matchMedia('(max-width:900px)').matches) open(p); });
  });
  // while the panels are within two screens, keep them on their own GPU layers, so the very first hover is as smooth as the rest
  const acc = $('#acc');
  new IntersectionObserver(es => acc.classList.toggle('warm', es[es.length - 1].isIntersecting), { rootMargin: '200% 0px' }).observe(acc);

  // Warm-up: play the expand/collapse through every panel while the section is off screen, so layout, font widths and photo
  // decoding are already hot at the first hover. Runs on idle after load, and again just before the section scrolls into view.
  // It stops at once if the visitor reaches the section or touches a panel.
  let inView = false, touched = false, pointed = false, running = false, passes = 0;
  const stop = () => { touched = pointed = true; };
  pans.forEach(p => { p.addEventListener('pointerenter', stop); p.addEventListener('pointerdown', stop); p.addEventListener('focus', stop); });
  new IntersectionObserver(es => { inView = es[es.length - 1].isIntersecting; if (inView) touched = true; }).observe(acc);
  const wait = (ms: number) => new Promise<void>(r => setTimeout(r, ms));
  const frame = () => new Promise<void>(r => requestAnimationFrame(() => r()));
  const warmUp = async () => {
    if (running || touched || inView || passes >= 2) return;
    running = true; passes++;
    const home = pans.find(p => p.classList.contains('on')) || pans[0];
    const order = pans.filter(p => p !== home).concat(home);
    for (const p of order) {
      if (touched || inView) { running = false; if (!pointed) open(home); return; }
      open(p); await frame(); await wait(passes === 1 ? 420 : 260);
    }
    running = false;
  };
  const afterPhotos = () => Promise.all(pans.map(p => { const im = p.querySelector<HTMLImageElement>('.ph img'); return im ? im.decode().catch(() => {}) : Promise.race([wait(4000)]); }));
  const ready = () => ((document as any).fonts?.ready ?? Promise.resolve()).then(() => Promise.race([afterPhotos(), wait(9000)]));
  const begin = () => ready().then(() => (window as any).requestIdleCallback ? (window as any).requestIdleCallback(warmUp, { timeout: 3000 }) : setTimeout(warmUp, 300));
  document.readyState === 'complete' ? begin() : addEventListener('load', begin, { once: true });
  new IntersectionObserver(es => { if (es[es.length - 1].isIntersecting) { const go = () => { if (!running) warmUp(); else setTimeout(go, 120); }; go(); } }, { rootMargin: '120% 0px 0px 0px' }).observe(acc);
  if (!motion) return;
  if (!compact) gsap.fromTo('#farm', { clipPath: 'inset(0% 5% 0% 5% round 28px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none', scrollTrigger: { trigger: '#farm', start: 'top 95%', end: 'top 10%', scrub: .6 } });
  enter('#acc .pan', { y: 120, opacity: 0, stagger: .08, duration: 1.2, ease: 'expo.out' }, '#acc', .85);
}

/* ---------- kitchen menu card ---------- */
function kitchen() {
  const menu = $('#menu'), btn = $<HTMLButtonElement>('#flip'), front = $('.menu-f'), back = $('.menu-b');
  btn.addEventListener('click', () => {
    const on = !menu.classList.contains('flipped');
    menu.classList.toggle('flipped', on);
    btn.setAttribute('aria-pressed', String(on));
    btn.firstElementChild!.textContent = on ? "See this morning's menu" : 'See where it came from';
    front.setAttribute('aria-hidden', String(on)); back.setAttribute('aria-hidden', String(!on));
  });
  if (!motion) return;
  enter('#menuIn', { rotateY: -32, rotateX: 8, y: 60, opacity: 0, duration: 1.4, ease: 'expo.out' }, '#menu', .85);
  enter('.kit-row .ph', { filter: 'blur(10px)', scale: 1.08, duration: 1.2, ease: 'expo.out', stagger: .12 }, '.kit-row', .88);
}

/* ---------- day timeline ---------- */
function day() {
  if (!motion) return;
  const tEl = $('#clockT'), lEl = $('#clockL'), sec = $('#day');
  const labels: Record<string, string> = {
    '06:30': 'The lake is still under mist. Coffee on the balcony.', '06:45': 'Boots on, dogs at the gate.', '07:00': 'Cowbells, then the milk can.',
    '08:00': 'Bread from the village, butter from Tuesday.', '10:00': 'The mist has burnt off the meadow.', '13:00': 'Lunch on the long table, then nothing in particular.',
    '17:00': 'Second feed. The light goes gold.', '19:00': 'Fire lit. Stars after eight.', '22:00': 'Quiet hours. Stove on, lamps low.'
  };
  // every time sits in one column that slides; a new step just retargets the slide, so fast scrolling can't stack swaps
  const times = $$('#steps .step').map(s => s.dataset.t!);
  tEl.classList.add('reel');
  tEl.innerHTML = times.map(t => `<span>${t}</span>`).join('');
  let cur = times[0];
  const swap = (t: string, _dir: number) => {
    if (t === cur) return; cur = t;
    gsap.to(tEl, { yPercent: -100 * times.indexOf(t) / times.length, duration: .7, ease: 'expo.out', overwrite: true });
    gsap.to(lEl, { opacity: 0, duration: .14, ease: 'power1.in', overwrite: true, onComplete: () => { lEl.textContent = labels[cur] || ''; gsap.to(lEl, { opacity: 1, duration: .35, ease: 'power2.out' }); } });
  };
  $$('#steps .step').forEach(s => {
    const night = s.hasAttribute('data-night');
    ScrollTrigger.create({ trigger: s, start: 'top 55%', end: 'bottom 55%', onEnter: () => { swap(s.dataset.t!, 1); sec.classList.toggle('night', night); }, onEnterBack: () => { swap(s.dataset.t!, -1); sec.classList.toggle('night', night); } });
    enter(s, { y: 46, opacity: 0, duration: 1, ease: 'expo.out' }, s, .90);
  });
  ScrollTrigger.create({ trigger: sec, start: 'bottom 45%', onEnter: () => sec.classList.remove('night'), onLeaveBack: () => { const last = $$('#steps .step').pop(); if (last) sec.classList.add('night'); } });
}

/* ---------- seasons: the painted valley recolours ---------- */
function seasons() {
  const svg = $<SVGSVGElement>('#seaScene');
  svg.setAttribute('viewBox', '0 0 1600 900');
  buildScene(svg, { id: 's', larch: true });
  const tabs = $$<HTMLButtonElement>('.sea-tabs [role=tab]'), cards = $$('.sea-card'), pill = $('.tab-pill');
  let cur = -1, st: ScrollTrigger | null = null;
  const set = (i: number) => {
    if (i === cur) return; cur = i;
    applyPal(svg, SEASON_PAL[i]);
    tabs.forEach((t, k) => { t.setAttribute('aria-selected', String(k === i)); t.tabIndex = k === i ? 0 : -1; });
    cards.forEach((c, k) => c.classList.toggle('on', k === i));
    $$('.sea-view .sp').forEach((p, k) => p.classList.toggle('on', k === i));
    const t = tabs[i]; pill.style.width = t.offsetWidth + 'px'; pill.style.transform = `translateX(${t.offsetLeft}px)`;
  };
  set(0);
  addEventListener('resize', () => { const c = cur; cur = -1; set(c); });
  document.fonts?.ready.then(() => { const c = cur; cur = -1; set(c); });
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => {
      if (st && st.isActive !== undefined && st.end > st.start) scrollToEl(st.start + (i + .5) / 4 * (st.end - st.start), 0);
      else set(i);
      set(i);
    });
    t.addEventListener('keydown', e => { const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) { e.preventDefault(); const n = (i + d + 4) % 4; tabs[n].focus(); tabs[n].click(); } });
  });
  if (!motion) return;
  const mm = gsap.matchMedia();
  mm.add('(min-width: 761px)', () => {
    st = ScrollTrigger.create({ trigger: '#seaPin', start: 'top top', end: '+=260%', pin: true, scrub: true, onUpdate: s => set(Math.min(3, Math.floor(s.progress * 4))) });
    return () => { st?.kill(); st = null; };
  });
  if (!compact) gsap.fromTo('#seaStage', { clipPath: 'inset(8% 8% 8% 8% round 40px)' }, { clipPath: 'inset(0% 0% 0% 0% round 8px)', ease: 'none', scrollTrigger: { trigger: '#seasons', start: 'top 90%', end: 'top 10%', scrub: .6 } });
}

/* ---------- activities: cards open into a full panel ---------- */
function activities() {
  const panel = $('#actPanel'), media = $('#apMedia'), title = $('#apTitle'), more = $('#apMore'), close = $('#apClose'), add = $('#apAdd');
  let opener: HTMLElement | null = null, current = '';
  const focusables = () => $$<HTMLElement>('button, a, input, [tabindex]:not([tabindex="-1"])', panel).filter(e => !e.hasAttribute('disabled'));
  // the card's photo lifts out and travels to the panel's photo slot (a shared-element move), while the panel fades in behind it
  let cardPh: HTMLElement | null = null, busy = false, closing = false, tlOpen: gsap.core.Timeline | null = null;
  const box = (r: DOMRect, radius: number) => ({ left: r.left, top: r.top, width: r.width, height: r.height, borderRadius: radius });
  const flyer = (src: HTMLElement, r: DOMRect) => {
    const f = document.createElement('div');
    f.className = 'ap-fly'; f.setAttribute('aria-hidden', 'true');
    const c = src.cloneNode(true) as HTMLElement; c.removeAttribute('data-r'); c.style.clipPath = '';
    f.appendChild(c); document.body.appendChild(f);
    gsap.set(f, box(r, 8));
    return f;
  };
  const open = (card: HTMLElement) => {
    if (busy) return;
    opener = card.querySelector('.act-open');
    cardPh = card.querySelector('.ph') as HTMLElement;
    media.innerHTML = ''; media.appendChild(cardPh.cloneNode(true));
    current = card.querySelector('h3')!.textContent || '';
    title.textContent = current;
    more.innerHTML = card.querySelector('.act-more')!.innerHTML;
    panel.hidden = false; lockScroll(true);
    close.focus({ preventScroll: true });
    if (!motion) return;
    busy = true;
    const from = cardPh.getBoundingClientRect(), to = media.getBoundingClientRect();
    const f = flyer(cardPh, from);
    gsap.set(media, { visibility: 'hidden' });
    gsap.set(cardPh, { visibility: 'hidden' });
    tlOpen = gsap.timeline({ onComplete: () => { gsap.set(media, { visibility: 'visible' }); f.remove(); busy = false; } });
    tlOpen.fromTo(panel, { backgroundColor: 'rgba(0,0,0,0)' }, { backgroundColor: getComputedStyle(document.body).backgroundColor, duration: .5, ease: 'power2.out' }, 0)
      .to(f, { ...box(to, 0), duration: .9, ease: 'expo.inOut' }, 0)
      .fromTo(f.querySelector('.ph>img, .ph>i'), { scale: 1 }, { scale: 1.06, duration: .9, ease: 'expo.inOut' }, 0)
      .fromTo(panel.querySelectorAll('.ap-body > *'), { y: 36, opacity: 0 }, { y: 0, opacity: 1, duration: .8, ease: 'expo.out', stagger: .06, clearProps: 'transform,opacity' }, .4)
      .set(f.querySelector('.ph>img, .ph>i'), { scale: 1 });
  };
  const shut = () => {
    if (closing || panel.hidden) return;
    if (tlOpen?.isActive()) tlOpen.progress(1); // closing mid-open: land the photo first, then fly it back
    const done = () => {
      panel.hidden = true; gsap.set(panel, { clearProps: 'backgroundColor' });
      if (cardPh) gsap.set(cardPh, { clearProps: 'visibility' });
      lockScroll(false); opener?.focus({ preventScroll: true }); busy = false; closing = false;
    };
    if (!motion || !cardPh) { done(); return; }
    busy = true; closing = true;
    const from = media.getBoundingClientRect(), to = cardPh.getBoundingClientRect();
    const f = flyer(media.querySelector('.ph') as HTMLElement, from);
    gsap.set(f, { borderRadius: 0 });
    gsap.set(media, { visibility: 'hidden' });
    gsap.timeline({ onComplete: () => { f.remove(); gsap.set(media, { visibility: 'visible' }); done(); } })
      .to(panel.querySelectorAll('.ap-body > *'), { y: 24, opacity: 0, duration: .3, ease: 'power2.in', stagger: .03 }, 0)
      .to(f, { ...box(to, 8), duration: .8, ease: 'expo.inOut' }, .1)
      .to(panel, { backgroundColor: 'rgba(0,0,0,0)', duration: .45, ease: 'power2.inOut' }, .3)
      .set(panel.querySelectorAll('.ap-body > *'), { clearProps: 'transform,opacity' });
  };
  $$('.act').forEach(card => card.querySelector('.act-open')!.addEventListener('click', () => open(card)));
  close.addEventListener('click', shut);
  addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) shut(); });
  panel.addEventListener('keydown', e => {
    if (e.key === 'Tab') { const f = focusables(); const first = f[0], last = f[f.length - 1]; if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); } else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); } }
  });
  add.addEventListener('click', e => {
    const note = $<HTMLTextAreaElement>('#note');
    if (!note.value.includes(current)) note.value = (note.value ? note.value.trim() + '\n' : '') + `I'd like to join: ${current}`;
    petals((e as MouseEvent).clientX, (e as MouseEvent).clientY);
    shut(); setTimeout(() => scrollToEl($('#book')), 800);
  });
  if (!motion) return;
  $$('.act').forEach((a, i) => enter(a, { y: 90, opacity: 0, rotate: i % 2 ? 2 : -2, duration: 1.2, ease: 'expo.out' }, a, .92));
}

/* ---------- guestbook: notes drop onto the board, drag to move ---------- */
function guestbook() {
  const items = $$('.note, .polaroid');
  let z = 10;
  if (fine) items.forEach(n => {
    let sx = 0, sy = 0, ox = 0, oy = 0, drag = false;
    n.addEventListener('pointerdown', e => { drag = true; n.setPointerCapture(e.pointerId); sx = e.clientX - ox; sy = e.clientY - oy; n.style.zIndex = String(++z); n.classList.add('lift'); });
    n.addEventListener('pointermove', e => { if (!drag) return; ox = e.clientX - sx; oy = e.clientY - sy; n.style.translate = `${ox}px ${oy}px`; });
    const up = () => { drag = false; n.classList.remove('lift'); };
    n.addEventListener('pointerup', up); n.addEventListener('pointercancel', up);
  });
  if (!motion) return;
  enter(items, { y: -80, rotate: (i: number) => (i % 2 ? 14 : -14), opacity: 0, duration: 1, ease: 'back.out(1.5)', stagger: { each: .07, from: 'random' } }, '#board', .80);
}

/* ---------- getting here ---------- */
function visit() {
  const max = Math.max(...TRAVEL.map(t => t[1]));
  const fmt = (m: number) => (m < 60 ? `${m} min` : `${Math.floor(m / 60)} h${m % 60 ? ' ' + (m % 60) : ''}`);
  $('#bars').innerHTML = TRAVEL.map(([n, m, hi]) => `<div class="bar${hi ? ' hi' : ''}"><span>${n}</span><span class="fill" style="--w:${(m / max * 100).toFixed(1)}"></span><em>${fmt(m)}</em></div>`).join('');
  $('#pins').innerHTML = MAP_PINS.map(([n, , , x, y]) => `<circle cx="${x}" cy="${y}" r="17" fill="var(--ink)"/><text x="${x}" y="${y + 7}" fill="var(--bg)">${n}</text>`).join('');
  $('#legend').innerHTML = MAP_PINS.map(([n, name, min]) => `<li><b>${n}</b>${name}${min ? `<em>${min}</em>` : ''}</li>`).join('');
  $('#cal').innerHTML = `<div class="cal-bars">${MIST.map(v => `<div class="${v >= 20 ? 'top' : ''}" style="--v:${(v / 22 * 84).toFixed(1)}"><b>${v}</b></div>`).join('')}</div><div class="cal-m" aria-hidden="true">${'JFMAMJJASOND'.split('').map(m => `<span>${m}</span>`).join('')}</div>`;
  if (!motion) return;
  enter('#bars .fill', { scaleX: 0, duration: 1.2, ease: 'expo.out', stagger: .08 }, '#bars', .85);
  const route = $('#route'); const rp = { p: 0 };
  gsap.to(rp, { p: 1, ease: 'none', scrollTrigger: { trigger: route, start: 'top 85%', end: 'top 45%', scrub: .6 }, onUpdate: () => route.style.setProperty('--rp', rp.p.toFixed(3)) });
  enter('#route li', { y: 20, opacity: 0, stagger: .12, duration: .8, ease: 'expo.out' }, route, .85);
  const trail = $<SVGPathElement>('#trail'), L = trail.getTotalLength(), walker = $<SVGCircleElement>('#walker');
  gsap.set(trail, { strokeDasharray: L, strokeDashoffset: L });
  const tp = { p: 0 };
  gsap.to(tp, { p: 1, ease: 'none', scrollTrigger: { trigger: '.map', start: 'top 80%', end: 'bottom 35%', scrub: .8 }, onUpdate: () => { trail.style.strokeDashoffset = String(L * (1 - tp.p)); const pt = trail.getPointAtLength(tp.p * L); walker.setAttribute('cx', String(pt.x)); walker.setAttribute('cy', String(pt.y)); } });
  enter('#pins circle, #pins text', { scale: 0, transformOrigin: 'center', transformBox: 'fill-box', stagger: .05, duration: .6, ease: 'back.out(1.6)' }, '.map', .70);
  enter('.cal-bars div', { scaleY: 0, stagger: .04, duration: .9, ease: 'expo.out' }, '#cal', .92);
  enter('.pick li', { x: 40, opacity: 0, stagger: .1, duration: 1, ease: 'expo.out' }, '.pick', .88);
}

/* ---------- FAQ: answers slide open, packing list remembered on this device ---------- */
function faq() {
  $$<HTMLDetailsElement>('#qa details').forEach(d => {
    const sum = d.querySelector('summary')!, body = d.querySelector('div') as HTMLElement;
    sum.addEventListener('click', e => {
      if (!motion) return;
      e.preventDefault();
      if (d.open) { gsap.to(body, { height: 0, opacity: 0, duration: .45, ease: 'power3.inOut', onComplete: () => { d.open = false; gsap.set(body, { clearProps: 'all' }); } }); }
      else { d.open = true; gsap.fromTo(body, { height: 0, opacity: 0 }, { height: 'auto', opacity: 1, duration: .6, ease: 'expo.out' }); }
    });
  });
  const KEY = 'mf-pack';
  let saved: string[] = [];
  try { saved = JSON.parse(localStorage.getItem(KEY) || '[]'); } catch { /* storage blocked */ }
  $$<HTMLInputElement>('#pack input').forEach(i => {
    i.checked = saved.includes(i.value);
    i.addEventListener('change', () => {
      const vals = $$<HTMLInputElement>('#pack input').filter(x => x.checked).map(x => x.value);
      try { localStorage.setItem(KEY, JSON.stringify(vals)); } catch { /* ignore */ }
    });
  });
  if (!motion) return;
  enter('#qa details', { y: 30, opacity: 0, stagger: .06, duration: .9, ease: 'expo.out' }, '#qa', .85);
  enter('.rules li', { scale: .6, opacity: 0, stagger: .06, duration: .7, ease: 'back.out(1.8)' }, '.rules', .90);
}

/* ---------- booking ---------- */
function booking() {
  const f = $<HTMLFormElement>('#bk'), sel = $<HTMLSelectElement>('#cot'), arr = $<HTMLInputElement>('#arr');
  const d = new Date(); d.setDate(d.getDate() + 21); arr.value = d.toISOString().slice(0, 10); arr.min = new Date().toISOString().slice(0, 10);
  const total = () => {
    const p = +sel.value, n = Math.max(1, Math.min(14, +$<HTMLInputElement>('#nights').value || 1));
    let sum = 0, sat = 0; const s = new Date(arr.value || Date.now());
    for (let i = 0; i < n; i++) { const x = new Date(s); x.setDate(s.getDate() + i); if (x.getDay() === 6) { sat++; sum += p * 1.2; } else sum += p; }
    $('#tot').textContent = euro(sum);
    $('#totL').textContent = `${euro(p)} × ${n} night${n > 1 ? 's' : ''}${sat ? `, ${sat} at the Saturday rate` : ''}, breakfast included`;
  };
  ['input', 'change'].forEach(ev => f.addEventListener(ev, total)); total();
  $$<HTMLAnchorElement>('[data-cot]').forEach(a => a.addEventListener('click', () => { const o = [...sel.options].find(o => o.text.startsWith(a.dataset.cot!)); if (o) { sel.value = o.value; total(); } }));
  const setErr = (id: string, msg: string) => { const i = $('#' + id), e = $('#' + id + '-e'); i.setAttribute('aria-invalid', msg ? 'true' : 'false'); e.textContent = msg; };
  f.addEventListener('submit', ev => {
    ev.preventDefault();
    let bad: string | null = null;
    const chk = (id: string, msg: string) => { setErr(id, msg); if (msg && !bad) bad = id; };
    chk('arr', !arr.value ? 'Pick the day you arrive.' : arr.value < arr.min ? 'That date has passed. Pick today or later.' : '');
    const n = +$<HTMLInputElement>('#nights').value; chk('nights', !(n >= 1 && n <= 14) ? 'Stays run 1 to 14 nights.' : '');
    const g = +$<HTMLInputElement>('#guests').value, cap = +(sel.selectedOptions[0].dataset.cap || 8);
    chk('guests', !(g >= 1) ? 'Add at least one guest.' : g > cap ? `This cabin sleeps ${cap}. Choose a bigger one or fewer guests.` : '');
    chk('nm', $<HTMLInputElement>('#nm').value.trim().length < 2 ? 'Add the name the booking should be under.' : '');
    chk('em', !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test($<HTMLInputElement>('#em').value.trim()) ? 'Add an email like name@example.com so we can confirm.' : '');
    if (bad) { const i = $('#' + bad); i.focus(); const w = i.closest('.f')!; w.classList.remove('shake'); void (w as HTMLElement).offsetWidth; w.classList.add('shake'); return; }
    const b = $<HTMLButtonElement>('#sub'); b.disabled = true; b.firstElementChild!.textContent = 'Checking';
    setTimeout(() => {
      b.disabled = false; b.firstElementChild!.textContent = 'Check dates';
      const dn = $('#done'); dn.hidden = false; dn.innerHTML = '';
      const t = document.createElement('b'); t.textContent = 'Booking isn’t connected on this page yet.';
      dn.append(t, document.createTextNode(`Send the same details (${sel.selectedOptions[0].text.split(',')[0]}, arriving ${arr.value}, ${n} night${n > 1 ? 's' : ''}) to stay@mistfold.fr and we’ll confirm within two hours, 8:00-20:00.`));
      dn.focus();
      const r = b.getBoundingClientRect(); petals(r.left + r.width / 2, r.top + r.height / 2, 12);
    }, 700);
  });
}

/* ---------- footer wordmark ---------- */
function footer() {
  const word = $('#word');
  word.innerHTML = 'Mistfold'.split('').map(ch => `<span>${ch}</span>`).join('');
  const fit = () => { word.style.fontSize = '100px'; const w = word.getBoundingClientRect().width, t = word.parentElement!.clientWidth; word.style.fontSize = (100 * t * .995 / w) + 'px'; };
  fit(); fontsReady().then(() => { fit(); ScrollTrigger.refresh(); }); new ResizeObserver(fit).observe($('#foot'));
  if (!motion) return;
  if (!compact) gsap.fromTo('#footBg', { yPercent: -8, scale: 1.14 }, { yPercent: 0, scale: 1, ease: 'none', scrollTrigger: { trigger: '#foot', start: 'top bottom', end: 'bottom bottom', scrub: .6 } });
  enter('#word span', { yPercent: 110, rotate: 8, duration: 1.2, ease: 'expo.out', stagger: .04 }, '#word', .98);
}

export function setupSections() {
  visit(); roller(); cabins(); farm(); kitchen(); day(); seasons(); activities(); guestbook(); faq(); booking(); footer();
  if (motion) {
    pictureReveals();
    fontsReady().then(() => {
      rectReveal($('#statement'), 'top 80%');
      $$('h2').forEach(h => { if (!h.classList.contains('sr')) rectReveal(h); });
      ScrollTrigger.refresh();
    });
  }
}
