'use client'

import { useEffect, type RefObject } from 'react'
import { gsap } from 'gsap'

/**
 * Magnetic hover from the motion-footer reference: elements with
 * `.yt-magnetic` inside `root` lean toward the pointer and spring back.
 */
export function useMagnetic(root: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const host = root.current
    if (!host) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!window.matchMedia('(hover: hover)').matches) return

    const cleanups: (() => void)[] = []
    host.querySelectorAll<HTMLElement>('.yt-magnetic').forEach((el) => {
      const move = (e: MouseEvent) => {
        const r = el.getBoundingClientRect()
        const x = e.clientX - r.left - r.width / 2
        const y = e.clientY - r.top - r.height / 2
        gsap.to(el, { x: x * 0.3, y: y * 0.4, rotationX: -y * 0.12, rotationY: x * 0.08, scale: 1.04, ease: 'power2.out', duration: 0.4 })
      }
      const leave = () => {
        gsap.to(el, { x: 0, y: 0, rotationX: 0, rotationY: 0, scale: 1, ease: 'elastic.out(1, 0.3)', duration: 1.2 })
      }
      el.addEventListener('mousemove', move)
      el.addEventListener('mouseleave', leave)
      cleanups.push(() => {
        el.removeEventListener('mousemove', move)
        el.removeEventListener('mouseleave', leave)
        gsap.set(el, { clearProps: 'transform' })
      })
    })
    return () => cleanups.forEach((fn) => fn())
  }, [root])
}
