import { Eyebrow, Heading } from './ui'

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
    <section id="features" aria-labelledby="features-title" className="bg-pale py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <Eyebrow className="justify-center">Why choose us</Eyebrow>
          <Heading id="features-title">Little things, <em>done with care.</em></Heading>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f, i) => (
            <li key={f.title} data-reveal className="reveal rounded-2xl border border-slate/10 bg-white/55 p-7 backdrop-blur-sm transition-colors duration-500 hover:bg-white/90" style={{ transitionDelay: `${i * 0.08}s` }}>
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
