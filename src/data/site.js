// Everything the café needs to confirm lives here.
// Empty string = not yet verified; the UI shows a "to be confirmed" state instead of inventing details.

export const LINKS = {
  instagram: 'https://www.instagram.com/thepantrymumbai/',
  facebook: '', // TODO: Facebook page URL
  whatsapp: '', // TODO: e.g. 'https://wa.me/9198XXXXXXXX' — also used to send reservation requests
  order: '', // TODO: official ordering URL (Swiggy / Zomato / own site)
  menu: '', // TODO: full menu URL or PDF
}

export const CONTACT = {
  address: '', // TODO: verified address
  phone: '',
  email: '', // used for reservation requests when WhatsApp isn't set
  hours: '',
}

export const DIRECTIONS_URL = 'https://www.google.com/maps/search/?api=1&query=The+Pantry+Mumbai'

export const NAV = [
  ['Home', '#home'],
  ['Menu', '#menu'],
  ['About', '#about'],
  ['Gallery', '#gallery'],
  ['Contact', '#contact'],
]

export const menuHref = LINKS.menu || '#menu'

/** External links open in a new tab. */
export const ext = (href) => (href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})
