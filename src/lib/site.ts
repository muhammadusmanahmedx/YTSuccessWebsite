export const site = {
  url: 'https://ytsuccessstudio.com',
  /** Company brand. */
  name: 'YT Success Studio',
  legalName: 'YT Success Studio (Pvt) Ltd.',
  /** The company's Android app. */
  appName: 'Success Studio',
  appVersion: '1.0.25',
  appSize: 'about 80 MB',
  /** Real total of customers in the app. */
  customers: '5,836+',
  tagline: 'YouTube growth, built to monetize.',
  description:
    'YT Success Studio runs YouTube automation, watch time, subscriber and monetization services. Order, pay and track everything in Success Studio, our Android app.',
  yearsInBusiness: 7,
  /** Experience scale — update when you have a precise figure */
  channelsExperience: '100+',
  email: 'contact.ytsuccessstudio@gmail.com',
  /** Pakistan mobile without + for wa.me */
  whatsapp: '923330537972',
  get whatsappUrl() {
    return `https://wa.me/${this.whatsapp}`
  },
  get mailtoUrl() {
    return `mailto:${this.email}`
  },
  playStoreUrl:
    'https://play.google.com/store/apps/details?id=com.ytsuccessstudio.app',
  /** Direct APK download (served from public/download). */
  apkUrl: '/download/success-studio.apk',
  appStoreUrl: '#',
  privacyUrl: 'https://ytsuccessstudio.com/legal/privacy',
  accountDeletionUrl: 'https://ytsuccessstudio.com/delete-account',
  /** Securities and Exchange Commission of Pakistan */
  secpRegistered: true,
  secpLabel: 'Registered with SECP',
  ceo: {
    name: 'Usman Ali',
    role: 'Founder & CEO',
    bio: 'Leading Success Studio for seven years — from hands-on YouTube growth delivery to a full mobile product and marketplace for creators and operators across Pakistan and beyond.',
    image: '/team/ceo.jpg',
  },
  developer: {
    name: 'Usman',
    url: 'https://usmans.vercel.app/',
  },
} as const

export const team = [
  {
    name: 'Usman Ali',
    role: 'Founder & CEO',
    image: '/team/ceo.jpg',
    featured: true,
  },
  {
    name: 'Delivery Ops',
    role: 'Fulfillment lead',
    image:
      'https://api.dicebear.com/9.x/initials/svg?seed=Delivery&backgroundColor=1a1313&textColor=ffb020&fontSize=36',
  },
  {
    name: 'Customer Success',
    role: 'Support & tickets',
    image:
      'https://api.dicebear.com/9.x/initials/svg?seed=Success&backgroundColor=241a1a&textColor=f4ecea&fontSize=36',
  },
  {
    name: 'Growth Desk',
    role: 'Monetization specialists',
    image:
      'https://api.dicebear.com/9.x/initials/svg?seed=Growth&backgroundColor=170f10&textColor=f52027&fontSize=36',
  },
  {
    name: 'Marketplace',
    role: 'Channel buy & sell',
    image:
      'https://api.dicebear.com/9.x/initials/svg?seed=Market&backgroundColor=1a1313&textColor=ffb020&fontSize=36',
  },
] as const

export const deliveryFramework = [
  {
    title: 'Understand',
    description:
      'Clarify your channel goal — watch hours, subscribers, monetization, or a marketplace deal.',
  },
  {
    title: 'Package',
    description:
      'Pick the right service in the app with transparent quantities and wallet-ready checkout.',
  },
  {
    title: 'Deliver',
    description:
      'Our ops team fulfills with tracking, status updates, and support tickets when you need us.',
  },
  {
    title: 'Scale',
    description:
      'Repeat across channels, grow with confidence, and expand into buy/sell when you are ready.',
  },
] as const

export type ServiceId =
  | 'watch-time'
  | 'subscribers'
  | 'monetization'
  | 'buy-channel'
  | 'sell-channel'

export const services: {
  id: ServiceId
  name: string
  short: string
  description: string
  highlight: string
  priceLabel: string
  icon: 'play' | 'users' | 'badge' | 'shopping' | 'tag'
}[] = [
  {
    id: 'watch-time',
    name: 'YouTube Watch Time',
    short: 'Boost hours',
    description:
      'Grow qualifying watch hours for monetization and ranking. Bulk multi-channel orders supported with clear reporting on long-form videos.',
    highlight: 'From 500 hours · starting Rs 30 / hour',
    priceLabel: 'Rs 30 / hour',
    icon: 'play',
  },
  {
    id: 'subscribers',
    name: 'YouTube Subscribers',
    short: 'Grow your channel',
    description:
      'Build a stronger subscriber base toward monetization thresholds. Simple channel-link ordering with flexible quantities.',
    highlight: 'Min 100 subscribers · Rs 2 / subscriber',
    priceLabel: 'Rs 2 / subscriber',
    icon: 'users',
  },
  {
    id: 'monetization',
    name: 'Channel Monetization',
    short: 'Unlock revenue',
    description:
      'A packaged path to YouTube Partner Program readiness — watch hours, subscribers, and dedicated monetization support in one order.',
    highlight: 'Package fee from Rs 12,299 + hours & subs',
    priceLabel: 'From Rs 12,299',
    icon: 'badge',
  },
  {
    id: 'buy-channel',
    name: 'Buy Channels',
    short: 'Verified marketplace',
    description:
      'Browse verified YouTube channels with analytics, ownership transfer, and growth-focused listings across niches.',
    highlight: 'Verified channels · ownership transfer',
    priceLabel: 'Marketplace pricing',
    icon: 'shopping',
  },
  {
    id: 'sell-channel',
    name: 'Sell Channels',
    short: 'List & transfer',
    description:
      'List your channel for sale with structured handoff — interest tracking, bidding options, and secure ownership transfer.',
    highlight: 'List, bid, and transfer with support',
    priceLabel: 'Commission-based',
    icon: 'tag',
  },
]

export const journey = [
  {
    year: '2018',
    title: 'The beginning',
    body: 'Success Studio started as a focused YouTube growth operation — helping creators and operators unlock watch time and audience growth with hands-on delivery.',
  },
  {
    year: '2019–2022',
    title: 'Scaling delivery',
    body: 'Years of fulfillment across thousands of channel goals. Processes for watch time, subscribers, and monetization packages matured into a reliable growth engine.',
  },
  {
    year: '2023–2025',
    title: 'Product & trust',
    body: 'Wallet-based ordering, support tickets, and operator tooling made fulfillment transparent — so customers could track every order from request to completion.',
  },
  {
    year: '2026',
    title: 'App & marketplace era',
    body: 'We expanded the domain with a full mobile app and channel marketplace — buy, sell, order services, manage funds, and get support in one branded experience.',
  },
]

export const testimonials = [
  {
    text: 'Watch time landed on schedule and the monetization package was clear from day one. Support actually replied with updates — rare in this space.',
    name: 'Ahmed R.',
    role: 'Channel operator',
    image: 'https://i.pravatar.cc/150?img=12',
  },
  {
    text: 'We run multiple channels. Bulk ordering from the app saved us hours, and pricing stayed consistent with what was quoted.',
    name: 'Sara K.',
    role: 'Network manager',
    image: 'https://i.pravatar.cc/150?img=47',
  },
  {
    text: 'Seven years shows. They know YPP thresholds, long-form requirements, and how to package what you actually need.',
    name: 'Bilal M.',
    role: 'Creator',
    image: 'https://i.pravatar.cc/150?img=33',
  },
  {
    text: 'Bought a verified channel through their marketplace. Transfer was smooth and analytics matched what was listed.',
    name: 'Omar H.',
    role: 'Channel buyer',
    image: 'https://i.pravatar.cc/150?img=15',
  },
  {
    text: 'Wallet top-ups with JazzCash worked in minutes. Tracking orders in the app beats chasing people on chat.',
    name: 'Zainab A.',
    role: 'Reseller',
    image: 'https://i.pravatar.cc/150?img=45',
  },
  {
    text: 'Subscriber + watch-time combo got our niche channel ready for monetization review without guesswork.',
    name: 'Hassan T.',
    role: 'YouTube operator',
    image: 'https://i.pravatar.cc/150?img=68',
  },
  {
    text: 'Support tickets with screenshots made everything clear. Felt like a real ops team, not a black box.',
    name: 'Fatima N.',
    role: 'Agency lead',
    image: 'https://i.pravatar.cc/150?img=32',
  },
  {
    text: 'Listed our channel for sale and got serious interest. Hand-off process was structured and professional.',
    name: 'Usman K.',
    role: 'Channel seller',
    image: 'https://i.pravatar.cc/150?img=59',
  },
  {
    text: 'Switched our whole network to the app. Postpaid for trusted accounts + prepaid wallet covers every case.',
    name: 'Ayesha M.',
    role: 'Multi-channel owner',
    image: 'https://i.pravatar.cc/150?img=25',
  },
]

export const faqs = [
  {
    q: 'What do you specialize in?',
    a: 'YouTube automation is our core — systems and delivery shaped by experience across hundreds of channels. Alongside that we offer watch time, subscribers, monetization packages, and a buy/sell marketplace in the mobile app.',
  },
  {
    q: 'How do I place an order?',
    a: 'Download the mobile app, create an account, top up your wallet (card, EasyPaisa, JazzCash, or Binance), then place an order for the service you need.',
  },
  {
    q: 'Do you help with monetization?',
    a: 'Yes. Our monetization package combines watch hours, subscribers, and a dedicated fee so your channel can progress toward YouTube Partner Program readiness — including India and other regions we support.',
  },
  {
    q: 'How can I contact you?',
    a: 'Use the Contact page to submit a query or complaint ticket, or open a support ticket inside the mobile app for order-related help.',
  },
]

/**
 * Automation page — what we do (then results below).
 * Category cards follow a visual-first grid; fill images in /public/results/.
 */
export const automationPitch = {
  eyebrow: 'What we do',
  headlineLead: 'Automation meets',
  headlineAccent: 'results',
  speech:
    'Success Studio is a YouTube automation studio first — systems, niches, and delivery shaped by experience across hundreds of channels. Growth services and marketplace sit alongside that core.',
  statement:
    'Beyond one-off orders, our automation practice builds channels that can grow, monetize, and exit — with analytics you can verify.',
  statementAccents: ['automation practice', 'monetize', 'analytics'],
} as const

/** Four visual pillars — VCASS-style category row */
export const automationCategories: {
  id: string
  label: string
  title: string
  body: string
  image: string
  pending: boolean
}[] = [
  {
    id: 'systems',
    label: 'Automation',
    title: 'Channel systems',
    body: 'Repeatable workflows for faceless and operator-led channels at scale.',
    image: '/results/category-automation.jpg',
    pending: false,
  },
  {
    id: 'monetization',
    label: 'Monetization',
    title: 'YPP unlocks',
    body: 'India and multi-region monetization paths with watch hours and subs.',
    image: '/results/category-monetization.jpg',
    pending: false,
  },
  {
    id: 'growth',
    label: 'Growth',
    title: 'Delivery ops',
    body: 'Watch time, subscribers, and packages ordered and tracked in the app.',
    image: '/results/category-growth.jpg',
    pending: false,
  },
  {
    id: 'marketplace',
    label: 'Marketplace',
    title: 'Buy & sell',
    body: 'Verified channel listings with analytics and ownership transfer.',
    image: '/results/category-marketplace.jpg',
    pending: false,
  },
]

/** Headline stats — replace `value` when you have real numbers. */
export const resultHighlights: {
  id: string
  value: string
  label: string
  hint: string
}[] = [
  {
    id: 'channels',
    value: '100+',
    label: 'Channels experience',
    hint: 'Automation & growth across hundreds of channels',
  },
  {
    id: 'monetized',
    value: '—',
    label: 'Channels monetized',
    hint: 'Add your total YPP unlocks',
  },
  {
    id: 'automation',
    value: '—',
    label: 'Automation deliveries',
    hint: 'Orders / channels run via automation',
  },
  {
    id: 'watch-hours',
    value: '—',
    label: 'Watch hours delivered',
    hint: 'Qualifying long-form hours',
  },
]

/**
 * Channel case studies — drop screenshots in /public/results/
 * and fill metrics when ready. `pending: true` shows a “awaiting proof” frame.
 */
export const channelResults: {
  id: string
  name: string
  niche: string
  region: string
  status: 'Monetized' | 'Automation live' | 'Listed for sale' | 'In progress'
  summary: string
  pending: boolean
  metrics: {
    subscribers: string
    watchHours: string
    views: string
    revenue: string
    ratio: string
  }
  analyticsImage: string
  monetizationImage: string
}[] = [
  {
    id: 'case-1',
    name: 'Featured channel #1',
    niche: 'Niche TBD',
    region: 'India',
    status: 'Monetized',
    summary:
      'Placeholder for your first monetized automation channel — swap name, niche, metrics, and Studio screenshots.',
    pending: true,
    metrics: {
      subscribers: '—',
      watchHours: '—',
      views: '—',
      revenue: '—',
      ratio: '—',
    },
    analyticsImage: '/results/case-1-analytics.jpg',
    monetizationImage: '/results/case-1-monetization.jpg',
  },
  {
    id: 'case-2',
    name: 'Featured channel #2',
    niche: 'Niche TBD',
    region: 'Pakistan / Global',
    status: 'Automation live',
    summary:
      'Placeholder for an automation result — growth curve, retention, and delivery ratios.',
    pending: true,
    metrics: {
      subscribers: '—',
      watchHours: '—',
      views: '—',
      revenue: '—',
      ratio: '—',
    },
    analyticsImage: '/results/case-2-analytics.jpg',
    monetizationImage: '/results/case-2-monetization.jpg',
  },
  {
    id: 'case-3',
    name: 'Featured channel #3',
    niche: 'Niche TBD',
    region: 'Marketplace',
    status: 'Listed for sale',
    summary:
      'Placeholder for a successful channel available or previously sold — analytics + transfer story.',
    pending: true,
    metrics: {
      subscribers: '—',
      watchHours: '—',
      views: '—',
      revenue: '—',
      ratio: '—',
    },
    analyticsImage: '/results/case-3-analytics.jpg',
    monetizationImage: '/results/case-3-monetization.jpg',
  },
]

/** Monetization proof slots (India YPP, AdSense, etc.). */
export const monetizationProof: {
  id: string
  title: string
  region: string
  body: string
  image: string
  pending: boolean
}[] = [
  {
    id: 'india-ypp',
    title: 'India channel monetization',
    region: 'India',
    body: 'Slot for India YPP / monetization approval proof and delivery notes.',
    image: '/results/monetization-india.jpg',
    pending: true,
  },
  {
    id: 'global-ypp',
    title: 'Partner Program unlocks',
    region: 'Multi-region',
    body: 'Slot for additional monetization certificates and Studio confirmations.',
    image: '/results/monetization-global.jpg',
    pending: true,
  },
  {
    id: 'adsense',
    title: 'Revenue & payout proof',
    region: 'AdSense / YPP',
    body: 'Slot for earnings screenshots and payout milestones you choose to share.',
    image: '/results/monetization-revenue.jpg',
    pending: true,
  },
]

/** Ratio & analytics benchmarks — fill when you have real Studio numbers. */
export const ratioAnalytics: {
  id: string
  label: string
  value: string
  description: string
}[] = [
  {
    id: 'watch-sub',
    label: 'Watch hours / subscriber',
    value: '—',
    description: 'Typical qualifying-hours efficiency on delivered campaigns.',
  },
  {
    id: 'retention',
    label: 'Avg. retention window',
    value: '—',
    description: 'Audience retention band we target on automation uploads.',
  },
  {
    id: 'ctr',
    label: 'Thumbnail CTR band',
    value: '—',
    description: 'Click-through range on performing thumbnails / packaging.',
  },
  {
    id: 'rpm',
    label: 'RPM / revenue band',
    value: '—',
    description: 'Monetized niche RPM range from channels you operate or sold.',
  },
]

/** Extra analytics screenshot gallery — filenames under /public/results/ */
export const analyticsGallery: {
  id: string
  title: string
  caption: string
  image: string
  pending: boolean
}[] = [
  {
    id: 'analytics-overview',
    title: 'Studio overview',
    caption: 'Drop a channel analytics overview screenshot here.',
    image: '/results/analytics-overview.jpg',
    pending: true,
  },
  {
    id: 'analytics-audience',
    title: 'Audience & geography',
    caption: 'Audience / country mix for a featured automation channel.',
    image: '/results/analytics-audience.jpg',
    pending: true,
  },
  {
    id: 'analytics-growth',
    title: 'Growth curve',
    caption: 'Subscribers / watch-time growth over a delivery window.',
    image: '/results/analytics-growth.jpg',
    pending: true,
  },
]
