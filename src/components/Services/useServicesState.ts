'use client'

import { useState } from 'react'

const ICONS = {
  watch: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2',
  subs: 'M9 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21a7 7 0 0 1 14 0M19 8v6M16 11h6',
  money: 'M12 2v20M17 6H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6',
  auto: 'M3 5h18v12H3zM8 21h8M12 17v4M10 9l4 2-4 2z',
}

type GoalId = 'monetize' | 'hours' | 'subs' | 'auto'

const RECS: Record<
  GoalId,
  { label: string; name: string; color: string; icon: string; why: string; get: string; need: string; cta: string; href: string }
> = {
  monetize: {
    label: 'Get monetized',
    name: 'Monetization package',
    color: '#F5C26B',
    icon: ICONS.money,
    why: 'Watch hours, subscribers and dedicated support in one order, so you reach the YouTube Partner Program without juggling three services.',
    get: 'The hours and subscribers you still need, plus monetization support.',
    need: 'Your channel link and at least 6 videos of 8+ minutes.',
    cta: 'Order it in Success Studio',
    href: '/app',
  },
  hours: {
    label: 'More watch hours',
    name: 'Watch time',
    color: '#FF9F2E',
    icon: ICONS.watch,
    why: 'Qualifying public watch hours on your long-form videos, for monetization and better ranking.',
    get: 'Watch hours delivered and tracked hour by hour.',
    need: 'Your channel link and long-form videos on the channel.',
    cta: 'Order it in Success Studio',
    href: '/app',
  },
  subs: {
    label: 'More subscribers',
    name: 'Subscribers',
    color: '#FF4D5E',
    icon: ICONS.subs,
    why: 'Build toward the 1,000-subscriber threshold with a simple order. Split one order across all your channels.',
    get: 'Subscribers delivered, with status for each channel.',
    need: 'Just your channel link and a quantity.',
    cta: 'Order it in Success Studio',
    href: '/app',
  },
  auto: {
    label: 'Run a channel for me',
    name: 'YouTube automation',
    color: '#E5112A',
    icon: ICONS.auto,
    why: 'Our team researches the niche, packages and uploads videos, and grows the channel toward monetization.',
    get: 'A channel run as a system, with regular reports.',
    need: 'A short call about your goal. We plan it with you.',
    cta: 'Plan it with our team',
    href: '/contact',
  },
}

const SERVICES = [
  { id: 'watch-time', name: 'Watch time', kicker: 'HOURS', color: '#FF9F2E', icon: ICONS.watch, desc: 'Qualifying public watch hours on your long-form videos, for monetization and ranking.', best: 'Reaching 4,000 public watch hours', send: 'Your channel link', see: 'Hours delivered, live' },
  { id: 'subscribers', name: 'Subscribers', kicker: 'GROWTH', color: '#FF4D5E', icon: ICONS.subs, desc: 'Grow toward the 1,000-subscriber threshold with a simple channel-link order.', best: 'Reaching 1,000 subscribers', send: 'Channel link and quantity', see: 'Status per channel' },
  { id: 'monetization', name: 'Monetization package', kicker: 'YPP', color: '#F5C26B', icon: ICONS.money, desc: 'Watch hours, subscribers and dedicated support in one order toward the YouTube Partner Program.', best: 'Getting YPP-ready in one order', send: 'Channel link, 6+ videos of 8+ min', see: 'Each part of the package' },
  { id: 'automation', name: 'YouTube automation', kicker: 'OUR CORE', color: '#E5112A', icon: ICONS.auto, desc: 'Niche research, packaging, uploads and growth for faceless and operator-led channels, run by our team.', best: 'Running channels as a business', send: 'Your goal, on a short call', see: 'Regular progress reports' },
]

export function useServicesState() {
  const [goal, setGoal] = useState<GoalId>('monetize')
  const [n, setN] = useState(0)

  const goals = (Object.keys(RECS) as GoalId[]).map((k) => {
    const on = k === goal
    return {
      label: RECS[k].label,
      checked: on,
      pick: () => {
        setGoal(k)
        setN((x) => x + 1)
      },
      border: on ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.08)',
      bg: on ? '#1C1A21' : 'transparent',
      color: on ? '#FFFFFF' : '#C9C2C0',
      dot: on ? RECS[k].color : 'rgba(255,255,255,0.3)',
      dotFill: on ? RECS[k].color : 'transparent',
    }
  })

  const picked = [{ ...RECS[goal], anim: n % 2 === 0 ? 'yt-pop' : 'yt-panel-in' }]

  return { goals, picked, services: SERVICES }
}
