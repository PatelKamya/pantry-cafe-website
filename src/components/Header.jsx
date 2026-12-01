import { useEffect, useState } from 'react'
import { LINKS, NAV, ext } from '../data/site'
import { Button, InstagramIcon } from './ui'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [onPage, setOnPage] = useState(false) // past the hero video, over the cream sections
  const [open, setOpen] = useState(false)

  useEffect(() => {
    // Only re-renders when a threshold is crossed, not on every scroll event.
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
      const hero = document.getElementById('home')
      setOnPage(hero ? hero.getBoundingClientRect().bottom < 80 : true)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    document.body.style.overflow = 'hidden'
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey) }
  }, [open])

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-700 ${onPage ? 'border-b border-slate/10 bg-cream/85 backdrop-blur-md' : 'border-b border-transparent'}`}>
      {/* Over the video: an edgeless scrim that fades into the footage instead of a solid bar. */}
      <div aria-hidden="true" className={`pointer-events-none absolute inset-x-0 top-0 -z-10 h-[160%] bg-gradient-to-b from-charcoal/60 via-charcoal/25 to-transparent transition-opacity duration-700 ${scrolled && !onPage ? 'opacity-100' : 'opacity-0'}`} />
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 sm:px-8" aria-label="Main">
        <a href="#home" className="shrink-0" aria-label="The Pantry café — home">
          <img src="/images/logo.png" alt="The Pantry café" width="56" height="56" className={`rounded-full transition-all duration-500 ${scrolled ? 'h-11 w-11' : 'h-14 w-14'}`} />
        </a>
        <ul className="hidden items-center gap-9 lg:flex">
          {NAV.map(([label, href]) => (
            <li key={href}><a href={href} className={`relative text-sm transition-colors duration-500 after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-500 hover:after:scale-x-100 ${onPage ? 'text-slate' : 'text-white'}`}>{label}</a></li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <div className="hidden sm:block"><Button href="#reserve" variant={onPage ? 'solid' : 'light'} className="!px-5">Reserve a Table</Button></div>
          <button onClick={() => setOpen(true)} className={`grid h-11 w-11 place-items-center rounded-full transition-colors duration-500 lg:hidden ${onPage ? 'text-slate' : 'text-white'}`} aria-label="Open menu" aria-expanded={open} aria-controls="mobile-menu">
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true"><path d="M4 8h16M4 16h16" /></svg>
          </button>
        </div>
      </nav>

      {/* Mobile slide-in panel */}
      <div className={`fixed inset-0 z-50 lg:hidden ${open ? '' : 'pointer-events-none'}`} aria-hidden={!open}>
        <div onClick={() => setOpen(false)} className={`absolute inset-0 bg-slate/30 backdrop-blur-sm transition-opacity duration-500 ${open ? 'opacity-100' : 'opacity-0'}`} />
        <div id="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu"
          className={`tiles absolute right-0 top-0 flex h-full w-[86%] max-w-sm flex-col overflow-y-auto px-8 pb-10 pt-6 transition-[transform,visibility] duration-500 ${open ? 'translate-x-0 shadow-2xl' : 'invisible translate-x-full'}`}>
          <button onClick={() => setOpen(false)} className="ml-auto grid h-11 w-11 place-items-center rounded-full bg-white text-slate" aria-label="Close menu">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
          <ul className="mt-10 space-y-5">
            {NAV.map(([label, href]) => (
              <li key={href}><a href={href} onClick={() => setOpen(false)} className="font-serif text-4xl text-slate">{label}</a></li>
            ))}
          </ul>
          <div className="mt-auto space-y-4 pt-10">
            <Button href="#reserve" onClick={() => setOpen(false)} className="w-full">Reserve a Table</Button>
            <a href={LINKS.instagram} {...ext(LINKS.instagram)} className="flex min-h-11 items-center justify-center gap-2 text-sm text-slate"><InstagramIcon /> @thepantrymumbai</a>
          </div>
        </div>
      </div>
    </header>
  )
}
