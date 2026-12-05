'use client'

import { useEffect, useRef, useState } from 'react'

const CHAR_DELAY = 70
const IDLE_AFTER = 2200

/**
 * Orb input with a typing placeholder (adapted from the animated-input reference).
 * The orb is drawn in CSS (.yt-orb-*) so no external GIF is needed.
 */
export default function OrbInput({
  value,
  onChange,
  placeholders,
  label,
}: {
  value: string
  onChange: (v: string) => void
  placeholders: string[]
  label: string
}) {
  const [index, setIndex] = useState(0)
  const [shown, setShown] = useState('')
  const [typing, setTyping] = useState(true)
  const interval = useRef<number | undefined>(undefined)
  const timeout = useRef<number | undefined>(undefined)

  useEffect(() => {
    window.clearInterval(interval.current)
    window.clearTimeout(timeout.current)
    const chars = Array.from(placeholders[index] ?? '')
    let i = 0
    setShown('')
    setTyping(true)
    interval.current = window.setInterval(() => {
      if (i < chars.length) {
        i += 1
        setShown(chars.slice(0, i).join(''))
        return
      }
      window.clearInterval(interval.current)
      setTyping(false)
      timeout.current = window.setTimeout(
        () => setIndex((p) => (p + 1) % placeholders.length),
        IDLE_AFTER,
      )
    }, CHAR_DELAY)
    return () => {
      window.clearInterval(interval.current)
      window.clearTimeout(timeout.current)
    }
  }, [index, placeholders])

  return (
    <label
      className="yt-orb-field"
      style={{
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        padding: '10px 22px 10px 10px',
        borderRadius: 999,
        background: '#050406',
        border: '1px solid rgba(255,255,255,0.16)',
      }}
    >
      <span className="yt-orb-wrap" aria-hidden="true" style={{ flex: 'none', width: 60, height: 60 }}>
        <span className="yt-orb-core" />
        <span className="yt-orb-shine" />
      </span>
      <span aria-hidden="true" style={{ flex: 'none', width: 1, height: 40, background: 'rgba(255,255,255,0.16)' }} />
      <span className="sr-only">{label}</span>
      <input
        className="yt-orb-input"
        type="text"
        required
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={`${shown}${typing ? '|' : ''}`}
        style={{
          flex: 1,
          minWidth: 0,
          minHeight: 44,
          border: 0,
          background: 'transparent',
          color: '#FFFFFF',
          font: 'inherit',
          fontSize: 19,
          fontWeight: 300,
        }}
      />
    </label>
  )
}
