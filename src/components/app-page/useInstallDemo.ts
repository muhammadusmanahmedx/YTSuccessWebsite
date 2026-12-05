'use client'

import { useLoopClock } from '@/components/motion/useLoopClock'

const STEP_DEFS = [
  { title: 'Tap Download APK', desc: 'Open this page on your Android phone and tap the red button.' },
  { title: 'Wait for the download', desc: 'success-studio.apk downloads. Tap the notification when it says complete.' },
  { title: 'Allow from this source', desc: 'Android asks once. Switch on “Allow from this source” for your browser.' },
  { title: 'Install and open', desc: 'Tap Install, then Open, and create your Success Studio account.' },
]

/** Scripted 17-second install walkthrough on the app page. */
export function useInstallDemo() {
  const { ref, t, seek } = useLoopClock(17)
  const step = t < 3 ? 1 : t < 6.4 ? 2 : t < 10 ? 3 : 4
  const spans: [number, number][] = [
    [0, 3],
    [3, 6.4],
    [6.4, 10],
    [10, 17],
  ]
  const clicks = [1.0, 6.2, 8.0, 11.2, 15.0]
  const clicking = clicks.some((c) => t >= c && t < c + 0.5)
  const pressed = (c: number) => (t >= c && t < c + 0.2 ? '0.94' : '1')

  let cx = 220
  let cy = 500
  if (t >= 0.2 && t < 3) [cx, cy] = [142, 340]
  else if (t >= 3 && t < 5.6) [cx, cy] = [210, 260]
  else if (t >= 5.6 && t < 6.4) [cx, cy] = [150, 92]
  else if (t >= 6.4 && t < 7.2) [cx, cy] = [150, 330]
  else if (t >= 7.2 && t < 10) [cx, cy] = [236, 206]
  else if (t >= 10 && t < 10.6) [cx, cy] = [150, 260]
  else if (t >= 10.6 && t < 13.4) [cx, cy] = [210, 470]
  else if (t >= 13.4 && t < 14.2) [cx, cy] = [160, 400]
  else if (t >= 14.2) [cx, cy] = [142, 500]

  const dl = Math.max(0, Math.min(100, ((t - 3) / 2.6) * 100))
  const dlDone = t >= 5.6
  const allowed = t >= 8.0
  const inst = Math.max(0, Math.min(100, ((t - 11.2) / 2.2) * 100))

  const steps = STEP_DEFS.map((d, i) => {
    const n = i + 1
    const active = n === step
    const done = n < step
    const [a, b] = spans[i]
    return {
      ...d,
      n,
      badge: done ? '✓' : String(n),
      progress: active ? `${Math.round(((t - a) / (b - a)) * 100)}%` : '0%',
      bg: active ? '#1C1A21' : '#131217',
      border: active ? 'rgba(255,77,94,0.45)' : 'rgba(255,255,255,0.07)',
      opacity: active || done ? '1' : '0.6',
      badgeBg: done ? 'rgba(46,207,122,0.16)' : active ? '#E5112A' : 'rgba(255,255,255,0.06)',
      badgeColor: done ? '#5BE59A' : '#FFFFFF',
    }
  })

  return {
    demoRef: ref,
    steps,
    replay: () => seek(0),
    scene1: step === 1,
    scene2: step === 2,
    scene3: step === 3,
    scene4: step === 4,
    btnIdle: t < 1.0,
    btnBusy: t >= 1.0,
    btnScale: pressed(1.0),
    dlBusy: !dlDone,
    dlDone,
    dlPct: `${dl.toFixed(0)}%`,
    dlBar: dlDone ? '#2ECF7A' : '#FF4D5E',
    dlText: dlDone ? 'Download complete · Tap to open' : `Downloading · ${dl.toFixed(0)}% of 80 MB`,
    dlIconBg: dlDone ? 'rgba(46,207,122,0.16)' : 'rgba(255,77,94,0.16)',
    dlIconColor: dlDone ? '#5BE59A' : '#FF4D5E',
    cardScale: pressed(6.2),
    trackBg: allowed ? '#2ECF7A' : '#3A3740',
    knobLeft: allowed ? '23px' : '3px',
    allowText: allowed ? 'Allowed' : 'Not allowed',
    allowColor: allowed ? '#5BE59A' : '#A8A0A0',
    askInstall: t < 11.2,
    installing: t >= 11.2 && t < 13.4,
    installed: t >= 13.4,
    installScale: pressed(11.2),
    openScale: pressed(15.0),
    instPct: `${inst.toFixed(0)}%`,
    cx,
    cy,
    clicking,
  }
}
