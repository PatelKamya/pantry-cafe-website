import { useRef } from 'react'
import { TESTIMONIALS } from '../data/testimonials'
import { Arrow, Eyebrow, Heading } from './ui'
import Sticker from './Stickers'

function Stars({ rating }) {
  return (
    <p className="flex gap-1 text-slate" role="img" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <svg key={n} viewBox="0 0 24 24" className={`h-4 w-4 ${n <= rating ? 'fill-current' : 'fill-slate/20'}`} aria-hidden="true">
          <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />
        </svg>
      ))}
    </p>
  )
}

export default function TestimonialsSection() {
  const list = useRef(null)
  const scroll = (dir) => {
    const card = list.current.firstElementChild
    list.current.scrollBy({ left: dir * (card.offsetWidth + 20), behavior: 'smooth' })
  }

  return (
    <section aria-labelledby="testimonials-title" className="relative overflow-hidden bg-blue py-24 lg:py-32">
      <Sticker name="latte" className="right-[28%] top-12 hidden w-24 rotate-[-12deg] md:block" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Eyebrow>Kind words</Eyebrow>
            <Heading id="testimonials-title">Loved by <em>our regulars.</em></Heading>
          </div>
          <div className="flex gap-3">
            <button onClick={() => scroll(-1)} className="grid h-12 w-12 place-items-center rounded-full border border-slate/30 text-slate transition-colors hover:bg-white" aria-label="Previous reviews"><Arrow className="rotate-180" /></button>
            <button onClick={() => scroll(1)} className="grid h-12 w-12 place-items-center rounded-full border border-slate/30 text-slate transition-colors hover:bg-white" aria-label="Next reviews"><Arrow /></button>
          </div>
        </div>
        {/* py padding leaves room for the tape and tilt inside the scroll clip */}
        <ul ref={list} className="scatter -mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-5 pb-6 pt-6 [scrollbar-width:none] sm:mx-0 sm:px-2">
          {TESTIMONIALS.map((t, i) => (
            <li key={i} className="relative w-[85%] shrink-0 snap-start sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-14px)]">
              <span className={`tape ${i % 2 ? 'tape-blue' : ''}`} aria-hidden="true" />
              <figure className="flex h-full flex-col rounded-sm bg-white p-7 shadow-[0_14px_30px_-20px_rgb(48_75_91/0.6)]">
                <div className="flex items-center justify-between gap-3">
                  <Stars rating={t.rating} />
                  {t.sample && <span className="rounded-full bg-pale px-3 py-1 text-[0.6rem] uppercase tracking-widest text-slate/70">Sample review</span>}
                </div>
                <blockquote className="mt-5 flex-1 font-serif text-2xl leading-snug text-slate">“{t.text}”</blockquote>
                <figcaption className="mt-6 flex items-center gap-3 text-sm text-charcoal/80">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-oat font-serif text-lg text-slate" aria-hidden="true">{t.name[0]}</span>
                  {t.name}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
