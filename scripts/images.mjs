// One-off: optimise source photos from ../logo into public/images as WebP.
// Run: node scripts/images.mjs
import sharp from 'sharp'
import { mkdirSync, readdirSync } from 'node:fs'

const src = '../logo/'
const out = 'public/images/'
mkdirSync(out, { recursive: true })

const map = {
  'Screenshot 2026-11-30 223420.png': 'salad-hands',
  'Screenshot 2026-11-30 223442.png': 'three-plates',
  'Screenshot 2026-11-30 223459.png': 'paneer-bowl',
  'Screenshot 2026-11-30 223505.png': 'tray-salad',
  'Screenshot 2026-11-30 223515.png': 'delivery-spread',
  'Screenshot 2026-11-30 223532.png': 'packaging',
  'Screenshot 2026-11-30 223547.png': 'desk-lunch',
  'Screenshot 2026-11-30 223555.png': 'bowls-flatlay',
  'Screenshot 2026-11-30 223639.png': 'storefront',
  'Screenshot 2026-11-30 223714.png': 'counter',
}

for (const [file, name] of Object.entries(map)) {
  await sharp(src + file).resize({ width: 1200, withoutEnlargement: true }).webp({ quality: 78 }).toFile(`${out}${name}.webp`)
}

// Stock sandwich photo (third-party credited) — placeholder only.
const stock = readdirSync(src).find((f) => f.endsWith('.jpg'))
await sharp(src + stock).resize({ width: 1200, withoutEnlargement: true }).webp({ quality: 78 }).toFile(`${out}placeholder-sandwich.webp`)

// Logo: trim the dark screenshot border, keep the mark untouched.
const logo = sharp(src + 'Screenshot 2026-11-30 223725.png')
const { width, height } = await logo.metadata()
await logo.extract({ left: 8, top: 8, width: width - 8, height: height - 8 }).trim({ background: '#ffffff', threshold: 20 }).png().toFile(`${out}logo.png`)

// 480px siblings (name-480.webp) used by the <Img> srcset on small screens.
for (const f of readdirSync(out).filter((f) => f.endsWith('.webp') && !f.includes('-480') && !f.startsWith('cafe-video'))) {
  await sharp(out + f).resize({ width: 480, withoutEnlargement: true }).webp({ quality: 74 }).toFile(out + f.replace('.webp', '-480.webp'))
}
// Hero video + posters are encoded with ffmpeg — see README.
console.log('done')
