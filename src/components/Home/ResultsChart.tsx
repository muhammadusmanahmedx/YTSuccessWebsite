'use client'

import { useEffect, useRef, useState } from 'react'
import { PeakChart, type PeakChartProps } from '@/components/ui/peak-chart'
import { METRICS, formatK, labelsFor, type MetricId, type Period } from './results-data'

/** Widest the chart grows; the height follows the 540:470 card ratio. */
const MAX_W = 640
/** First-render width, before the column is measured. */
const START_W = 540

/** Sizes a PeakChart to fill its column, the same width as the tracker card. */
function GlowChart(props: Omit<PeakChartProps, 'width'>) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(START_W)

  useEffect(() => {
    const el = wrapRef.current
    if (!el) return
    const ro = new ResizeObserver(([entry]) => {
      const w = Math.floor(entry.contentRect.width)
      setWidth(Math.max(260, Math.min(MAX_W, w)))
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  return (
    <div ref={wrapRef} style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%' }}>
      <PeakChart width={width} font="var(--font-manrope), system-ui, sans-serif" {...props} />
    </div>
  )
}

/** Panel 1: results we delivered for customers. */
export default function ResultsChart({
  metric,
  period,
  onPeriodChange,
}: {
  metric: MetricId
  period: Period
  onPeriodChange: (p: Period) => void
}) {
  const m = METRICS[metric]
  const shape = m.shapes[period]
  const total = m.values[period]
  const sum = shape.reduce((a, b) => a + b, 0)
  // Scale the shape so the points add up to the headline total.
  const data = shape.map((x) => (x * total) / sum)

  return (
    <GlowChart
      tone="blue"
      data={data}
      labels={labelsFor(period, data.length)}
      value={total}
      valueSuffix="k"
      decimals={total >= 100 ? 0 : 1}
      title={m.title}
      caption={`${period} total · example data`}
      updatedText="Live"
      periods={['Weekly', 'Monthly', 'Yearly']}
      period={period}
      onPeriodChange={(p) => onPeriodChange(p as Period)}
      formatValue={(v) => formatK(v, m.prefix)}
    />
  )
}

/** Customer growth: the real 5,836 total; the monthly curve is illustrative. */
const CUSTOMER_GROWTH = [410, 760, 1120, 1540, 1980, 2470, 2930, 3420, 3960, 4510, 5160, 5836]
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

/** Panel 2: people in the app. */
export function CustomersChart() {
  return (
    <GlowChart
      tone="green"
      data={CUSTOMER_GROWTH}
      labels={MONTHS}
      value={5836}
      valueSuffix="+"
      decimals={0}
      title="Customers in Success Studio"
      caption="Creators and operators who joined the app"
      updatedText="Live"
      periods={['This year']}
      defaultPeriod="This year"
      formatValue={(v) => `${Math.round(v).toLocaleString('en-US')} customers`}
    />
  )
}
