# Mistfold: one view, through the day and the year

Eight photos of **the same view from the same balcony**. Five play in the hero, where moving the pointer moves the sun through the day. Four play in the seasons section, where the picture changes as you scroll from spring to winter. The summer picture is shared, so it is 7 new photos plus 1 optional foreground layer.

| # | File | Where it shows |
|---|---|---|
| H1 | `public/img/hero/h1-midday.jpg` | Hero, the 12:00 position. Also the Summer (Hay) picture in the seasons section, so it does two jobs. |
| H2 | `public/img/hero/h2-dawn-mist.jpg` | Hero, the 06:30 position, and the first frame after the opening animation. |
| H3 | `public/img/hero/h3-golden-hour.jpg` | Hero, the 19:30 position. |
| H4 | `public/img/hero/h4-night.jpg` | Hero, the 22:30 position. |
| S1 | `public/img/seasons/s1-bloom.jpg` | Seasons section, Bloom (May-June). The big picture behind the season cards. |
| S3 | `public/img/seasons/s3-mist.jpg` | Seasons section, Mist (September-November). |
| S4 | `public/img/seasons/s4-snow.jpg` | Seasons section, Snow (December-March). |
| H5 | `public/img/hero/h5-balcony.png` | Hero foreground layer (optional). |

The page has 32 other photos, so with these the site uses 40 in total.

## How to get a set that matches

A text prompt alone will not keep the mountains in the same place, so build the set from one picture:

1. **Make H1 first.** To keep it in the same world as your other photos, give the generator `05-cabin-boathouse.jpg` or `31-polaroid-dog-jetty.jpg` as a style or image reference. Both show the flat-topped massif and the turquoise lake. Generate several, then pick the one where the layout matches the description best.
2. **Make every other photo from H1.** Use H1 as the image reference: Midjourney `--cref`/`--sref` plus the H1 image as the first prompt image, Gemini or ChatGPT "edit this image", or image-to-image at about 35-45% strength. Only the light, weather and season should change. If a mountain or chalet moves, run it again.
3. **Check by flicking between them.** Open H1 and the new image at the same size and switch between them. The skyline and the three chalets should not jump.
4. **Look for corner marks.** Some tools add a small sparkle in the bottom-right corner. Crop it out or ask me to remove it, as I did for the last set.
5. **Save as JPG** at quality about 80, named exactly as in the table. The site finds each file and fades it in. Until a file is there, the painted valley stays in its place.

The headline sits over the left 40% of the hero, so keep that part calm in the hero photos: open sky or a soft forested slope, with no bright detail. In the seasons section, a card covers the bottom-right corner, so keep the main subject away from there.

---

### H1. h1-midday
Save as: `public/img/hero/h1-midday.jpg`  
Used on: Hero, the 12:00 position. Also the Summer (Hay) picture in the seasons section, so it does two jobs.  
Generate at: 16:9.

```text
Landscape photograph of the valley seen from the wooden balcony of a mountain farmstay at about 1,180 metres in the Massif des Bauges, Savoie, French Alps. Fixed layout of the view, left to right: on the left a slope of dark spruce forest running down to a small turquoise lake about 1 km long that fills the lower middle of the frame; behind the lake a long jagged grey limestone ridge with snow gullies; in the right half a broad, flat-topped limestone massif with sheer pale cliffs, the highest point of the view; on the green meadow in the lower right, three traditional Savoyard chalets in a row (dark weathered larch walls, low gable roofs with grey slate or shingle, stone bases, small balconies), a split-rail wooden fence, and a weathered larch jetty reaching into the lake from the near shore. A gravel path curves from the bottom right toward the chalets. Camera: eye level from a balcony about 6 metres above the meadow, 35 mm lens, horizon slightly above the middle, verticals straight, no balcony rail in the frame. Late July at midday. Clear sun, a few small white clouds, crisp air. The lake bright turquoise, the meadow deep green with freshly cut hay lying in long curved rows on the lower meadow near the lake, a few red-and-white Abondance cows grazing behind the fence, last snow patches high on the massif. Sky from about #CFE0EA at the top to #F2F2EA at the horizon. Keep the left 40% of the frame calm (open sky and soft forested slope) for a headline. Style: natural documentary landscape photography, true-to-life colour with a slightly cool misty palette, gentle contrast, fine film-like grain, believable as a real photograph, no AI teal-and-orange grading, no glossy hyper-detail. No people anywhere. Output: 16:9, 3840 x 2160 pixels or larger, highest quality.
Avoid: text, letters, signage, logos, watermarks, sparkle or star marks in the corners, borders, split or stitched panels, CGI look, oversaturation, HDR halos, vignetting, lens flare, tilted horizon, changed mountain shapes, moved or extra buildings, AI artefacts.
```

### H2. h2-dawn-mist
Save as: `public/img/hero/h2-dawn-mist.jpg`  
Used on: Hero, the 06:30 position, and the first frame after the opening animation.  
Generate at: 16:9.  
Same place as: H1. Give H1 as the image reference.

```text
The exact same view as the reference image, from the same tripod spot with the same framing: the same lake, the same jagged ridge and flat-topped massif, the same three chalets, fence, jetty and path, all in identical positions. Only the light and weather change. Landscape photograph of the valley seen from the wooden balcony of a mountain farmstay at about 1,180 metres in the Massif des Bauges, Savoie, French Alps. Fixed layout of the view, left to right: on the left a slope of dark spruce forest running down to a small turquoise lake about 1 km long that fills the lower middle of the frame; behind the lake a long jagged grey limestone ridge with snow gullies; in the right half a broad, flat-topped limestone massif with sheer pale cliffs, the highest point of the view; on the green meadow in the lower right, three traditional Savoyard chalets in a row (dark weathered larch walls, low gable roofs with grey slate or shingle, stone bases, small balconies), a split-rail wooden fence, and a weathered larch jetty reaching into the lake from the near shore. A gravel path curves from the bottom right toward the chalets. Camera: eye level from a balcony about 6 metres above the meadow, 35 mm lens, horizon slightly above the middle, verticals straight, no balcony rail in the frame. It is 6:30 am at dawn in summer: a thick soft layer of white mist fills the lake and the lower valley and hides the water, with the chalet roofs and treetops just showing above it. The first pale pink and peach light touches the top of the flat-topped massif while the slopes stay in cool blue shadow. Sky from about #E9DCD8 near the peaks to #DCE4E8 at the top. Dewy blue-green meadow, two sheep by the fence. Keep the left 40% calm for a headline. Style: natural documentary landscape photography, true-to-life colour with a slightly cool misty palette, gentle contrast, fine film-like grain, believable as a real photograph, no AI teal-and-orange grading, no glossy hyper-detail. No people anywhere. Output: 16:9, 3840 x 2160 pixels or larger, highest quality.
Avoid: text, letters, signage, logos, watermarks, sparkle or star marks in the corners, borders, split or stitched panels, CGI look, oversaturation, HDR halos, vignetting, lens flare, tilted horizon, changed mountain shapes, moved or extra buildings, AI artefacts.
```

### H3. h3-golden-hour
Save as: `public/img/hero/h3-golden-hour.jpg`  
Used on: Hero, the 19:30 position.  
Generate at: 16:9.  
Same place as: H1. Give H1 as the image reference.

```text
The exact same view as the reference image, from the same tripod spot with the same framing: the same lake, the same jagged ridge and flat-topped massif, the same three chalets, fence, jetty and path, all in identical positions. Only the light change. Landscape photograph of the valley seen from the wooden balcony of a mountain farmstay at about 1,180 metres in the Massif des Bauges, Savoie, French Alps. Fixed layout of the view, left to right: on the left a slope of dark spruce forest running down to a small turquoise lake about 1 km long that fills the lower middle of the frame; behind the lake a long jagged grey limestone ridge with snow gullies; in the right half a broad, flat-topped limestone massif with sheer pale cliffs, the highest point of the view; on the green meadow in the lower right, three traditional Savoyard chalets in a row (dark weathered larch walls, low gable roofs with grey slate or shingle, stone bases, small balconies), a split-rail wooden fence, and a weathered larch jetty reaching into the lake from the near shore. A gravel path curves from the bottom right toward the chalets. Camera: eye level from a balcony about 6 metres above the meadow, 35 mm lens, horizon slightly above the middle, verticals straight, no balcony rail in the frame. It is 7:30 pm in late summer: a low warm sun from the right rakes across the valley, the meadow and larches glow gold, the chalets cast long shadows to the left, the lake reflects a warm sky, the cliffs of the massif turn apricot, a faint haze in the air. A few cows walk along the fence. Sky from about #F0C9A0 near the horizon to #B9CFE0 at the top. Keep the left 40% calm for a headline. Style: natural documentary landscape photography, true-to-life colour with a slightly cool misty palette, gentle contrast, fine film-like grain, believable as a real photograph, no AI teal-and-orange grading, no glossy hyper-detail. No people anywhere. Output: 16:9, 3840 x 2160 pixels or larger, highest quality.
Avoid: text, letters, signage, logos, watermarks, sparkle or star marks in the corners, borders, split or stitched panels, CGI look, oversaturation, HDR halos, vignetting, lens flare, tilted horizon, changed mountain shapes, moved or extra buildings, AI artefacts.
```

### H4. h4-night
Save as: `public/img/hero/h4-night.jpg`  
Used on: Hero, the 22:30 position.  
Generate at: 16:9.  
Same place as: H1. Give H1 as the image reference.

```text
The exact same view as the reference image, from the same tripod spot with the same framing: the same lake, the same jagged ridge and flat-topped massif, the same three chalets, fence, jetty and path, all in identical positions. Only the time of day change. Landscape photograph of the valley seen from the wooden balcony of a mountain farmstay at about 1,180 metres in the Massif des Bauges, Savoie, French Alps. Fixed layout of the view, left to right: on the left a slope of dark spruce forest running down to a small turquoise lake about 1 km long that fills the lower middle of the frame; behind the lake a long jagged grey limestone ridge with snow gullies; in the right half a broad, flat-topped limestone massif with sheer pale cliffs, the highest point of the view; on the green meadow in the lower right, three traditional Savoyard chalets in a row (dark weathered larch walls, low gable roofs with grey slate or shingle, stone bases, small balconies), a split-rail wooden fence, and a weathered larch jetty reaching into the lake from the near shore. A gravel path curves from the bottom right toward the chalets. Camera: eye level from a balcony about 6 metres above the meadow, 35 mm lens, horizon slightly above the middle, verticals straight, no balcony rail in the frame. It is 10:30 pm on a clear moonless summer night: a deep blue-black sky full of stars with the Milky Way rising diagonally above the massif, faint starlight on the snow patches, the lake dark and still with a soft reflection of the sky, warm amber light in the small windows of the three chalets and a small fire pit glowing near the jetty. Sky from about #0B1626 at the top to #1E3040 at the horizon. Long exposure look with sharp stars and no star trails. Keep the left 40% darker and calm for a headline. Style: natural documentary landscape photography, true-to-life colour with a slightly cool misty palette, gentle contrast, fine film-like grain, believable as a real photograph, no AI teal-and-orange grading, no glossy hyper-detail. No people anywhere. Output: 16:9, 3840 x 2160 pixels or larger, highest quality.
Avoid: text, letters, signage, logos, watermarks, sparkle or star marks in the corners, borders, split or stitched panels, CGI look, oversaturation, HDR halos, vignetting, lens flare, tilted horizon, changed mountain shapes, moved or extra buildings, AI artefacts.
```

### S1. s1-bloom
Save as: `public/img/seasons/s1-bloom.jpg`  
Used on: Seasons section, Bloom (May-June). The big picture behind the season cards.  
Generate at: 16:9.  
Same place as: H1. Give H1 as the image reference.

```text
The exact same view as the reference image, from the same tripod spot with the same framing: the same lake, the same jagged ridge and flat-topped massif, the same three chalets, fence, jetty and path, all in identical positions. Only the season change. Landscape photograph of the valley seen from the wooden balcony of a mountain farmstay at about 1,180 metres in the Massif des Bauges, Savoie, French Alps. Fixed layout of the view, left to right: on the left a slope of dark spruce forest running down to a small turquoise lake about 1 km long that fills the lower middle of the frame; behind the lake a long jagged grey limestone ridge with snow gullies; in the right half a broad, flat-topped limestone massif with sheer pale cliffs, the highest point of the view; on the green meadow in the lower right, three traditional Savoyard chalets in a row (dark weathered larch walls, low gable roofs with grey slate or shingle, stone bases, small balconies), a split-rail wooden fence, and a weathered larch jetty reaching into the lake from the near shore. A gravel path curves from the bottom right toward the chalets. Camera: eye level from a balcony about 6 metres above the meadow, 35 mm lens, horizon slightly above the middle, verticals straight, no balcony rail in the frame. Early June. The meadow in the foreground and around the chalets is covered in white wild narcissus with patches of purple orchids, fresh bright spring green on the larches, the lake a clear pale turquoise with meltwater, much more snow than in summer on the ridge and the massif with long white gullies, a few white spring clouds. Soft clear morning light. Style: natural documentary landscape photography, true-to-life colour with a slightly cool misty palette, gentle contrast, fine film-like grain, believable as a real photograph, no AI teal-and-orange grading, no glossy hyper-detail. No people anywhere. Output: 16:9, 3840 x 2160 pixels or larger, highest quality.
Avoid: text, letters, signage, logos, watermarks, sparkle or star marks in the corners, borders, split or stitched panels, CGI look, oversaturation, HDR halos, vignetting, lens flare, tilted horizon, changed mountain shapes, moved or extra buildings, AI artefacts.
```

### S3. s3-mist
Save as: `public/img/seasons/s3-mist.jpg`  
Used on: Seasons section, Mist (September-November).  
Generate at: 16:9.  
Same place as: H1. Give H1 as the image reference.

```text
The exact same view as the reference image, from the same tripod spot with the same framing: the same lake, the same jagged ridge and flat-topped massif, the same three chalets, fence, jetty and path, all in identical positions. Only the season and weather change. Landscape photograph of the valley seen from the wooden balcony of a mountain farmstay at about 1,180 metres in the Massif des Bauges, Savoie, French Alps. Fixed layout of the view, left to right: on the left a slope of dark spruce forest running down to a small turquoise lake about 1 km long that fills the lower middle of the frame; behind the lake a long jagged grey limestone ridge with snow gullies; in the right half a broad, flat-topped limestone massif with sheer pale cliffs, the highest point of the view; on the green meadow in the lower right, three traditional Savoyard chalets in a row (dark weathered larch walls, low gable roofs with grey slate or shingle, stone bases, small balconies), a split-rail wooden fence, and a weathered larch jetty reaching into the lake from the near shore. A gravel path curves from the bottom right toward the chalets. Camera: eye level from a balcony about 6 metres above the meadow, 35 mm lens, horizon slightly above the middle, verticals straight, no balcony rail in the frame. Late October. The larch trees scattered through the spruce forest have turned bright gold and orange, the meadow is faded olive and tawny, a layer of white morning cloud lies on the lake and hides most of the water, the first dusting of fresh snow on top of the ridge and the massif, the sky soft and pale. Low autumn sun breaking through the mist from the right, smoke rising straight up from one chalet chimney. Style: natural documentary landscape photography, true-to-life colour with a slightly cool misty palette, gentle contrast, fine film-like grain, believable as a real photograph, no AI teal-and-orange grading, no glossy hyper-detail. No people anywhere. Output: 16:9, 3840 x 2160 pixels or larger, highest quality.
Avoid: text, letters, signage, logos, watermarks, sparkle or star marks in the corners, borders, split or stitched panels, CGI look, oversaturation, HDR halos, vignetting, lens flare, tilted horizon, changed mountain shapes, moved or extra buildings, AI artefacts.
```

### S4. s4-snow
Save as: `public/img/seasons/s4-snow.jpg`  
Used on: Seasons section, Snow (December-March).  
Generate at: 16:9.  
Same place as: H1. Give H1 as the image reference.

```text
The exact same view as the reference image, from the same tripod spot with the same framing: the same lake, the same jagged ridge and flat-topped massif, the same three chalets, fence, jetty and path, all in identical positions. Only the season change. Landscape photograph of the valley seen from the wooden balcony of a mountain farmstay at about 1,180 metres in the Massif des Bauges, Savoie, French Alps. Fixed layout of the view, left to right: on the left a slope of dark spruce forest running down to a small turquoise lake about 1 km long that fills the lower middle of the frame; behind the lake a long jagged grey limestone ridge with snow gullies; in the right half a broad, flat-topped limestone massif with sheer pale cliffs, the highest point of the view; on the green meadow in the lower right, three traditional Savoyard chalets in a row (dark weathered larch walls, low gable roofs with grey slate or shingle, stone bases, small balconies), a split-rail wooden fence, and a weathered larch jetty reaching into the lake from the near shore. A gravel path curves from the bottom right toward the chalets. Camera: eye level from a balcony about 6 metres above the meadow, 35 mm lens, horizon slightly above the middle, verticals straight, no balcony rail in the frame. Mid January after fresh snowfall. Deep smooth snow covers the meadow, the fence posts and the chalet roofs, thin smoke rises from the three chimneys, the spruce trees are heavy with snow, the lake is frozen and white except for a dark open patch near the jetty, the ridge and the massif are fully white. Still, bright winter morning under a pale blue-white sky, soft shadows. Style: natural documentary landscape photography, true-to-life colour with a slightly cool misty palette, gentle contrast, fine film-like grain, believable as a real photograph, no AI teal-and-orange grading, no glossy hyper-detail. No people anywhere. Output: 16:9, 3840 x 2160 pixels or larger, highest quality.
Avoid: text, letters, signage, logos, watermarks, sparkle or star marks in the corners, borders, split or stitched panels, CGI look, oversaturation, HDR halos, vignetting, lens flare, tilted horizon, changed mountain shapes, moved or extra buildings, AI artefacts.
```

### H5. h5-balcony (optional, makes the depth effect stronger)
Save as: `public/img/hero/h5-balcony.png`  
Used on: hero foreground layer. It moves faster than the valley when the pointer moves.  
Generate at: 16:9. The site needs this one as a **transparent PNG**: if your tool gives a white background, remove it with a background remover (or send it to me).

```text
Close foreground element only: the top rail and plain square balusters of a traditional Savoyard chalet balcony made of dark weathered larch, the same style as the balcony in 32-og-share.jpg, running straight across the full width of the bottom 22% of the frame, with a long wooden flower box of red geraniums and trailing ivy hanging on it. Seen from just behind the rail at standing eye height, 35 mm lens, rail perfectly horizontal, soft even daylight. Everything above the rail is pure flat white (#FFFFFF) so it can be cut out cleanly; if your tool supports transparency, make it transparent instead. Style: natural photograph, true colour, crisp edges. No people. Output: 16:9, 3840 x 2160 pixels, highest quality, PNG.
Avoid: text, logos, watermarks, sparkle marks, shadows on the white area, background scenery, blur on the rail, AI artefacts.
```

---

### F1. footer (optional)
Save as: `public/img/footer.jpg`  
Used on: the footer, behind the address, contacts and the Mistfold wordmark. Until this file exists, the footer reuses H4 (night).  
Generate at: 16:9.  
Same place as: H1. Give H1 or H4 as the image reference.

The footer text sits in two bands: four short columns across the **top 30%** of the frame, and the wordmark plus two lines of small print across the **bottom 25%**. Keep both bands calm and dark (plain night sky at the top, dark meadow at the bottom). The view itself should live in the middle band.

```text
The exact same view as the reference image, from the same tripod spot with the same framing: the same lake, the same jagged ridge and flat-topped massif, the same three chalets, fence, jetty and path, all in identical positions. Only the time of day changes. It is late blue hour, about 21:30 in late summer, the last moment before full night: the sky is a deep, even, starless-at-the-top navy from about #0C1622 at the top to a faint teal glow #1E3A44 just above the ridge, with only a few early stars low in the sky; the top 30% of the frame is plain dark sky with no Milky Way and no bright stars. The massif and ridge are dark silhouettes with a faint cool rim of light. The lake is still and holds a dim reflection of the glow. Warm amber light shines from the small windows of the three chalets and a small fire pit glows near the jetty; these lights sit in the middle band of the frame. The meadow in the bottom 25% of the frame is very dark and plain, almost black-green, with no bright detail. Camera: identical to the reference, long exposure look, clean and noise-free. Style: natural documentary landscape photography, true-to-life night colour, gentle contrast, believable as a real photograph, no AI teal-and-orange grading, no purple glow. No people anywhere. Output: 16:9, 3840 x 2160 pixels or larger, highest quality.
Avoid: text, letters, signage, logos, watermarks, sparkle or star marks in the corners, borders, split or stitched panels, CGI look, oversaturation, HDR halos, vignetting, lens flare, bright Milky Way, moon, star trails, changed mountain shapes, moved or extra buildings, AI artefacts.
```
