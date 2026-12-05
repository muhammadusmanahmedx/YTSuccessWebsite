'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { METRICS, TRUST_STATS, formatK, type MetricId, type Period } from './results-data'

const ACCENT = '#E5112A'

const CARDS = {
  automation: { name: 'YouTube automation', kicker: 'OUR CORE', color: '#E5112A', desc: 'Niche research, packaging, uploads and growth for faceless and operator-led channels, run by our team.', tag1: 'Custom plan', tag2: 'Faceless channels', icon: 'M3 5h18v12H3zM8 21h8M12 17v4M10 9l4 2-4 2z', hint: 'Custom plan' },
  watch: { name: 'Watch time', kicker: 'MONETIZATION', color: '#FF9F2E', desc: 'Qualifying public watch hours on your long-form videos, for monetization and ranking.', tag1: 'Bulk orders', tag2: 'Live tracking', icon: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2', hint: 'Long-form videos' },
  subs: { name: 'Subscribers', kicker: 'GROWTH', color: '#FF4D5E', desc: 'Grow toward the 1,000-subscriber threshold with a simple channel-link order.', tag1: 'Per-channel status', tag2: 'Split across channels', icon: 'M9 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21a7 7 0 0 1 14 0M19 8v6M16 11h6', hint: 'Channel link order' },
  money: { name: 'Monetization package', kicker: 'YPP', color: '#F5C26B', desc: 'Watch hours, subscribers and dedicated support in one order toward the YouTube Partner Program.', tag1: 'One order', tag2: 'Needs 6+ long videos', icon: 'M12 2v20M17 6H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6', hint: 'Hours + subs + support' },
} as const
type CardId = keyof typeof CARDS
const DECK_IDS: CardId[] = ['automation', 'watch', 'subs', 'money']
const SLOTS = [
  { pos: 'translate3d(0, 0, 60px) rotate(0deg)', z: 40 },
  { pos: 'translate3d(-17%, 7%, 0) rotate(-8deg)', z: 30 },
  { pos: 'translate3d(17%, 7%, 0) rotate(8deg)', z: 20 },
  { pos: 'translate3d(0, 13%, -60px) scale(0.92)', z: 10 },
]

const STAGES: [string, number][] = [
  ['Queued', 0], ['Processing', 6], ['Delivering', 24], ['Delivering', 47],
  ['Delivering', 71], ['Delivering', 93], ['Completed', 100], ['Completed', 100],
]
const TONE: Record<string, [string, string]> = {
  Queued: ['rgba(255,255,255,0.07)', '#C9C2C0'],
  Processing: ['rgba(110,160,255,0.15)', '#9DBEFF'],
  Delivering: ['rgba(255,159,46,0.15)', '#FFB05C'],
  Completed: ['rgba(46,207,122,0.15)', '#5BE59A'],
}
const ROW_BASE = [
  { handle: '@tech•••', svc: 'Watch time · 1,000 hours', initial: 'T', avatarBg: 'rgba(229,17,42,0.16)', avatarColor: '#FF6B78' },
  { handle: '@cook•••', svc: 'Subscribers · 500', initial: 'C', avatarBg: 'rgba(255,159,46,0.16)', avatarColor: '#FFB05C' },
  { handle: '@game•••', svc: 'Monetization package', initial: 'G', avatarBg: 'rgba(157,190,255,0.16)', avatarColor: '#9DBEFF' },
  { handle: '@news•••', svc: 'Watch time · 4,000 hours', initial: 'N', avatarBg: 'rgba(91,229,154,0.14)', avatarColor: '#5BE59A' },
]
const EVENTS = [
  'Top-up approved · EasyPaisa', 'New bulk order · 3 channels', 'Ticket answered in 4 min',
  'Watch time order completed', 'New customer joined', 'Monetization package started',
  'Top-up approved · Binance', 'Subscribers order now delivering',
]
const AGOS = ['18s ago', '41s ago', '1 min ago']
const JITTER = [0, 2, 1, 4, 3, 5, 2, 6]

/** Animate a number from 0 to 1 over `ms` once `start` turns true. */
function useProgress(start: boolean, ms = 1500, key = 0) {
  const [k, setK] = useState(0)
  useEffect(() => {
    if (!start) return
    let raf = 0
    const t0 = performance.now()
    const step = () => {
      const p = Math.min(1, (performance.now() - t0) / ms)
      setK(1 - Math.pow(1 - p, 3))
      if (p < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [start, ms, key])
  return k
}

function useInView<T extends HTMLElement>(threshold = 0.25) {
  const ref = useRef<T | null>(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setSeen(true), { threshold })
    io.observe(el)
    return () => io.disconnect()
  }, [threshold])
  return { ref, seen }
}

export function useHomeState() {
  // Services deck
  const [deckOrder, setDeckOrder] = useState<CardId[]>(DECK_IDS)
  const bring = (id: CardId) => () => setDeckOrder((o) => [id, ...o.filter((x) => x !== id)])
  const deck = DECK_IDS.map((id) => {
    const slot = deckOrder.indexOf(id)
    return { ...CARDS[id], id, pos: SLOTS[slot].pos, z: SLOTS[slot].z, backCls: slot === 0 ? '' : 'yt-card-back', pick: bring(id) }
  })
  const serviceList = DECK_IDS.map((id) => {
    const front = deckOrder[0] === id
    return { ...CARDS[id], pick: bring(id), border: front ? 'rgba(255,255,255,0.28)' : 'rgba(255,255,255,0.08)', bg: front ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.02)' }
  })

  // Trust stats count up when the section scrolls in
  const trust = useInView<HTMLElement>(0.2)
  const statK = useProgress(trust.seen, 1600)
  const stats = TRUST_STATS.map((s) => ({
    value: s.format(statK),
    label: s.label,
    tag: s.isExample ? 'EXAMPLE' : 'LIVE TOTAL',
    tagColor: s.isExample ? '#8E8684' : '#7FE0AA',
    color: s.color,
  }))

  // Live panels
  const [panel, setPanel] = useState(0)
  const [cycle, setCycle] = useState(0)
  const [metric, setMetric] = useState<MetricId>('hours')
  const [period, setPeriod] = useState<Period>('Monthly')
  const [tick, setTick] = useState(0)
  const [stages, setStages] = useState([1, 3, 5, 6])
  const [flash, setFlash] = useState(-1)
  const rotateRef = useRef<number | undefined>(undefined)

  const goPanel = useCallback((p: number) => {
    setPanel(p)
    setCycle((c) => c + 1)
  }, [])

  const startRotate = useCallback(() => {
    window.clearInterval(rotateRef.current)
    rotateRef.current = window.setInterval(() => {
      setPanel((p) => (p + 1) % 3)
      setCycle((c) => c + 1)
    }, 8000)
  }, [])

  useEffect(() => {
    if (!trust.seen) return
    startRotate()
    const live = window.setInterval(() => setTick((t) => t + 1), 1800)
    return () => {
      window.clearInterval(rotateRef.current)
      window.clearInterval(live)
    }
  }, [trust.seen, startRotate])

  // Each tick moves one channel to its next status.
  useEffect(() => {
    if (tick === 0) return
    const i = (tick - 1) % ROW_BASE.length
    setStages((s) => s.map((v, j) => (j === i ? (v + 1) % 8 : v)))
    setFlash(i)
  }, [tick])

  const tabs = ['5,836+ people in the app', 'Results for customers', 'Every channel tracked'].map((title, i) => ({
    title,
    num: `0${i + 1}`,
    active: panel === i,
    selected: panel === i,
    pick: () => {
      goPanel(i)
      startRotate()
    },
    bg: panel === i ? '#1C1A21' : 'transparent',
    color: panel === i ? '#FFFFFF' : '#A8A0A0',
    numColor: panel === i ? '#FF4D5E' : '#6F6870',
  }))

  const metrics = (Object.keys(METRICS) as MetricId[]).map((key) => {
    const m = METRICS[key]
    const on = key === metric
    return {
      label: m.label,
      sub: m.sub,
      value: formatK(m.values[period], m.prefix),
      selected: on,
      pick: () => {
        setMetric(key)
        startRotate()
      },
      border: on ? 'rgba(255,255,255,0.28)' : 'rgba(255,255,255,0.07)',
      bg: on ? '#1C1A21' : '#0F0E12',
      valueColor: on ? '#FFFFFF' : '#A8A0A0',
    }
  })

  const parity = tick % 2 === 0 ? 'yt-flash-a' : 'yt-flash-b'
  const rows = ROW_BASE.map((r, i) => {
    const [name, pct] = STAGES[stages[i]]
    const [bg, color] = TONE[name]
    return { ...r, status: name === 'Delivering' ? 'Delivering' : name, width: `${pct}%`, pct, bg, color, flash: flash === i ? parity : '' }
  })
  const notDone = stages.filter((x) => x < 6).length
  const overallPct = Math.round(rows.reduce((a, r) => a + r.pct, 0) / rows.length)

  const usersK = useProgress(panel === 0 && trust.seen, 1500, cycle)
  const off = tick % EVENTS.length

  return {
    accent: ACCENT,
    deck,
    serviceList,
    trustRef: trust.ref,
    stats,
    tabs,
    showA: panel === 1,
    // Tab order: people in the app, results, every channel tracked.
    showC: panel === 0,
    showB: panel === 2,
    progressCls: cycle % 2 === 0 ? 'yt-progress-a' : 'yt-progress-b',
    metric,
    period,
    setPeriod: (p: Period) => {
      setPeriod(p)
      startRotate()
    },
    metrics,
    rows,
    overallPct,
    activeOrders: 33 + notDone,
    doneToday: 108 + Math.floor(tick / 3),
    usersText: `${usersK >= 0.999 ? '5,836' : Math.round(5836 * usersK).toLocaleString('en-US')}+`,
    onlineText: String(142 + JITTER[tick % 8]),
    agents: 4,
    replyTime: '6 min',
    feedA: tick % 2 === 0,
    feedB: tick % 2 === 1,
    feedTop: { text: EVENTS[off] },
    feedRest: [1, 2, 3].map((n) => ({ text: EVENTS[(off - n + EVENTS.length) % EVENTS.length], ago: AGOS[n - 1] })),
  }
}
