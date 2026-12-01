import { useEffect, useRef, useState } from 'react'
import { getRangeProgress, useScrollVideo } from '../hooks/useScrollVideo'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { menuHref } from '../data/site'
import { Button } from './ui'

// Each stage's visibility as scroll progress: [fadeInStart, fadeInEnd, fadeOutStart, fadeOutEnd].
// Gaps between ranges guarantee one stage has faded out before the next appears.
// `align` keeps text clear of the sandwich: top/bottom on mobile, left/right third on desktop.
const STAGES = [
  { range: [-1, 0, 0.08, 0.2], align: 'items-start pt-28 lg:items-center lg:pt-0 justify-start' },
  {
    range: [0.22, 0.28, 0.42, 0.48], align: 'items-end pb-16 lg:items-center lg:pb-0 justify-end',
    heading: 'Crafted With Precision',
    text: 'From freshly ground beans to perfectly balanced espresso, every cup is prepared with care.',
  },
  {
    range: [0.5, 0.55, 0.67, 0.72], align: 'items-end pb-16 lg:items-center lg:pb-0 justify-start',
    heading: 'More Than Coffee',
    text: 'A warm, immersive space for conversations, creativity and quiet moments.',
  },
  {
    range: [0.75, 0.8, 2, 2], align: 'items-start pt-28 lg:items-center lg:pt-0 justify-end',
    heading: 'Find Your Favourite',
    text: 'Explore signature coffees, matcha drinks, refreshing coolers, fresh pastries and comforting café meals.',
    cta: true,
  },
]
const END_FADE = [0.9, 1] // video dims and the next section's colour rises in

// Weak devices / data-saver: skip scrubbing and loop the video instead.
const isLowPower = () => {
  const n = navigator
  return Boolean(n.connection?.saveData) || n.deviceMemory <= 2 || n.hardwareConcurrency <= 2
}

export default function ScrollVideoHero() {
  const containerRef = useRef(null)
  const videoRef = useRef(null)
  const stageRefs = useRef([])
  const endFadeRef = useRef(null)
  const reducedMotion = useReducedMotion()
  const [lowPower] = useState(isLowPower)
  const [mobile] = useState(() => window.matchMedia('(max-width: 767px)').matches)
  const scrub = !reducedMotion && !lowPower
  const autoLoop = lowPower && !reducedMotion

  // Runs every eased frame — writes styles directly, no React state.
  const onFrame = (p) => {
    const shift = window.innerWidth < 768 ? 12 : 28
    STAGES.forEach(({ range: [a, b, c, d] }, i) => {
      const el = stageRefs.current[i]
      const enter = getRangeProgress(p, a, b)
      const exit = getRangeProgress(p, c, d)
      const opacity = enter * (1 - exit)
      el.style.opacity = opacity
      el.style.visibility = opacity < 0.01 ? 'hidden' : 'visible' // hidden stages leave the tab order
      if (reducedMotion) {
        el.style.transform = ''
        el.style.filter = ''
      } else {
        el.style.transform = `translate3d(0, ${(1 - enter - exit) * shift}px, 0)`
        el.style.filter = opacity > 0.98 ? 'none' : `blur(${(1 - opacity) * 6}px)`
      }
    })
    const end = getRangeProgress(p, ...END_FADE)
    endFadeRef.current.style.opacity = end
    videoRef.current.style.opacity = 1 - end * 0.3
  }

  useScrollVideo({ containerRef, videoRef, onFrame, scrub, ease: reducedMotion ? 1 : 0.12 })

  useEffect(() => {
    const video = videoRef.current
    if (autoLoop) video.play().catch(() => {})
    else if (!scrub) {
      video.pause()
      if (video.currentTime) video.currentTime = 0 // reduced motion: hold the first frame
    }
  }, [autoLoop, scrub])

  return (
    <section id="home" ref={containerRef} aria-label="Welcome" className="relative h-[300vh] bg-charcoal md:h-[450vh]">
      <div className="sticky top-0 h-dvh overflow-hidden">
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover"
          muted
          playsInline
          loop={autoLoop}
          preload={scrub || autoLoop ? 'auto' : 'metadata'}
          poster={mobile ? '/images/cafe-video-poster-mobile.webp' : '/images/cafe-video-poster.webp'}
          aria-label="Cinematic animation of a sandwich assembling layer by layer"
        >
          {/* Phones get the all-keyframe MP4 first: every seek is instant, no VP9 inter-frame decode. */}
          {!mobile && <source src="/videos/cafe-hero.webm" type="video/webm" />}
          <source src="/videos/cafe-hero.mp4" type="video/mp4" />
        </video>
        <div className="hero-shade absolute inset-0" aria-hidden="true" />
        <div ref={endFadeRef} className="hero-end absolute inset-0 opacity-0" aria-hidden="true" />

        {STAGES.map((stage, i) => (
          <div
            key={i}
            ref={(el) => { stageRefs.current[i] = el }}
            className={`pointer-events-none absolute inset-0 ${i ? 'invisible opacity-0' : ''}`}
          >
            <div className={`mx-auto flex h-full max-w-7xl px-5 sm:px-8 lg:px-[5vw] ${stage.align}`}>
              {i === 0 ? <Intro /> : (
                <div className="hero-card pointer-events-auto w-full max-w-sm rounded-3xl p-6 text-white sm:p-8">
                  <h2 className="text-[clamp(2rem,3.4vw,2.9rem)] text-white">{stage.heading}</h2>
                  <p className="mt-3 leading-relaxed text-white/85">{stage.text}</p>
                  {stage.cta && <Button href={menuHref} variant="light" className="mt-6">View Full Menu</Button>}
                </div>
              )}
            </div>
            {i === 0 && (
              <div className="absolute inset-x-0 bottom-8 flex flex-col items-center gap-3 text-white/80" aria-hidden="true">
                <span className="text-[0.65rem] uppercase tracking-[0.3em]">Scroll to experience</span>
                <span className="h-10 w-px overflow-hidden bg-white/20"><span className="scroll-cue block h-full w-full bg-white" /></span>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}

function Intro() {
  return (
    <div className="hero-scrim pointer-events-auto max-w-xl text-white lg:max-w-[min(34vw,34rem)]">
      <p className="mb-5 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.3em] text-blue">
        <span className="h-px w-8 bg-current" />Welcome to The Pantry
      </p>
      <h1 className="text-[clamp(2.6rem,5.6vw,5rem)] leading-[0.98] text-white">Where Every Cup Becomes an Experience</h1>
      <p className="mt-6 max-w-md text-base leading-relaxed text-white/85 sm:text-lg">
        Discover handcrafted coffee, fresh flavours and a warm space created for slow mornings, meaningful conversations and unforgettable moments.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button href="#menu" variant="light">Explore Our Menu</Button>
        <Button href="#reserve" variant="ghost">Reserve a Table</Button>
      </div>
    </div>
  )
}
