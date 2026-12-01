import { useState } from 'react'
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/menuItems'
import { menuHref } from '../data/site'
import { Button, Eyebrow, Heading, Img } from './ui'
import Sticker from './Stickers'

// Card corner spots, alternated: top-right corner, or the right edge just above the photo/text seam (clear of the price)
const CARD_STICKER_SPOTS = ['-right-3 -top-7 rotate-[12deg]', '-right-3 top-[calc(75cqw-4.5rem)] rotate-[-10deg]']

export default function MenuSection() {
  const [active, setActive] = useState('All')
  const items = active === 'All' ? MENU_ITEMS : MENU_ITEMS.filter((item) => item.category === active)

  return (
    // Negative margin + rounded top: the section slides up over the hero's final frames.
    <section id="menu" aria-labelledby="menu-title"
      className="stripes relative z-10 -mt-[20vh] rounded-t-[2.5rem] pb-24 pt-20 shadow-[0_-40px_80px_-40px_rgb(51_58_56/0.45)] lg:rounded-t-[3.5rem] lg:pb-32 lg:pt-28">
      <Sticker name="croissant" className="right-4 -top-10 hidden w-28 rotate-[14deg] md:block lg:right-10 lg:w-36" />
      {/* Side-gutter stickers only appear once the gutter beside the cards is wide enough to hold them */}
      <Sticker name="flower" className="bottom-16 left-4 hidden w-16 rotate-[-12deg] min-[1400px]:block" />
      <Sticker name="cake" className="bottom-24 right-4 hidden w-20 rotate-[10deg] min-[1400px]:block" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="relative">
            <Eyebrow>Signature menu</Eyebrow>
            <Heading id="menu-title">Something good for <em>every</em> craving.</Heading>
            {/* Handwritten margin notes, like a recipe card */}
            <div aria-hidden="true" className="pointer-events-none hidden font-hand text-terracotta lg:block">
              <span className="absolute -top-6 left-56 rotate-[-6deg] text-2xl">made fresh</span>
              <span className="absolute -right-24 top-10 rotate-[8deg] text-2xl">daily!</span>
              <span className="absolute -bottom-10 right-4 rotate-[-3deg] text-2xl">good mood ♡</span>
              <svg viewBox="0 0 60 40" className="absolute -right-16 top-20 h-8 w-12 text-terracotta" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M55 5C40 10 20 18 8 32M8 32l2-11M8 32l11-2" />
              </svg>
            </div>
          </div>
          <Button href={menuHref} variant="outline" className="self-start md:self-auto">View Full Menu</Button>
        </div>

        <div role="group" aria-label="Filter menu by category" className="-mx-5 mb-10 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
          {MENU_CATEGORIES.map((category) => (
            <button key={category} onClick={() => setActive(category)} aria-pressed={active === category}
              className={`min-h-11 shrink-0 rounded-full border px-5 text-sm transition-colors duration-300 ${active === category ? 'border-slate bg-slate text-white' : 'border-slate/20 text-slate hover:border-slate/60'}`}>
              {category}
            </button>
          ))}
        </div>

        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-live="polite">
          {items.map((item, i) => (
            // @container lets the sticker find the photo/text seam: the 4:3 photo ends at 75cqw
            <li key={item.name} className="@container relative">
              <MenuCard item={item} />
              {item.sticker && <Sticker name={item.sticker} className={`w-20 sm:w-24 ${CARD_STICKER_SPOTS[i % 2]}`} />}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function MenuCard({ item }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-[0_24px_50px_-28px_rgb(48_75_91/0.45)]">
      <div className="relative aspect-[4/3] overflow-hidden bg-ice">
        <Img src={item.img} alt={item.alt} style={item.pos && { objectPosition: item.pos }}
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
          className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105" />
        {item.diet && <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[0.65rem] font-medium uppercase tracking-widest text-slate">{item.diet}</span>}
        {item.placeholder && <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-[0.6rem] uppercase tracking-widest text-slate">Placeholder image</span>}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="text-2xl">{item.name}</h3>
          <p className="shrink-0 font-medium text-slate">{item.price || <span className="text-xs font-normal uppercase tracking-widest text-slate/60">Price TBC</span>}</p>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-charcoal/70">{item.text}</p>
      </div>
    </article>
  )
}
