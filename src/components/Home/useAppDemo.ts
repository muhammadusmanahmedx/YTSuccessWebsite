'use client'

import { useLoopClock } from '@/components/motion/useLoopClock'

const CLICKS = [1.4, 3.0, 4.0, 5.2, 6.4, 7.6, 8.8, 10.0, 13.4, 16.0, 17.8, 19.8]
const PATH: [number, number, number][] = [
  [0.3, 142, 188], [2.2, 194, 156], [3.4, 150, 294], [4.5, 142, 537], [5.8, 232, 320],
  [6.9, 142, 537], [8.1, 142, 267], [9.3, 142, 537], [10.4, 210, 470], [12.6, 75, 387],
  [13.9, 150, 280], [15.5, 249, 365], [16.3, 150, 449], [17.2, 142, 537], [18.6, 150, 540],
  [20.2, 220, 470], [22.0, 190, 330],
]

/**
 * 27-second scripted walkthrough of the real Success Studio app:
 * add funds (3-step top-up sheet), place an order, then track it.
 */
export function useAppDemo() {
  const { ref, t, seek } = useLoopClock(27)
  const on = (a: number, b: number) => t >= a && t < b
  const press = (c: number) => (t >= c && t < c + 0.2 ? '0.95' : '1')

  let x = 220
  let y = 520
  PATH.forEach(([at, px, py]) => {
    if (t >= at) {
      x = px
      y = py
    }
  })
  const typed = (str: string, a: number, b: number) =>
    str.slice(0, Math.max(0, Math.min(str.length, Math.round(((t - a) / (b - a)) * str.length))))
  const link = typed('https://youtube.com/@yourchannel', 14.1, 15.3)
  const vids = typed('12', 16.6, 16.9)
  const orders = t >= 20.2
  const step = t < 5.4 ? 1 : t < 7.8 ? 2 : 3
  const pct = t < 21.6 ? 0 : Math.min(100, Math.round(((t - 21.6) / 3.4) * 100))
  const st =
    t < 21.6
      ? ['Pending', '#4ba3f5', 'rgba(75,163,245,0.12)']
      : pct < 100
        ? ['In progress', '#e8b84a', 'rgba(232,184,74,0.12)']
        : ['Completed', '#2ecf7a', 'rgba(46,207,122,0.12)']
  const notifTop = on(11.4, 13.2)
  const notifDone = t >= 25.0
  const amtSet = t >= 3.0
  const ctaClick = [5.2, 7.6, 10.0].find((c) => t >= c && t < c + 0.2)

  const tabDefs: [string, number, boolean][] = [
    ['Add funds', 1.0, t < 13.0],
    ['Place an order', 12.0, on(13.0, 20.2)],
    ['Track delivery', 20.2, orders],
  ]

  return {
    demoRef: ref,
    demoTabs: tabDefs.map(([label, to, active]) => ({
      label,
      pick: () => seek(to),
      border: active ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.08)',
      bg: active ? '#1C1A21' : 'transparent',
      color: active ? '#FFFFFF' : '#A8A0A0',
      dot: active ? '#FF4D5E' : 'rgba(255,255,255,0.25)',
    })),
    acx: x,
    acy: y,
    aClick: CLICKS.some((c) => t >= c && t < c + 0.5),
    sHome: !orders,
    sOrders: orders,
    sTopup: on(1.6, 10.8),
    sOrder: on(13.6, 20.2),
    tabHome: orders ? '#a49494' : '#f51d31',
    tabOrders: orders ? '#f51d31' : '#a49494',
    bellDot: on(11.4, 20.2) || notifDone,
    pWallet: press(1.4),
    pWatch: press(13.4),
    balanceText: t >= 11.6 ? 'Rs 5,000' : 'Rs 0',
    tuTitle: step === 1 ? 'Add funds' : step === 2 ? 'Transfer payment' : 'Upload proof',
    tuHint:
      step === 1
        ? 'Step 1 of 3 · Choose amount'
        : step === 2
          ? 'Step 2 of 3 · Pay to account'
          : 'Step 3 of 3 · Admin will verify',
    tuStep1: step === 1,
    tuStep2: step === 2,
    tuStep3: step === 3,
    p5k: press(3.0),
    p5kBorder: amtSet ? '#f52027' : '#231e1e',
    p5kBg: amtSet ? '#f52027' : '#060404',
    p5kColor: amtSet ? '#fcfcfc' : '#9b8f8d',
    amtText: amtSet ? '5,000' : '500',
    amtColor: amtSet ? '#fbf8f5' : 'rgba(251,248,245,0.4)',
    pEasy: press(4.0),
    mBorder: t >= 4.0 ? '#f52027' : '#231e1e',
    mBg: t >= 4.0 ? 'rgba(245,32,39,0.08)' : '#060404',
    radioBorder: t >= 4.0 ? '#f52027' : '#3a3232',
    radioBg: t >= 4.0 ? '#f52027' : 'transparent',
    pCopy: press(6.4),
    copyText: t >= 6.4 ? 'Copied' : 'Copy',
    copyColor: t >= 6.4 ? '#2ecf7a' : '#fbf8f5',
    copyBorder: t >= 6.4 ? 'rgba(46,207,122,0.4)' : '#231e1e',
    copyBg: t >= 6.4 ? 'rgba(46,207,122,0.1)' : '#1a1414',
    pUpload: press(8.8),
    noProof: t < 8.8,
    hasProof: t >= 8.8,
    galleryText: t >= 8.8 ? 'Replace screenshot' : 'Choose from gallery',
    pCta: ctaClick !== undefined ? '0.95' : '1',
    ctaBusy: on(10.0, 10.8),
    tuCta:
      step === 1
        ? amtSet
          ? 'Continue · Rs 5,000'
          : 'Continue · Rs 500'
        : step === 2
          ? "I've paid"
          : t >= 10.0
            ? 'Uploading…'
            : 'Submit for review',
    orderForm: t < 18.4,
    orderSuccess: t >= 18.4,
    linkText: link || 'https://youtube.com/@mychannel',
    linkColor: link ? '#fbf8f5' : 'rgba(251,248,245,0.5)',
    linkBorder: on(13.9, 15.4) ? 'rgba(245,29,49,0.55)' : '#261c1d',
    pPlus: press(16.0),
    qtyText: t >= 16.0 ? '1,000' : '500',
    vidText: vids || 'at least 6',
    vidColor: vids ? '#fbf8f5' : 'rgba(251,248,245,0.5)',
    vidBorder: on(16.3, 17.1) ? 'rgba(245,29,49,0.55)' : '#261c1d',
    pPlace: press(17.8),
    placing: on(17.8, 18.4),
    placeText: t >= 17.8 ? 'Placing order…' : 'Place order',
    pDone: press(19.8),
    stLabel: st[0],
    stColor: st[1],
    stBg: st[2],
    progLabel: `Delivered ${(pct * 10).toLocaleString('en-US')} / 1,000 hrs`,
    progPct: `${pct}%`,
    progColor: pct >= 100 ? '#22c373' : '#f51d31',
    notif: notifTop || notifDone,
    notifTitle: notifDone ? 'Order completed' : 'Top-up approved',
    notifBody: notifDone ? 'YT-10482 · 1,000 watch hours delivered' : 'Rs 5,000 has been added to your wallet',
  }
}
