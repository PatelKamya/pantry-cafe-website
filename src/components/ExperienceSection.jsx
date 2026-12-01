import { Eyebrow, Heading, Img } from './ui'
import Sticker from './Stickers'

const EXPERIENCES = [
  { title: 'Bowls, built to order', text: 'Grains, greens and good things layered fresh for every order.',
    main: ['/images/paneer-bowl.webp', 'Grilled paneer bowl being served'], inset: ['/images/salad-hands.webp', 'Salad bowl held in two hands'] },
  { title: 'Coffee, brewed with care', text: 'From the first espresso of the morning to our bottled cold coffee.',
    main: ['/images/packaging.webp', 'The Pantry bottled cold coffee'], inset: ['/images/desk-lunch.webp', 'Cold coffee and a salad bowl on a desk'] },
  { title: 'Plates worth lingering over', text: 'Brunch and lunch plates made for slow, unhurried mornings.',
    main: ['/images/three-plates.webp', 'Three brunch plates on a marble table'], inset: ['/images/tray-salad.webp', 'Grilled chicken and greens on a tray'] },
  { title: 'Fresh from the counter', text: 'Cakes, breads and sweet treats baked in-house every day.',
    main: ['/images/counter.webp', 'The Pantry bakery counter'], inset: ['/images/delivery-spread.webp', 'Cheesecake with a spread of café dishes'] },
]

export default function ExperienceSection() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="relative overflow-hidden bg-white py-24 lg:py-32">
      <Sticker name="vase" className="right-[12%] top-16 hidden w-32 rotate-[6deg] lg:block" />
      <Sticker name="cake" className="bottom-10 right-8 hidden w-28 rotate-[-8deg] xl:block" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-14 max-w-2xl">
          <Eyebrow>The Pantry experience</Eyebrow>
          <Heading id="experience-title">Made by hand, <em>served with heart.</em></Heading>
        </div>
        <ul className="grid gap-x-10 gap-y-16 md:grid-cols-2">
          {EXPERIENCES.map(({ title, text, main, inset }, i) => (
            <li key={title} className={`group ${i % 2 ? 'md:mt-20' : ''}`}>
              <div className="relative pb-8">
                <div data-reveal className="reveal-img aspect-[4/3] overflow-hidden rounded-2xl bg-ice">
                  <Img src={main[0]} alt={main[1]} sizes="(min-width: 768px) 45vw, 90vw" className="h-full w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-105" />
                </div>
                <div className="absolute bottom-0 right-5 w-[32%] overflow-hidden rounded-full border-[6px] border-white shadow-xl">
                  <Img src={inset[0]} alt={inset[1]} sizes="20vw" className="aspect-square w-full object-cover" />
                </div>
              </div>
              <div data-reveal className="reveal mt-4 max-w-sm">
                <h3 className="text-3xl">{title}</h3>
                <p className="mt-2 leading-relaxed text-charcoal/75">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
