import { useState } from 'react'
import { CONTACT, LINKS, ext } from '../data/site'
import { Button, Eyebrow, Heading } from './ui'
import Sticker from './Stickers'

const todayISO = () => {
  const d = new Date()
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10)
}
const errorFor = (el) => (el.validity.valueMissing ? 'This field is required.' : el.dataset.error || el.validationMessage)
const INPUT = 'min-h-12 w-full rounded-xl border border-slate/20 bg-cream/60 px-4 py-3 text-charcoal outline-none transition-colors focus:border-slate focus:ring-2 focus:ring-blue aria-invalid:border-2 aria-invalid:border-terracotta'

function Field({ label, name, error, as: Tag = 'input', className = '', children, ...props }) {
  return (
    <div className={className}>
      <label htmlFor={name} className="mb-2 block text-sm font-medium text-slate">{label}</label>
      <Tag id={name} name={name} className={INPUT} aria-invalid={error ? true : undefined} aria-describedby={error ? `${name}-error` : undefined} {...props}>{children}</Tag>
      {error && <p id={`${name}-error`} className="mt-2 flex items-center gap-2 text-sm text-charcoal"><span className="h-1.5 w-1.5 rounded-full bg-terracotta" aria-hidden="true" />{error}</p>}
    </div>
  )
}

export default function ReservationSection() {
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState(null)

  // Re-validate a field as the guest fixes it, once it has shown an error.
  const onInput = (e) => {
    const el = e.target
    if (errors[el.name]) setErrors((prev) => ({ ...prev, [el.name]: el.validity.valid ? undefined : errorFor(el) }))
  }

  const onSubmit = (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const next = {}
    for (const el of form.elements) if (el.name && !el.validity.valid) next[el.name] = errorFor(el)
    setErrors(next)
    if (Object.keys(next).length) return form.querySelector(':invalid')?.focus()

    const d = Object.fromEntries(new FormData(form))
    const message = [
      `Table request — ${d.name}`, `Date: ${d.date} at ${d.time}`, `Guests: ${d.guests}`,
      `Phone: ${d.phone}`, `Email: ${d.email}`, d.notes && `Request: ${d.notes}`,
    ].filter(Boolean).join('\n')

    // No booking backend yet: hand the request to WhatsApp or email when configured.
    if (LINKS.whatsapp) window.open(`${LINKS.whatsapp}?text=${encodeURIComponent(message)}`, '_blank', 'noopener')
    else if (CONTACT.email) window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent('Table reservation request')}&body=${encodeURIComponent(message)}`
    setStatus(LINKS.whatsapp || CONTACT.email ? 'sent' : 'offline')
    if (LINKS.whatsapp || CONTACT.email) form.reset()
  }

  return (
    <section id="reserve" aria-labelledby="reserve-title" className="tiles relative overflow-hidden py-24 lg:py-32">
      <Sticker name="chair" className="left-[9%] top-[52%] hidden w-44 rotate-[-4deg] lg:block" />
      <p aria-hidden="true" className="absolute left-[18%] top-[47%] hidden rotate-[-6deg] font-hand text-2xl text-terracotta lg:block">your seat's waiting ♡</p>
      <Sticker name="sugar" className="left-[24%] top-[60%] hidden w-24 rotate-[10deg] lg:block" />
      <Sticker name="latte" className="right-4 top-6 hidden w-24 rotate-[18deg] md:block" />
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5 lg:pt-6">
          <Eyebrow>Reservations</Eyebrow>
          <Heading id="reserve-title">Save your <em>favourite seat.</em></Heading>
          <p data-reveal className="reveal mt-6 max-w-md bg-white/80 text-[1.05rem] leading-relaxed text-charcoal/80 lg:bg-transparent">
            Planning brunch with friends or a quiet coffee for one? Send us your details and we'll confirm your table.
          </p>
        </div>

        <form noValidate onSubmit={onSubmit} onInput={onInput} className="grid gap-5 rounded-3xl bg-white p-6 shadow-[0_30px_60px_-35px_rgb(48_75_91/0.45)] sm:grid-cols-2 sm:p-10 lg:col-span-7">
          <Field label="Full name" name="name" error={errors.name} className="sm:col-span-2" required autoComplete="name" minLength={2} />
          <Field label="Phone number" name="phone" error={errors.phone} type="tel" required autoComplete="tel" inputMode="tel"
            pattern="\+?[0-9 ]{8,16}" data-error="Please enter a valid phone number." />
          <Field label="Email address" name="email" error={errors.email} type="email" required autoComplete="email" data-error="Please enter a valid email address." />
          <Field label="Date" name="date" error={errors.date} type="date" required min={todayISO()} data-error="Please choose today or a later date." />
          <Field label="Time" name="time" error={errors.time} type="time" required />
          <Field label="Number of guests" name="guests" error={errors.guests} as="select" required defaultValue="" className="sm:col-span-2">
            <option value="" disabled>Select guests</option>
            {Array.from({ length: 10 }, (_, i) => <option key={i} value={i + 1}>{i + 1} {i ? 'guests' : 'guest'}</option>)}
            <option value="More than 10">More than 10</option>
          </Field>
          <Field label="Special request (optional)" name="notes" as="textarea" rows={4} maxLength={500} className="sm:col-span-2" />
          <div className="sm:col-span-2">
            <Button type="submit" className="w-full sm:w-auto">Request a Table</Button>
            <div aria-live="polite">
              {status === 'sent' && <p className="mt-4 text-sm text-slate">Thank you! Your request is ready to send — we'll confirm your table shortly.</p>}
              {status === 'offline' && (
                <p className="mt-4 text-sm text-slate">
                  Thanks! Online booking isn't connected yet — please{' '}
                  <a href={LINKS.instagram} {...ext(LINKS.instagram)} className="underline decoration-blue decoration-2 underline-offset-4">message us on Instagram</a> to confirm your table.
                </p>
              )}
            </div>
          </div>
        </form>
      </div>
    </section>
  )
}
