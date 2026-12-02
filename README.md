# Mistfold Farmstay

One-page site for Mistfold, a fictional farmstay above Lac de Sorbière in the Massif des Bauges, Savoie. Names, prices, quotes and travel details are invented.

## Run it

```bash
npm install
npm run dev               # local server with hot reload
npm run build             # type-check, then build to dist/ for hosting
npm run preview           # serve dist/ locally
npm run preview:single    # one self-contained HTML file in dist-single/ (used for the shared preview)
```

Needs Node 18 or newer.

## Add the photos

Every photo slot on the page is a tinted block with a caption until its file exists.

- Page photos: `public/img/NN-name.jpg`. The full list is in `public/img/README.txt` and `photo-prompts.md`.
- Hero photos: `public/img/hero/h1-midday.jpg`, `h2-dawn-mist.jpg`, `h3-golden-hour.jpg`, `h4-night.jpg` and `h5-balcony.png`.
- Season photos of the same view: `public/img/seasons/s1-bloom.jpg`, `s3-mist.jpg`, `s4-snow.jpg`. Summer reuses the hero's `h1-midday.jpg`.
- Prompts for all of these are in `hero-photo-prompts.md`. Until a file is there, the painted valley shows in its place.

No code changes are needed: the site checks for each file and fades it in. The single-file preview does not include photos.

## Deploy

Netlify: connect the folder or repo, and `netlify.toml` already sets the build command (`npm run build`) and publish folder (`dist`). Vercel, Cloudflare Pages or any static host work the same way with those two settings.

## Where things are

| File | What it holds |
|---|---|
| `index.html` | All the page copy and markup |
| `src/styles.css` | Colour tokens (light and dark), type, every section's layout |
| `src/data.ts` | Hero palettes by time of day, season palettes, map pins, travel times, mist calendar |
| `src/scene.ts` | The painted SVG valley used by the hero and the seasons section |
| `src/hero.ts` | The hero: pointer moves the sun, photos crossfade, mist canvas, dial |
| `src/intro.ts` | The opening window animation (plays once per browser session) |
| `src/sections.ts` | Scroll reveals and every section's interactions |
| `src/fx.ts` | Cursor, magnetic buttons, light patches, tilt, grain |
| `src/photos.ts` | Photo loader |

## Notes

- The booking form is not connected. It checks the fields and then tells the guest to email stay@mistfold.fr. To connect it on Netlify, add `data-netlify="true"` and a `name` to the form.
- Everything respects reduced motion: the intro is skipped and reveals show their end state.
- The custom cursor only appears on a mouse or trackpad at 1024 px and wider.
