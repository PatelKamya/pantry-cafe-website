// Small shared building blocks used across sections.

import { ext } from '../data/site'

export function Tbc() {
  return <span className="italic opacity-60">To be confirmed</span>
}

export function Arrow({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={`h-4 w-4 ${className}`} aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

export function InstagramIcon({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
    </svg>
  )
}

export function FacebookIcon({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H8v3h2.5V21z" />
    </svg>
  )
}

export function WhatsAppIcon({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M3.5 20.5l1.3-4.3A8.5 8.5 0 1 1 8 19.3z" />
      <path d="M9 8.5c0 3.3 3.2 6.5 6.5 6.5l.9-1.5-2-1-1 1c-1-.5-2-1.5-2.4-2.4l1-1-1-2z" fill="currentColor" stroke="none" />
    </svg>
  )
}

const BUTTON_STYLES = {
  solid: 'bg-slate text-white hover:bg-charcoal',
  outline: 'border border-slate/40 text-slate hover:bg-white hover:border-white',
  light: 'bg-white text-slate hover:bg-cream',
  ghost: 'border border-white/60 text-white hover:bg-white hover:text-slate',
}
const BUTTON_BASE = 'group inline-flex min-h-12 items-center justify-center gap-3 rounded-full px-7 py-3 text-sm font-medium tracking-wide transition-colors duration-500'

export function Button({ href, children, variant = 'solid', className = '', ...rest }) {
  const cls = `${BUTTON_BASE} ${BUTTON_STYLES[variant]} ${className}`
  const content = <>{children}<Arrow className="transition-transform duration-500 group-hover:translate-x-1" /></>
  if (!href) return <button className={cls} {...rest}>{content}</button>
  return <a href={href} {...ext(href)} className={cls} {...rest}>{content}</a>
}

export function Eyebrow({ children, className = '' }) {
  return <p className={`mb-5 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.25em] text-slate/70 ${className}`}><span className="h-px w-8 bg-current" />{children}</p>
}

export function Heading({ children, className = '', ...rest }) {
  return <h2 data-reveal className={`reveal text-[clamp(2.4rem,5vw,3.75rem)] leading-[1.02] ${className}`} {...rest}>{children}</h2>
}

/** Lazy, responsive image: every /images/x.webp has an x-480.webp sibling for small screens. */
export function Img({ src, sizes = '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw', ...rest }) {
  return <img src={src} srcSet={`${src.replace(/\.webp$/, '-480.webp')} 480w, ${src} 800w`} sizes={sizes} loading="lazy" decoding="async" {...rest} />
}
