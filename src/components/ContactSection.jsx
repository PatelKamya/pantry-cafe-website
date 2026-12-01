import { CONTACT, DIRECTIONS_URL, LINKS, ext } from '../data/site'
import { Button, Eyebrow, Heading, InstagramIcon, Tbc } from './ui'
import Sticker from './Stickers'

export default function ContactSection() {
  const details = [['Address', CONTACT.address], ['Phone', CONTACT.phone], ['Email', CONTACT.email], ['Hours', CONTACT.hours]]
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden bg-white py-24 lg:py-32">
      <Sticker name="newspaper" className="right-6 top-8 hidden w-28 rotate-[9deg] lg:block" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
        <div>
          <Eyebrow>Visit us</Eyebrow>
          <Heading id="contact-title">Come say <em>hello.</em></Heading>
          <dl className="mt-10 grid gap-6 sm:grid-cols-2">
            {details.map(([label, value]) => (
              <div key={label} className="border-t border-slate/15 pt-4">
                <dt className="text-xs uppercase tracking-widest text-slate/60">{label}</dt>
                <dd className="mt-1 text-charcoal">{value || <Tbc />}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button href={DIRECTIONS_URL}>Get Directions</Button>
            <a href={LINKS.instagram} {...ext(LINKS.instagram)} className="inline-flex min-h-12 items-center gap-2 px-2 text-sm text-slate"><InstagramIcon /> @thepantrymumbai</a>
          </div>
        </div>

        {/* Map placeholder — swap for a Google Maps <iframe loading="lazy"> once the address is confirmed */}
        <div className="tiles relative grid aspect-[4/3] place-items-center overflow-hidden rounded-3xl border border-slate/10" role="img" aria-label="Map placeholder — location coming soon">
          <Sticker name="pitcher" className="bottom-5 left-7 hidden w-24 rotate-[-8deg] sm:block" />
          <Sticker name="croissant" className="right-3 top-3 w-14 rotate-[16deg] sm:right-5 sm:top-5 sm:w-24" />
          <div className="text-center text-slate">
            <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-blue shadow-lg">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-7 w-7" aria-hidden="true"><path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z" /><circle cx="12" cy="9" r="2.5" /></svg>
            </span>
            <p className="mt-4 font-serif text-2xl">The Pantry, Mumbai</p>
            <p className="mt-1 text-xs uppercase tracking-widest text-slate/60">Map coming soon</p>
          </div>
        </div>
      </div>
    </section>
  )
}
