import { GALLERY_ITEMS } from '../data/galleryItems'
import { LINKS, ext } from '../data/site'
import { Button, Eyebrow, Heading, Img, InstagramIcon } from './ui'

export default function GallerySection() {
  return (
    <section id="gallery" aria-labelledby="gallery-title" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
      <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <Eyebrow>@thepantrymumbai</Eyebrow>
          <Heading id="gallery-title">A little peek <em>into our world.</em></Heading>
        </div>
        <Button href={LINKS.instagram} variant="outline" className="self-start md:self-auto">Follow Along</Button>
      </div>
      {/* Masonry via CSS columns — no library needed */}
      <ul className="columns-2 gap-3 md:columns-3 md:gap-5">
        {GALLERY_ITEMS.map((g) => (
          <li key={g.img} data-reveal className="reveal mb-3 break-inside-avoid md:mb-5">
            <a href={LINKS.instagram} {...ext(LINKS.instagram)} className="group relative block overflow-hidden rounded-2xl" aria-label={`${g.alt} — view on Instagram`}>
              <Img src={g.img} alt={g.alt} width={g.width} height={g.height} sizes="(min-width: 768px) 33vw, 50vw"
                className="h-auto w-full transition-transform duration-[1.2s] ease-out group-hover:scale-105" />
              <span className="absolute inset-0 grid place-items-center bg-slate/0 text-white opacity-0 transition-all duration-500 group-hover:bg-slate/35 group-hover:opacity-100">
                <InstagramIcon className="h-8 w-8" />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
