'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

/**
 * Site-wide motion: Lenis smooth scrolling plus GSAP ScrollTrigger animations.
 * Pages opt in with class names, so markup stays declarative:
 *  - .yt-reveal / .yt-reveal-late  fade and rise into view
 *  - .yt-line-draw                 grows from the left while scrolling
 *  - .yt-par (style --par: 80px)   parallax offset over the first 900px of scroll
 */
export default function MotionProvider() {
  const pathname = usePathname()

  // Smooth scrolling, once per app.
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return
    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true })
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
    }
  }, [])

  // Scroll-linked animations, re-bound on every route.
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.yt-reveal, .yt-reveal-late').forEach((el) => {
        const late = el.classList.contains('yt-reveal-late')
        gsap.from(el, {
          y: 40,
          opacity: 0,
          filter: 'blur(4px)',
          duration: 0.9,
          delay: late ? 0.12 : 0,
          ease: 'power3.out',
          clearProps: 'filter',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        })
      })

      gsap.utils.toArray<HTMLElement>('.yt-line-draw').forEach((el) => {
        gsap.fromTo(
          el,
          { scaleX: 0, transformOrigin: 'left center' },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: { trigger: el, start: 'top 90%', end: 'top 45%', scrub: true },
          },
        )
      })

      gsap.utils.toArray<HTMLElement>('.yt-par').forEach((el) => {
        const raw = getComputedStyle(el).getPropertyValue('--par').trim() || '120px'
        const distance = parseFloat(raw) || 0
        gsap.to(el, {
          y: distance,
          ease: 'none',
          scrollTrigger: { start: 0, end: 900, scrub: true },
        })
      })
    })

    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 300)
    return () => {
      window.clearTimeout(refresh)
      ctx.revert()
    }
  }, [pathname])

  return null
}
