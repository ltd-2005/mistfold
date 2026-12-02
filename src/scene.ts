// Painted alpine valley, drawn once as SVG. Every colour reads a CSS variable,
// so the hero (time of day) and the seasons section recolour it by setting variables.
import { rnd } from './env';
import type { Pal } from './data';

const NS = 'http://www.w3.org/2000/svg';
const el = (t: string, a: Record<string, any>, parent?: Element) => {
  const e = document.createElementNS(NS, t);
  for (const k in a) e.setAttribute(k, String(a[k]));
  if (parent) parent.appendChild(e);
  return e;
};
const v = (n: string) => `var(--${n})`;
const tri = (t: number) => 1 - 2 * Math.abs((t - Math.floor(t)) - 0.5);
const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

function line(fn: (x: number) => number, step = 12) {
  const pts: [number, number][] = [];
  for (let x = -40; x <= 1640; x += step) pts.push([x, fn(x)]);
  return pts;
}
const fillPath = (pts: [number, number][], bottom = 950) =>
  `M-40 ${bottom} ` + pts.map(([x, y]) => `L${x} ${y.toFixed(1)}`).join(' ') + ` L1640 ${bottom} Z`;

export interface Scene { far: SVGGElement; mid: SVGGElement; near: SVGGElement; sun: SVGGElement | null; }

export function buildScene(svg: SVGSVGElement, opts: { id: string; sun?: boolean; larch?: boolean }): Scene {
  const id = opts.id;
  svg.innerHTML = '';
  const defs = el('defs', {}, svg);
  const sky = el('linearGradient', { id: id + 'sky', x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
  el('stop', { offset: 0, style: `stop-color:${v('sky1')}` }, sky);
  el('stop', { offset: 1, style: `stop-color:${v('sky2')}` }, sky);
  const lake = el('linearGradient', { id: id + 'lake', x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
  el('stop', { offset: 0, style: `stop-color:${v('lake1')}` }, lake);
  el('stop', { offset: 1, style: `stop-color:${v('lake2')}` }, lake);
  const mg = el('linearGradient', { id: id + 'mist', x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
  el('stop', { offset: 0, style: 'stop-color:#fff;stop-opacity:0' }, mg);
  el('stop', { offset: .5, style: 'stop-color:#fff;stop-opacity:.9' }, mg);
  el('stop', { offset: 1, style: 'stop-color:#fff;stop-opacity:0' }, mg);
  const glow = el('radialGradient', { id: id + 'glow' }, defs);
  el('stop', { offset: 0, style: `stop-color:${v('sunC')};stop-opacity:.55` }, glow);
  el('stop', { offset: 1, style: `stop-color:${v('sunC')};stop-opacity:0` }, glow);

  // chalet and animals, defined once and stamped
  const chalet = el('g', { id: id + 'ch' }, defs);
  el('rect', { x: 0, y: -14, width: 110, height: 14, fill: '#8C877C' }, chalet);
  el('rect', { x: 6, y: -64, width: 98, height: 50, style: `fill:${v('wood')}` }, chalet);
  el('rect', { x: 18, y: -54, width: 18, height: 16, fill: '#1E2226' }, chalet);
  el('rect', { x: 74, y: -54, width: 18, height: 16, fill: '#1E2226' }, chalet);
  el('rect', { x: 46, y: -84, width: 18, height: 14, fill: '#1E2226' }, chalet);
  ['18,-54', '74,-54'].forEach(p => { const [x, y] = p.split(','); el('rect', { x, y, width: 18, height: 16, style: `fill:${v('win')};opacity:${v('winO')}` }, chalet); });
  el('rect', { x: 46, y: -84, width: 18, height: 14, style: `fill:${v('win')};opacity:${v('winO')}` }, chalet);
  el('rect', { x: 4, y: -36, width: 102, height: 4, fill: 'rgba(255,230,190,.18)' }, chalet);
  for (let i = 0; i < 9; i++) el('rect', { x: 8 + i * 12, y: -34, width: 2, height: 12, fill: 'rgba(0,0,0,.25)' }, chalet);
  el('path', { d: 'M-16 -58 L55 -104 L126 -58 L126 -50 L55 -95 L-16 -50 Z', style: `fill:${v('roof')}` }, chalet);
  el('path', { d: 'M-6 -60 L55 -100 L116 -60', fill: 'none', stroke: '#fff', 'stroke-width': 7, style: `opacity:${v('snowG')}` }, chalet);
  const sheep = el('g', { id: id + 'sh' }, defs);
  el('ellipse', { cx: 0, cy: 0, rx: 11, ry: 7, fill: '#F1EEE4' }, sheep);
  el('circle', { cx: -6, cy: -4, r: 5, fill: '#F1EEE4' }, sheep);
  el('circle', { cx: 5, cy: -5, r: 5, fill: '#F1EEE4' }, sheep);
  el('ellipse', { cx: 12, cy: -3, rx: 4, ry: 3.2, fill: '#2E2A26' }, sheep);
  el('rect', { x: -7, y: 5, width: 2, height: 6, fill: '#2E2A26' }, sheep);
  el('rect', { x: 5, y: 5, width: 2, height: 6, fill: '#2E2A26' }, sheep);
  const cow = el('g', { id: id + 'cw' }, defs);
  el('rect', { x: -14, y: -8, width: 28, height: 14, rx: 6, fill: '#F2EEE6' }, cow);
  el('path', { d: 'M-8 -8 h12 v8 h-12z M6 -2 h7 v7 h-7z', fill: '#8E4A2E' }, cow);
  el('rect', { x: 12, y: -11, width: 8, height: 8, rx: 2, fill: '#8E4A2E' }, cow);
  el('circle', { cx: 15, cy: -1, r: 1.8, fill: '#D9B44A' }, cow);
  el('rect', { x: -11, y: 5, width: 2.5, height: 8, fill: '#3A2A22' }, cow);
  el('rect', { x: 8, y: 5, width: 2.5, height: 8, fill: '#3A2A22' }, cow);
  const spruce = el('g', { id: id + 'sp' }, defs);
  el('path', { d: 'M0 0 L-7 16 H7Z M0 8 L-10 28 H10Z M0 18 L-12 40 H12Z', style: `fill:${v('tree')}` }, spruce);

  el('rect', { width: 1600, height: 950, fill: `url(#${id}sky)` }, svg);
  const stars = el('g', { style: `opacity:${v('starsO')}` }, svg);
  for (let i = 0; i < 110; i++) el('circle', { cx: rnd() * 1600, cy: rnd() * 420, r: .5 + rnd() * 1.3, fill: '#fff', opacity: .4 + rnd() * .6 }, stars);

  let sun: SVGGElement | null = null;
  if (opts.sun) {
    sun = el('g', { style: `opacity:${v('sunO')}` }, svg) as SVGGElement;
    el('circle', { r: 150, fill: `url(#${id}glow)` }, sun);
    el('circle', { r: 26, style: `fill:${v('sunC')}` }, sun);
  }

  // far peaks with snow caps; kept low on the left so the headline sits on open sky
  const far = el('g', {}, svg) as SVGGElement;
  const farFn = (x: number) => 520 - smooth(380, 1080, x) * 300 * (.62 * Math.pow(tri(x / 430 + .18), 1.5) + .28 * tri(x / 170 + .7) + .1 * tri(x / 57)) - 30 * Math.sin(x * .004);
  const fp = line(farFn, 10);
  el('path', { d: fillPath(fp), style: `fill:${v('far')}` }, far);
  const snowLine = 360;
  const cap = fp.map(([x, y]) => [x, y] as [number, number]);
  const back = fp.slice().reverse().map(([x, y]) => [x, y < snowLine ? Math.min(snowLine - rnd() * 14, y + (snowLine - y) * .62 + rnd() * 10) : y] as [number, number]);
  el('path', { d: 'M' + cap.concat(back).map(([x, y]) => `${x} ${y.toFixed(1)}`).join(' L') + 'Z', style: `fill:${v('snow')};opacity:${v('capO')}` }, far);
  const far2 = line(x => 590 - 70 * (.6 * tri(x / 300 + .4) + .4 * tri(x / 120 + .1)) - 18 * Math.sin(x * .006 + 1), 12);
  el('path', { d: fillPath(far2), style: `fill:${v('far2')}` }, far);
  el('rect', { class: 'mband', x: -200, y: 520, width: 2000, height: 110, fill: `url(#${id}mist)`, style: `opacity:${v('mistO')}` }, svg);

  // forest ridge with stamped spruces, meadow dome, lake
  const mid = el('g', {}, svg) as SVGGElement;
  const midFn = (x: number) => 650 - 36 * Math.sin(x * .0068 + .4) - 14 * Math.sin(x * .021);
  const mp = line(midFn, 12);
  el('path', { d: fillPath(mp), style: `fill:${v('forest')}` }, mid);
  for (let x = -20; x < 1620; x += 9 + rnd() * 8) {
    if (x > 90 && x < 860 && rnd() > .25) continue;
    const s = .55 + rnd() * .55;
    el('use', { href: `#${id}sp`, transform: `translate(${x.toFixed(1)} ${(midFn(x) - 34 * s).toFixed(1)}) scale(${s.toFixed(2)})` }, mid);
  }
  const dome = 'M40 712 C200 600 430 572 620 596 C730 610 800 648 860 712 Z';
  const clip = el('clipPath', { id: id + 'dome' }, defs);
  el('path', { d: dome }, clip);
  el('path', { d: dome, style: `fill:${v('meadow')}` }, mid);
  const hay = el('g', { 'clip-path': `url(#${id}dome)`, fill: 'none', 'stroke-width': 6, 'stroke-linecap': 'round', style: `stroke:${v('hay')};opacity:${v('hayO')}` }, mid);
  for (let i = 0; i < 12; i++) { const y = 600 + i * 10; el('path', { d: `M20 ${y + 40} C260 ${y - 30} 560 ${y - 30} 880 ${y + 40}` }, hay); }
  const bloom = el('g', { style: `opacity:${v('bloomO')}` }, mid);
  const fc = ['#FFFFFF', '#F6E27A', '#B48AD6', '#F2B8C6', '#FFFFFF'];
  for (let i = 0; i < 160; i++) {
    const x = 70 + rnd() * 760, top = 600 + Math.abs(x - 560) * .14, y = top + rnd() * (712 - top);
    el('circle', { cx: x.toFixed(1), cy: y.toFixed(1), r: (1.2 + rnd() * 1.8).toFixed(1), fill: fc[i % 5] }, bloom);
  }
  el('rect', { x: -40, y: 690, width: 1680, height: 100, fill: `url(#${id}lake)` }, mid);
  const rip = el('g', { stroke: '#fff', 'stroke-width': 1.4, opacity: .35 }, mid);
  for (let i = 0; i < 28; i++) { const x = rnd() * 1600, y = 700 + rnd() * 80, w = 20 + rnd() * 70; el('line', { x1: x, y1: y, x2: x + w, y2: y }, rip); }

  // near meadow, chalets, animals
  const near = el('g', {}, svg) as SVGGElement;
  const nFn = (x: number) => 782 - 20 * Math.sin(x * .004 + 2.2) - 6 * Math.sin(x * .017);
  const np = line(nFn, 16);
  el('path', { d: fillPath(np), style: `fill:${v('near')}` }, near);
  const n2 = line(x => 848 - 22 * Math.sin(x * .0036 + .9), 16);
  el('path', { d: fillPath(n2), style: `fill:${v('near2')}` }, near);
  el('path', { d: fillPath(np), fill: '#F4F8F9', style: `opacity:${v('snowG')}` }, near);
  const fence = el('g', { stroke: 'rgba(60,40,25,.55)', 'stroke-width': 3 }, near);
  for (let x = 560; x < 1580; x += 34) el('line', { x1: x, y1: nFn(x) + 2, x2: x, y2: nFn(x) + 20 }, fence);
  el('path', { d: `M560 ${nFn(560) + 8} ` + line(nFn, 34).filter(([x]) => x >= 560 && x < 1580).map(([x, y]) => `L${x} ${(y + 8).toFixed(1)}`).join(' '), fill: 'none', stroke: 'rgba(60,40,25,.45)', 'stroke-width': 2 }, near);
  [[690, .82], [820, .7], [1040, 1], [1190, .86], [1350, .78]].forEach(([x, s]) => el('use', { href: `#${id}ch`, transform: `translate(${x} ${nFn(x) + 4}) scale(${s})` }, near));
  [[700, 872, 1], [760, 884, .9], [880, 866, 1.1], [930, 892, 1], [640, 890, 1], [1010, 878, .9]].forEach(([x, y, s]) => el('use', { href: `#${id}sh`, transform: `translate(${x} ${y}) scale(${s})` }, near));
  [[1270, 860, 1], [1380, 872, .9], [1460, 852, .85], [520, 866, .9]].forEach(([x, y, s]) => el('use', { href: `#${id}cw`, transform: `translate(${x} ${y}) scale(${s})` }, near));
  el('path', { d: fillPath(n2), fill: '#F7FAFB', style: `opacity:${v('snowG')}` }, near);

  if (opts.larch) {
    const t = el('g', { transform: 'translate(170 960)' }, near);
    el('path', { d: 'M0 0 L0 -560', style: `stroke:${v('trunk')}`, 'stroke-width': 9, 'stroke-linecap': 'round' }, t);
    for (let i = 0; i < 11; i++) {
      const y = -540 + i * 46, w = 26 + i * 12;
      el('path', { d: `M0 ${y - 18} L${-w} ${y + 34} Q0 ${y + 22} ${w} ${y + 34} Z`, style: `fill:${v('leaf')};opacity:${v('leafO')}` }, t);
      el('path', { d: `M${-w * .7} ${y + 26} Q0 ${y + 12} ${w * .7} ${y + 26}`, fill: 'none', stroke: '#fff', 'stroke-width': 4, 'stroke-linecap': 'round', style: `opacity:${v('snowG')}` }, t);
      el('path', { d: `M0 ${y} L${-w * .9} ${y + 30} M0 ${y} L${w * .9} ${y + 30}`, style: `stroke:${v('trunk')}`, 'stroke-width': 2, opacity: .6 }, t);
    }
  }
  return { far, mid, near, sun };
}

export function applyPal(target: HTMLElement | SVGElement, pal: Pal) {
  for (const k in pal) (target as HTMLElement).style.setProperty('--' + k, String(pal[k]));
}
