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

// Portrait (taller than wide) gets the vertical cut; landscape gets the horizontal video.
const PORTRAIT = '(orientation: portrait)'
// Portrait scrubbing draws pre-extracted frames to a canvas: no video decode or seek, so no lag.
// Regenerate with the ffmpeg commands in README.md if the vertical video changes.
const FRAME_COUNT = 94
const frameSrc = (i) => `/frames/portrait/${String(i).padStart(3, '0')}.webp`
const POSTER = { portrait: '/images/cafe-video-poster-mobile.webp', landscape: '/images/cafe-video-poster.webp' }

export default function ScrollVideoHero() {
  const [portrait, setPortrait] = useState(() => window.matchMedia(PORTRAIT).matches)
  useEffect(() => {
    const mq = window.matchMedia(PORTRAIT)
    const onChange = () => setPortrait(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])
  // Remount on rotation so the scroll hook binds to the new media element.
  return <Hero key={portrait ? 'portrait' : 'landscape'} portrait={portrait} />
}

/** Draws `img` scaled to cover the canvas (like object-fit: cover). */
function paintCover(ctx, img, alpha) {
  if (!img?.complete || !img.naturalWidth) return
  const { width: w, height: h } = ctx.canvas
  const s = Math.max(w / img.naturalWidth, h / img.naturalHeight)
  const dw = img.naturalWidth * s
  const dh = img.naturalHeight * s
  ctx.globalAlpha = alpha
  ctx.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh)
}

function Hero({ portrait }) {
  const containerRef = useRef(null)
  const videoRef = useRef(null)
  const canvasRef = useRef(null)
  const framesRef = useRef([])
  const lastProgress = useRef(0)
  const stageRefs = useRef([])
  const endFadeRef = useRef(null)
  const reducedMotion = useReducedMotion()
  const [lowPower] = useState(isLowPower)
  const [touch] = useState(() => window.matchMedia('(pointer: coarse)').matches)
  const scrub = !reducedMotion && !lowPower
  const autoLoop = lowPower && !reducedMotion
  const frames = portrait && scrub // canvas sequence instead of <video>

  // Blends the two nearest frames so 94 frames read as continuous motion.
  const drawFrames = (p) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const w = Math.round(canvas.clientWidth * dpr)
    const h = Math.round(canvas.clientHeight * dpr)
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h }
    const f = p * (FRAME_COUNT - 1)
    const i = Math.floor(f)
    const ctx = canvas.getContext('2d')
    paintCover(ctx, framesRef.current[i], 1)
    if (f - i > 0.01) paintCover(ctx, framesRef.current[i + 1], f - i)
  }

  useEffect(() => {
    if (!frames) return
    const imgs = Array.from({ length: FRAME_COUNT }, (_, i) => {
      const img = new Image()
      img.decoding = 'async'
      // Repaint if the frame now on screen just arrived.
      img.onload = () => {
        if (Math.abs(i - lastProgress.current * (FRAME_COUNT - 1)) < 1.5) drawFrames(lastProgress.current)
      }
      img.src = frameSrc(i)
      return img
    })
    framesRef.current = imgs
    return () => imgs.forEach((img) => { img.onload = null })
  }, [frames]) // eslint-disable-line react-hooks/exhaustive-deps

  // Runs every eased frame — writes styles directly, no React state.
  const onFrame = (p) => {
    lastProgress.current = p
    if (frames) drawFrames(p)
    const small = window.innerWidth < 768
    const shift = small ? 12 : 28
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
        // Animated blur re-rasterises the text every frame; too costly on phones.
        el.style.filter = small || opacity > 0.98 ? 'none' : `blur(${(1 - opacity) * 6}px)`
      }
    })
    const end = getRangeProgress(p, ...END_FADE)
    endFadeRef.current.style.opacity = end
    ;(canvasRef.current || videoRef.current).style.opacity = 1 - end * 0.3
  }

  useScrollVideo({ containerRef, videoRef, onFrame, scrub: scrub && !frames, ease: reducedMotion ? 1 : 0.12 })

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    if (autoLoop) video.play().catch(() => {})
    else if (!scrub) {
      video.pause()
      if (video.currentTime) video.currentTime = 0 // reduced motion: hold the first frame
    }
  }, [autoLoop, scrub])

  return (
    <section id="home" ref={containerRef} aria-label="Welcome" className="relative h-[300vh] bg-charcoal md:h-[450vh]">
      <div className="sticky top-0 h-dvh overflow-hidden">
        {frames ? (
          <canvas
            ref={canvasRef}
            className="absolute inset-0 h-full w-full bg-cover bg-center"
            style={{ backgroundImage: `url(${POSTER.portrait})` }}
            role="img"
            aria-label="Cinematic animation of a sandwich assembling layer by layer"
          />
        ) : (
          <video
            ref={videoRef}
            className="absolute inset-0 h-full w-full object-cover"
            muted
            playsInline
            loop={autoLoop}
            preload={scrub || autoLoop ? 'auto' : 'metadata'}
            poster={portrait ? POSTER.portrait : POSTER.landscape}
            aria-label="Cinematic animation of a sandwich assembling layer by layer"
          >
            {portrait ? (
              <source src="/videos/cafe-hero-portrait.mp4" type="video/mp4" />
            ) : (
              <>
                {/* Touch devices get the all-keyframe MP4 first: every seek is instant, no VP9 inter-frame decode. */}
                {!touch && <source src="/videos/cafe-hero.webm" type="video/webm" />}
                <source src="/videos/cafe-hero.mp4" type="video/mp4" />
              </>
            )}
          </video>
        )}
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
