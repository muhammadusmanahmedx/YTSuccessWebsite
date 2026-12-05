'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * A looping timeline clock in seconds (0.1s steps) that only runs while the
 * element is on screen. Used by the scripted app walkthroughs.
 */
export function useLoopClock(length: number) {
  const ref = useRef<HTMLDivElement | null>(null)
  const [t, setT] = useState(0)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      threshold: 0.2,
    })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!visible) return
    const id = window.setInterval(() => {
      setT((prev) => (prev + 0.1 >= length ? 0 : Math.round((prev + 0.1) * 10) / 10))
    }, 100)
    return () => window.clearInterval(id)
  }, [visible, length])

  return { ref, t, seek: setT }
}
