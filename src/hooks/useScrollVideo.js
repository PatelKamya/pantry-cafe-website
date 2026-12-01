import { useLayoutEffect, useRef } from 'react'

const clamp01 = (n) => Math.min(Math.max(n, 0), 1)

/** 0 before `start`, 1 after `end`, linear in between. */
export function getRangeProgress(progress, start, end) {
  return clamp01((progress - start) / (end - start))
}

/**
 * Links scroll position through `containerRef` to `videoRef`'s playback time.
 *
 * Scroll events only record a target progress. A requestAnimationFrame loop eases the
 * current progress toward it (`current += (target - current) * ease`) and stops once
 * settled, so nothing runs while the page is idle and React never re-renders.
 * `onFrame(progress)` is called on every eased frame to drive overlay styles.
 *
 * With `scrub: false` the video is left alone (reduced motion / low-power fallback),
 * but `onFrame` still runs so the overlay content keeps following the scroll.
 * `videoRef` may point at nothing (e.g. a canvas frame sequence drawn from `onFrame`).
 */
export function useScrollVideo({ containerRef, videoRef, onFrame, scrub = true, ease = 0.12 }) {
  const onFrameRef = useRef(onFrame)
  useLayoutEffect(() => { onFrameRef.current = onFrame })

  useLayoutEffect(() => {
    const container = containerRef.current
    const video = videoRef.current
    let distance = 1
    let target = 0
    let current = 0
    let raf = 0
    let resizeTimer = 0

    const measure = () => { distance = Math.max(container.offsetHeight - window.innerHeight, 1) }
    const readTarget = () => clamp01(-container.getBoundingClientRect().top / distance)

    const tick = () => {
      current += (target - current) * ease
      if (Math.abs(target - current) < 0.0005) current = target
      onFrameRef.current(current)

      // duration is NaN until metadata loads; the loadedmetadata listener re-runs this.
      // Never queue a seek on top of a pending one: phones decode slower than rAF, and stacked
      // seeks cancel each other so no frame ever paints. The 'seeked' listener catches up.
      if (scrub && Number.isFinite(video.duration) && !video.seeking) {
        // Stop just short of the end: some browsers paint a blank frame at exactly `duration`.
        const time = current * Math.max(video.duration - 0.05, 0)
        // Skip sub-frame seeks (~30fps): each one is a full decode for an identical picture.
        if (Math.abs(video.currentTime - time) > 0.03) {
          // All-keyframe encode, so fastSeek (Safari/Firefox) lands on the exact frame, faster.
          if (video.fastSeek) video.fastSeek(time)
          else video.currentTime = time
        }
      }
      raf = current === target ? 0 : requestAnimationFrame(tick)
    }

    const update = () => {
      target = readTarget()
      if (!raf) raf = requestAnimationFrame(tick)
    }
    let lastWidth = window.innerWidth
    const onResize = () => {
      // Mobile URL bar show/hide fires height-only resizes mid-scroll; re-measuring then makes progress jump.
      if (window.innerWidth === lastWidth) return
      lastWidth = window.innerWidth
      clearTimeout(resizeTimer)
      resizeTimer = setTimeout(() => { measure(); update() }, 150)
    }

    // Paint the correct state before the first frame (e.g. after a reload mid-page).
    measure()
    target = current = readTarget()
    onFrameRef.current(current)
    raf = requestAnimationFrame(tick)

    if (scrub) {
      // iOS Safari only paints seeked frames once the video has played; prime it, then hold.
      video.pause()
      video.play()?.then(() => { video.pause(); update() }).catch(() => {})
    }

    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', onResize)
    video?.addEventListener('loadedmetadata', update)
    video?.addEventListener('seeked', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', onResize)
      video?.removeEventListener('loadedmetadata', update)
      video?.removeEventListener('seeked', update)
      cancelAnimationFrame(raf)
      clearTimeout(resizeTimer)
    }
  }, [containerRef, videoRef, scrub, ease])
}
