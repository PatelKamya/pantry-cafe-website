# The Pantry Mumbai — website

React + Vite + Tailwind CSS v4. The hero is a scroll-scrubbed video: it plays forward as you scroll down and reverses as you scroll up.

## Setup

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # serve the build
npm run lint
```

## Where things live

```
src/
  components/      Header, ScrollVideoHero, one file per section, ui.jsx (Button, Img, icons…)
  hooks/           useScrollVideo (scroll → video time, rAF easing), useReducedMotion
  data/            site.js (links, contact, nav), menuItems, galleryItems, testimonials
  styles/          variables.css (colour tokens), globals.css
public/
  videos/          cafe-hero.webm, cafe-hero.mp4
  images/          photos (+ *-480.webp srcset variants), cafe-video-poster(-mobile).webp
```

- **Content to confirm**: everything in `src/data/site.js` with an empty string shows "To be confirmed". Menu prices (`price: ''`) show "Price TBC". The testimonials are **samples**, and are labelled as such on the page, until you replace them with real reviews.
- **Reservations**: no backend yet. When `LINKS.whatsapp` or `CONTACT.email` is set, the form opens a pre-filled WhatsApp chat or email. Otherwise it asks the guest to message the café on Instagram.
- **Hero timing**: the stage ranges (`STAGES`) and copy are at the top of `ScrollVideoHero.jsx`. The scroll length is the `h-[300vh] md:h-[450vh]` class on the section.

## Hero behaviour

- The section is 300vh tall on mobile and 450vh from `md` up. A sticky 100vh frame holds the video.
- Scroll events only record target progress. A `requestAnimationFrame` loop eases toward it (`0.12` per frame) and stops once it settles. No React state changes while scrubbing.
- **Reduced motion**: the video holds its first frame, and text only fades (no movement or blur).
- **Low-power devices / data saver**: the video plays as a muted loop instead of scrubbing.

## Re-encoding the hero video

Scrubbing needs frequent keyframes, or seeking stutters. Audio is stripped. Source: `../logo/Sandwich_layers_floating_in_air_69d10084_1080p.mp4`.

```bash
ffmpeg -i SRC -an -vf scale=1280:-2 -c:v libx264 -preset slow -crf 25 -g 1 -pix_fmt yuv420p -movflags +faststart public/videos/cafe-hero.mp4
ffmpeg -i SRC -an -vf scale=1280:-2 -c:v libvpx-vp9 -crf 42 -b:v 0 -g 4 -row-mt 1 public/videos/cafe-hero.webm
ffmpeg -i SRC -frames:v 1 -vf scale=1280:-2 -c:v libwebp -quality 72 public/images/cafe-video-poster.webp
```

Portrait screens (`orientation: portrait`) use the vertical cut, `../logo/Sandwich_layers_floating_in_air_06b9de91_1080p.mp4` (VSRC). Scrubbing draws its frames on a canvas. Keep `FRAME_COUNT` in `ScrollVideoHero.jsx` equal to the number of frames:

```bash
ffmpeg -i VSRC -vf scale=720:-2 -c:v libwebp -quality 68 -start_number 0 public/frames/portrait/%03d.webp
ffmpeg -i VSRC -an -vf scale=720:-2 -c:v libx264 -preset slow -crf 26 -g 1 -pix_fmt yuv420p -movflags +faststart public/videos/cafe-hero-portrait.mp4
ffmpeg -i VSRC -frames:v 1 -vf scale=720:-2 -c:v libwebp -quality 72 public/images/cafe-video-poster-mobile.webp
```

Photos: `node scripts/images.mjs` (WebP + 480px variants).
