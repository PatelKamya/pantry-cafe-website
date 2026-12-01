import { Button, Eyebrow, Img } from './ui'
import Sticker from './Stickers'

const HEADLINE = [['More', 'than', 'food.'], ["It's", 'a', 'feeling.']]

const PILLARS = [
  { title: 'Thoughtful sourcing', text: 'Bright, seasonal produce and good coffee, chosen for flavour and prepared fresh every day.' },
  { title: 'Our philosophy', text: "Food that's good for you shouldn't feel like a compromise — so we keep it fresh, colourful and generous." },
]

function SpinningBadge() {
  return (
    <div className="absolute -left-2 top-6 z-10 grid h-28 w-28 place-items-center rounded-full bg-cream shadow-[0_18px_40px_-18px_rgb(48_75_91/0.5)] sm:h-36 sm:w-36 lg:-left-8" aria-hidden="true">
      <svg viewBox="0 0 120 120" className="spin-slow absolute inset-0 h-full w-full text-slate">
        <defs><path id="badge-ring" d="M60 60m-45 0a45 45 0 1 1 90 0a45 45 0 1 1-90 0" /></defs>
        <text className="fill-current text-[9.5px] font-medium uppercase tracking-[0.2em]">
          <textPath href="#badge-ring" textLength="280" lengthAdjust="spacing">Freshly made · daily · good food · good mood ·</textPath>
        </text>
      </svg>
      <img src="/images/logo.png" alt="" className="h-14 w-14 rounded-full sm:h-[4.5rem] sm:w-[4.5rem]" />
    </div>
  )
}

export default function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-title" className="tiles relative overflow-hidden py-24 lg:py-36">
      {/* soft colour wash so the tiles fade toward the text */}
      <div className="pointer-events-none absolute inset-y-0 right-0 w-full bg-gradient-to-l from-white via-white/85 to-transparent lg:w-3/5" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
        {/* Photo collage: arch drifts inside its frame, counter photo rises faster — gentle depth on scroll */}
        <div className="relative pb-16 lg:col-span-6 lg:pb-24">
          <figure data-reveal className="reveal-img arch relative ml-6 aspect-[4/5] w-[82%] bg-ice shadow-[0_40px_80px_-40px_rgb(48_75_91/0.55)] sm:ml-10 sm:w-[72%]">
            <Img src="/images/storefront.webp" alt="The Pantry's heritage corner storefront with arched windows and awnings" sizes="(min-width: 1024px) 36vw, 80vw"
              className="parallax-img h-full w-full object-cover" />
          </figure>
          <figure data-reveal className="reveal-img parallax-up absolute bottom-0 right-0 w-[50%] rounded-2xl border-[6px] border-white bg-white shadow-xl" style={{ transitionDelay: '0.3s' }}>
            <Img src="/images/counter.webp" alt="Inside The Pantry: the counter, vintage chalkboard signs and chevron tiles" sizes="(min-width: 1024px) 24vw, 50vw"
              className="aspect-[4/3] w-full rounded-xl object-cover" />
          </figure>
          <SpinningBadge />
          <Sticker name="chalkboard" className="bottom-0 left-0 hidden w-28 rotate-[-8deg] sm:block lg:w-36" />
          <p data-reveal className="reveal absolute bottom-[38%] right-[44%] rotate-[-6deg] drop-shadow-[0_6px_8px_rgb(48_75_91/0.3)]" style={{ transitionDelay: '0.6s' }}>
            {/* string loops off the tag's hole */}
            <svg viewBox="0 0 40 30" className="absolute -left-7 -top-4 h-8 w-10 text-taupe" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true"><path d="M38 22C20 26 4 18 6 8s16-6 14 4" /></svg>
            <span className="tag">
              <span className="block font-hand text-lg leading-none text-slate">Made with love in</span>
              <span className="block text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-slate sm:text-[0.65rem]">Mumbai</span>
            </span>
          </p>
        </div>

        <div className="lg:col-span-6 lg:pl-8">
          <Eyebrow>Our story</Eyebrow>
          <h2 id="about-title" data-reveal className="reveal-words text-[clamp(2.6rem,5.2vw,4.4rem)] leading-[1.02]">
            {HEADLINE.map((words, line) => {
              const Line = line ? 'em' : 'span'
              return (
                <Line key={line} className="relative block w-fit">
                  {words.map((word, i) => (
                    <span key={word}><span className="word"><span style={{ '--i': line * HEADLINE[0].length + i }}>{word}</span></span>{' '}</span>
                  ))}
                  {line === 1 && (
                    <svg viewBox="0 0 300 20" preserveAspectRatio="none" className="draw absolute -bottom-3 left-0 h-4 w-[92%] text-terracotta" aria-hidden="true">
                      <path d="M3 14C55 5 105 17 158 10S258 3 297 11" pathLength="1" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                    </svg>
                  )}
                </Line>
              )
            })}
          </h2>

          <p data-reveal className="reveal mt-10 max-w-xl text-[1.08rem] leading-relaxed text-charcoal/80">
            Arched windows, white tiled walls, pastel details and warm wooden tables — The Pantry was always meant to feel like the neighbourhood café you'd stumble upon on a quiet European street.
          </p>

          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {PILLARS.map((p, i) => (
              <li key={p.title} data-reveal style={{ transitionDelay: `${0.15 + i * 0.12}s` }}
                className="reveal group relative overflow-hidden rounded-2xl border border-slate/10 bg-white/75 p-6 backdrop-blur-sm transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-[0_24px_50px_-30px_rgb(48_75_91/0.5)]">
                {/* top rule sweeps across on hover */}
                <span className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-blue transition-transform duration-700 group-hover:scale-x-100" aria-hidden="true" />
                <span className="font-serif text-4xl italic leading-none text-blue">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-4 text-2xl">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/70">{p.text}</p>
              </li>
            ))}
          </ul>

          {/* Taped-up handwritten note */}
          <blockquote data-reveal className="reveal relative mt-14 max-w-lg rotate-[-1.5deg] bg-white px-8 pb-6 pt-8 font-hand text-[1.9rem] leading-tight text-slate shadow-[0_18px_40px_-22px_rgb(48_75_91/0.55)] sm:text-[2.2rem]">
            <span className="tape tape-blue" aria-hidden="true" />
            <Sticker name="latte" className="-bottom-10 right-0 w-20 rotate-[10deg] sm:w-24" />
            If you're in a hurry, relax. Time is your friend when you're at the Pantry.
            <footer className="mt-4 flex items-center gap-3 font-sans text-xs uppercase tracking-[0.25em] text-slate/60">
              <span className="h-px w-8 bg-terracotta" />from our café wall
            </footer>
          </blockquote>

          <Button href="#features" variant="outline" className="mt-10">Learn More</Button>
        </div>
      </div>
    </section>
  )
}
