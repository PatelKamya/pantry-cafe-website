import { CONTACT, LINKS, NAV, menuHref, ext } from '../data/site'
import { FacebookIcon, InstagramIcon, Tbc, WhatsAppIcon } from './ui'
import Sticker from './Stickers'

const YEAR = new Date().getFullYear()
const SOCIALS = [
  { label: 'Instagram', href: LINKS.instagram, Icon: InstagramIcon, hover: 'hover:bg-[linear-gradient(45deg,#feda75,#fa7e1e,#d62976,#962fbf,#4f5bd5)] focus-visible:bg-[linear-gradient(45deg,#feda75,#fa7e1e,#d62976,#962fbf,#4f5bd5)]' },
  { label: 'Facebook', href: LINKS.facebook, Icon: FacebookIcon, hover: 'hover:bg-[#1877F2] focus-visible:bg-[#1877F2]' },
  { label: 'WhatsApp', href: LINKS.whatsapp, Icon: WhatsAppIcon, hover: 'hover:bg-[#25D366] focus-visible:bg-[#25D366]' },
]

function FooterHeading({ children }) {
  return <h2 className="mb-5 font-sans text-xs font-medium uppercase tracking-[0.25em] text-blue">{children}</h2>
}

export default function Footer() {
  return (
    <footer className="relative bg-slate text-white/75">
      <Sticker name="moka" className="-top-12 right-[10%] w-20 rotate-[8deg] sm:w-24" />
      <Sticker name="flower" className="-top-8 right-[calc(10%+5.5rem)] hidden w-14 rotate-[-16deg] sm:block" />
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <img src="/images/logo.png" alt="The Pantry café" width="80" height="80" loading="lazy" className="h-20 w-20 rounded-full" />
          <p className="mt-6 max-w-xs leading-relaxed">A neighbourhood café in Mumbai serving fresh, wholesome, feel-good food — a little freshness, served daily.</p>
          <ul className="mt-6 flex gap-3">
            {SOCIALS.map(({ label, href, Icon, hover }) => {
              const cls = `grid h-11 w-11 place-items-center rounded-full border border-white/20 text-white transition-colors duration-300 hover:border-transparent ${hover}`
              return (
                <li key={label}>
                  {href
                    ? <a href={href} {...ext(href)} className={cls} aria-label={label}><Icon /></a>
                    : <span className={cls} role="img" aria-label={`${label} (coming soon)`} title="Coming soon"><Icon /></span>}
                </li>
              )
            })}
          </ul>
        </div>
        <nav className="lg:col-span-2" aria-label="Footer">
          <FooterHeading>Explore</FooterHeading>
          <ul className="space-y-3">
            {NAV.map(([label, href]) => <li key={href}><a href={href} className="transition-colors hover:text-white">{label}</a></li>)}
            <li><a href={menuHref} {...ext(menuHref)} className="transition-colors hover:text-white">Full Menu</a></li>
            <li><a href="#reserve" className="transition-colors hover:text-white">Reserve a Table</a></li>
          </ul>
        </nav>
        <div className="lg:col-span-3">
          <FooterHeading>Opening hours</FooterHeading>
          <p className="text-white">{CONTACT.hours || <Tbc />}</p>
        </div>
        <div className="lg:col-span-3">
          <FooterHeading>Contact</FooterHeading>
          <ul className="space-y-3 text-white">
            <li>{CONTACT.address || <Tbc />}</li>
            <li>{CONTACT.phone ? <a href={`tel:${CONTACT.phone.replace(/\s/g, '')}`} className="hover:text-blue">{CONTACT.phone}</a> : <Tbc />}</li>
            <li>{CONTACT.email ? <a href={`mailto:${CONTACT.email}`} className="hover:text-blue">{CONTACT.email}</a> : <Tbc />}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-7xl px-5 py-6 text-xs text-white/50 sm:px-8">© {YEAR} The Pantry Mumbai. All rights reserved.</p>
      </div>
    </footer>
  )
}
