import { useEffect, RefObject } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { prefersReducedMotion } from '../utils/motion'

export function useScrollReveal(
  ref: RefObject<HTMLElement | null>,
  opts?: {
    direction?: 'up' | 'left' | 'right' | 'scale'
    delay?: number
    stagger?: number
    duration?: number
  }
) {
  useEffect(() => {
    if (!ref.current) return
    const el = ref.current
    const d = opts?.direction ?? 'up'
    const from: gsap.TweenVars = {
      opacity: 0,
      duration: prefersReducedMotion ? 0.3 : (opts?.duration ?? 0.7),
      ease: 'power3.out',
      delay: opts?.delay ?? 0,
    }
    if (!prefersReducedMotion) {
      if (d === 'up')    { from.y = 36 }
      if (d === 'left')  { from.x = -60 }
      if (d === 'right') { from.x = 60 }
      if (d === 'scale') { from.scale = 0.88; from.ease = 'back.out(1.6)' }
    }
    const targets = el.querySelectorAll('[data-reveal]')
    const ctx = gsap.context(() => {
      gsap.from(targets.length ? targets : el, {
        ...from,
        stagger: opts?.stagger ?? 0,
        scrollTrigger: {
          trigger: el,
          start: 'top 82%',
          once: true,
        },
      })
    }, el)
    return () => ctx.revert()
  }, [ref, opts])
}
