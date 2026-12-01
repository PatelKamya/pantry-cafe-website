import { Eyebrow, Heading } from './ui'
import Sticker from './Stickers'

const FEATURES = [
  { title: 'Freshly Roasted Coffee', text: 'Brewed fresh through the day, from a quick espresso to a slow cold coffee.',
    icon: 'M4 8h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM16 10h2a2 2 0 0 1 0 4h-2M8 3v2M12 3v2' },
  { title: 'Skilled Baristas', text: 'A friendly team that knows your usual and makes every cup with care.',
    icon: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0' },
  { title: 'Fresh Ingredients', text: 'Bright, colourful produce prepared every day — never a compromise.',
    icon: 'M5 19c0-8 6-14 15-14 0 9-6 15-14 15M5 19l7-7' },
  { title: 'Relaxing Atmosphere', text: 'Arched windows, tiled walls and warm wood — a space made for slowing down.',
    icon: 'M4 11V8a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v3M3 11h18v6H3zM5 17v2M19 17v2' },
]

export default function FeaturesSection() {
  return (
    <section id="features" aria-labelledby="features-title" className="relative overflow-hidden bg-pale py-24 lg:py-32">
      {/* Flat-lay props, wide screens only so they never crowd the text */}
      <div aria-hidden="true" className="pointer-events-none hidden xl:block">
        <div className="receipt absolute left-8 top-6 w-48 rotate-[-7deg] px-5 pt-5 text-slate shadow-lg">
          <p className="border-b border-dashed border-slate/30 pb-2 text-[0.6rem] font-semibold uppercase tracking-[0.3em]">Today's list</p>
          <ol className="mt-2 space-y-1 font-hand text-xl leading-snug">
            <li>1. fresh coffee ✓</li>
            <li>2. crunchy greens ✓</li>
            <li>3. warm bakes ✓</li>
            <li>4. a slow morning ✓</li>
          </ol>
        </div>
        <div className="gingham absolute right-4 top-10 grid h-44 w-44 rotate-[12deg] place-items-center rounded-sm shadow-md">
          <span className="rotate-[-12deg] rounded-sm bg-white/90 px-3 py-1 font-hand text-2xl text-terracotta">with love ♡</span>
        </div>
      </div>

      <Sticker name="moka" className="bottom-6 left-10 hidden w-24 rotate-[-6deg] xl:block" />
      <Sticker name="flower" className="bottom-10 right-14 hidden w-16 rotate-[18deg] xl:block" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <Eyebrow className="justify-center">Why choose us</Eyebrow>
          <Heading id="features-title">Little things, <em>done with care.</em></Heading>
        </div>
        <ul className="scatter grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f, i) => (
            <li key={f.title} data-reveal className="reveal relative rounded-sm bg-white/85 p-7 shadow-[0_14px_30px_-20px_rgb(48_75_91/0.5)] transition-colors duration-500 hover:bg-white" style={{ transitionDelay: `${i * 0.08}s` }}>
              <span className={`tape ${i % 2 ? 'tape-blue' : ''}`} aria-hidden="true" />
              <span className="grid h-12 w-12 place-items-center rounded-full bg-blue/50 text-slate">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6" aria-hidden="true"><path d={f.icon} /></svg>
              </span>
              <h3 className="mt-6 text-2xl">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal/70">{f.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
