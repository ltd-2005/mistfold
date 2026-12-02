# Mistfold hero photos: 4 times of day plus 1 foreground layer

The hero is one view from a chalet balcony that moves through the day as you move the pointer across it. All four photos must show **the same view from the same tripod spot**. Only the light, the weather and the time of day change.

**How to get a consistent set**
1. Generate H1 (midday) first, then pick the best result.
2. Use H1 as the image or style reference for H2, H3 and H4 (Midjourney `--cref`/`--sref`, or image-to-image at about 35-45% strength in other tools). A text prompt alone will not keep the mountains in the same place.
3. Generate at 2x if your tool allows it, then downscale. Crop off any watermark.
4. Name the files exactly as in the headings: `h1-midday.jpg`, `h2-dawn-mist.jpg`, `h3-golden-hour.jpg`, `h4-night.jpg`, `h5-balcony.png`.
5. Midjourney settings: `--ar 16:9 --style raw --q 2 --no text, logo, watermark, people`.

Final size for each: 3840 x 2160 (16:9). The headline sits over the **left 40%** of the frame, so keep that area calm: open sky or soft mountainside, with no bright details.

---

### H1. h1-midday
Used on: hero, the 12:00 position. Generate at 16:9. Make this one first.

```text
Landscape photograph of a fictional alpine lake valley in the Massif des Bauges, Savoie, French Alps, seen from the wooden balcony of a mountain farmstay at about 1,180 metres. In the middle distance, a small turquoise lake, about 1 km long, lies in a green valley. Beyond it rise grey limestone peaks with patches of snow near their summits, the highest peak in the right half of the frame. The slopes are dark green spruce forest with lighter larch trees. In the lower third, an open alpine meadow runs down to the lake with five small traditional Savoyard wooden chalets (dark larch walls, wide low gable roofs, stone bases, small balconies), a wooden fence line, a few grazing Abondance cows (red-brown and white) and a small flock of white sheep. A gravel path curves from the bottom right toward the lake. Camera: eye level from a balcony about 6 metres above the meadow, 35 mm lens, horizon slightly above the middle of the frame, verticals straight. Light: clear midday sun, a few small white clouds, crisp air. Keep the left 40% of the frame calm (open sky and soft mountainside) for a headline. Colour: sky from about #CFE0EA at the top to #F2F2EA at the horizon, meadow greens around #7DAF4E, lake about #6FB0AE. Style: natural documentary landscape photography, true-to-life colour, moderate contrast, fine natural texture, believable as a real photograph, no AI teal-and-orange grading, no "8k" hyper-detail look. No people anywhere. Output: 16:9, 3840 x 2160 pixels or larger, highest quality.
Avoid: text, letters, signage, logos, watermarks, borders, CGI look, oversaturation, HDR halos, vignetting, lens flare, tilted horizon, warped buildings, AI artefacts.
```

### H2. h2-dawn-mist
Used on: hero, the 06:30 position, and the first frame after the intro. Generate at 16:9.
Same place as: H1. Same camera, same framing, same peaks, chalets, fence and path. Only the light and the weather change.

```text
The exact same view as the reference image: the same alpine lake valley in the Massif des Bauges, Savoie, from the same balcony, with the same peaks, spruce slopes, five wooden chalets, fence and path, all in identical positions. Only the time and the weather change. It is 6:30 am at dawn: the lake and the lower valley are filled with a thick, soft layer of white mist that hides the water completely, with the chalet roofs and treetops just poking out of it. The limestone peaks catch the first pale pink and peach sunlight on their summits while the slopes below stay in cool blue shadow. The sky is pale, from about #E9DCD8 near the peaks to #DCE4E8 at the top. The meadow in the foreground is dewy and blue-green in shadow. No cows visible, two sheep standing near the fence. Camera: identical to the reference, 35 mm, eye level from the balcony, horizon in the same place. Keep the left 40% calm for a headline. Style: natural documentary landscape photography, true-to-life colour, soft low contrast, believable as a real photograph, no AI grading. No people anywhere. Output: 16:9, 3840 x 2160 pixels or larger, highest quality.
Avoid: text, signage, logos, watermarks, borders, CGI look, oversaturation, HDR, vignetting, flare, changed mountain shapes, moved buildings, AI artefacts.
```

### H3. h3-golden-hour
Used on: hero, the 19:30 position. Generate at 16:9.
Same place as: H1.

```text
The exact same view as the reference image: the same alpine lake valley in the Massif des Bauges, Savoie, from the same balcony, with the same peaks, slopes, five wooden chalets, fence and path in identical positions. Only the light changes. It is 7:30 pm in late summer: a low warm sun from the right rakes across the valley, the larch trees and the meadow glow gold, the chalets cast long shadows to the left, the lake reflects a warm sky, and the peaks turn apricot with a faint haze in the air. A few cows walk along the fence toward the barn. Sky from about #F0C9A0 near the horizon to #B9CFE0 at the top. Camera: identical to the reference. Keep the left 40% calm for a headline. Style: natural documentary landscape photography, warm but true-to-life colour, gentle contrast, believable as a real photograph, no orange-and-teal AI grading. No people anywhere. Output: 16:9, 3840 x 2160 pixels or larger, highest quality.
Avoid: text, signage, logos, watermarks, borders, CGI look, oversaturation, HDR, vignetting, sun flare, changed mountain shapes, moved buildings, AI artefacts.
```

### H4. h4-night
Used on: hero, the 22:30 position. Generate at 16:9.
Same place as: H1.

```text
The exact same view as the reference image: the same alpine lake valley in the Massif des Bauges, Savoie, from the same balcony, with the same peaks, slopes, five wooden chalets, fence and path in identical positions. It is 10:30 pm on a clear moonless night: a deep blue-black sky full of stars with the Milky Way rising diagonally above the peaks, faint starlight on the snow patches, the lake dark and still with a soft reflection of the sky, and warm amber light glowing from the small windows of the five chalets and a small fire pit glowing near the lake shore. Sky from about #0B1626 at the top to #1E3040 at the horizon. Camera: identical to the reference, long exposure look, sharp stars. Keep the left 40% darker and calm for a headline. Style: natural astro-landscape photography, realistic noise-free night colour, believable as a real photograph, no purple AI glow. No people anywhere. Output: 16:9, 3840 x 2160 pixels or larger, highest quality.
Avoid: text, signage, logos, watermarks, borders, CGI look, oversaturated purple or green sky, star trails, vignetting, flare, changed mountain shapes, moved buildings, AI artefacts.
```

### H5. h5-balcony (optional, makes the depth effect much stronger)
Used on: hero foreground layer, moves faster than the valley when the pointer moves. Generate at 16:9.
Same place as: H1 (the balcony you are standing on).

```text
Close foreground element only: the top rail and carved wooden balusters of a traditional Savoyard chalet balcony made of weathered larch, running across the full width of the bottom 22% of the frame, with a long wooden flower box of red geraniums and trailing ivy hanging on it. Seen from just behind the rail at standing eye height, 35 mm lens, rail perfectly horizontal, in soft even daylight. Everything above the rail is pure flat white (#FFFFFF) so it can be cut out cleanly; if your tool supports transparency, make it transparent instead. Style: natural product-style photograph, true colour, crisp edges, believable as a real photograph. No people. Output: 16:9, 3840 x 2160 pixels, highest quality, PNG.
Avoid: text, logos, watermarks, shadows on the white area, background scenery, blur on the rail, AI artefacts.
```
