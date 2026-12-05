/**
 * Customer results shown on the Home page.
 *
 * `customers` is the real total. Every other figure here is a placeholder until
 * the live totals are wired to the app's Firebase data; `isExample` marks them
 * so the page labels them honestly.
 */
export type Period = 'Weekly' | 'Monthly' | 'Yearly'
export type MetricId = 'hours' | 'subs' | 'earn'

const SHAPE_SPIKE: Record<Period, number[]> = {
  Weekly: [128, 152, 141, 226, 384, 262, 214],
  Monthly: [60, 75, 91, 110, 120, 122, 116, 106, 96, 89, 88, 95, 112, 150, 339, 384, 400, 388, 318, 240, 182, 146, 126, 117, 115, 117, 121, 127, 134, 143],
  Yearly: [92, 108, 104, 146, 171, 158, 214, 246, 231, 397, 322, 288],
}
const SHAPE_GROW: Record<Period, number[]> = {
  Weekly: [8.1, 8.6, 9.4, 9.1, 10.8, 12.4, 11.9],
  Monthly: [5.2, 5.6, 5.4, 6.1, 6.9, 6.6, 7.4, 8.2, 7.9, 8.8, 9.6, 9.2, 10.4, 11.8, 12.8, 12.1],
  Yearly: [2.1, 2.4, 3.2, 3.0, 4.1, 4.8, 5.6, 6.3, 7.9, 9.4, 11.2, 12.8],
}
const LABELS: Record<Period, (n: number) => string[]> = {
  Weekly: () => ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  Monthly: (n) => Array.from({ length: n }, (_, i) => `Day ${i + 1}`),
  Yearly: () => ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
}

export const METRICS: Record<
  MetricId,
  {
    label: string
    sub: string
    title: string
    prefix: string
    shapes: Record<Period, number[]>
    values: Record<Period, number>
  }
> = {
  hours: {
    label: 'Watch hours',
    sub: 'Delivered to customer channels',
    title: 'Watch hours delivered',
    prefix: '',
    shapes: SHAPE_GROW,
    values: { Weekly: 14.9, Monthly: 48.2, Yearly: 412 },
  },
  subs: {
    label: 'Subscribers',
    sub: 'Delivered to customer channels',
    title: 'Subscribers delivered',
    prefix: '',
    shapes: SHAPE_SPIKE,
    values: { Weekly: 9.8, Monthly: 38.5, Yearly: 286 },
  },
  earn: {
    label: 'Channel earnings',
    sub: 'Earned on YouTube by our customers',
    title: "Customers' channel earnings (USD)",
    prefix: '$',
    shapes: SHAPE_GROW,
    values: { Weekly: 3.1, Monthly: 12.6, Yearly: 118 },
  },
}

export const formatK = (v: number, prefix = '') =>
  `${prefix}${v >= 100 ? Math.round(v) : v.toFixed(1)}k`

export const labelsFor = (period: Period, n: number) => LABELS[period](n)

export const TRUST_STATS = [
  { target: 5836, format: (k: number) => `${Math.round(5836 * k).toLocaleString('en-US')}+`, label: 'customers in the Success Studio app', isExample: false, color: '#2ECF7A' },
  { target: 1.2, format: (k: number) => `${(1.2 * k).toFixed(1)}M+`, label: 'watch hours delivered to customer channels', isExample: true, color: '#FF9F2E' },
  { target: 860, format: (k: number) => `${Math.round(860 * k)}k+`, label: 'subscribers delivered to customer channels', isExample: true, color: '#FF4D5E' },
  { target: 2.4, format: (k: number) => `$${(2.4 * k).toFixed(1)}M+`, label: "earned on YouTube by our customers' channels", isExample: true, color: '#F5C26B' },
]
