export interface BookingStat {
  id: string
  label: string
  value: string
  delta: string
  icon: "stream" | "video" | "audio" | "calendar"
}

export interface CallRequest {
  id: string
  requesterName: string
  initials: string
  handle: string
  category: "fan" | "brand"
  callType: "Video" | "Voice"
  durationMin: number
  priceInr: number
  customerTag: string
  memberSince: string
  respondIn: string
  dateLabel: string
  timeRange: string
  conflictNote?: string
  message?: string
}

export interface UpcomingCall {
  id: string
  monthDay: string
  weekday: string
  callerName: string
  initials: string
  callType: "Video" | "Voice"
  durationMin: number
  priceInr: number
  timeRange: string
  startsInLabel?: string
  status: "scheduled" | "soon" | "live"
  fullDateLabel: string
}

export type CallNotificationMode = "none" | "upcoming" | "live"

export const BOOKING_STATS: BookingStat[] = [
  {
    id: "streams",
    label: "Total live streams",
    value: "1,000",
    delta: "+12 from last week",
    icon: "stream",
  },
  {
    id: "video",
    label: "Total video calls",
    value: "1,000",
    delta: "+12 from last week",
    icon: "video",
  },
  {
    id: "audio",
    label: "Total audio calls",
    value: "1,000",
    delta: "+12 from last week",
    icon: "audio",
  },
  {
    id: "bookings",
    label: "Total bookings",
    value: "1,000",
    delta: "+12 from last week",
    icon: "calendar",
  },
]

export const INITIAL_CALL_REQUESTS: CallRequest[] = [
  {
    id: "req-priya",
    requesterName: "Priya Sharma",
    initials: "P",
    handle: "@priya.wellness",
    category: "fan",
    callType: "Video",
    durationMin: 30,
    priceInr: 1500,
    customerTag: "First-time booking",
    memberSince: "Fan since Aug 2026",
    respondIn: "Respond in 22h",
    dateLabel: "Thu, Oct 8",
    timeRange: "4:00 – 4:30 PM",
    conflictNote: "1 other request for this time · the first one you accept gets the slot",
    message:
      '"Excited to chat about my wellness routine — first time booking! I\'d love tips on building a morning habit."',
  },
  {
    id: "req-rohan",
    requesterName: "Rohan Mehta",
    initials: "R",
    handle: "@rohan.lifts",
    category: "fan",
    callType: "Voice",
    durationMin: 15,
    priceInr: 800,
    customerTag: "Booked 2 calls before",
    memberSince: "Fan since Mar 2026",
    respondIn: "Respond in 40h",
    dateLabel: "Fri, Oct 9",
    timeRange: "11:00 – 11:15 AM",
    message: '"Quick fitness Q&A, following up on your last reel."',
  },
]

export const INITIAL_UPCOMING_CALLS: UpcomingCall[] = [
  {
    id: "up-kabir",
    monthDay: "5",
    weekday: "TODAY",
    callerName: "Kabir Singh",
    initials: "K",
    callType: "Video",
    durationMin: 30,
    priceInr: 1500,
    timeRange: "4:00 – 4:30 PM",
    startsInLabel: "Starts in 2h 15m",
    status: "scheduled",
    fullDateLabel: "Today · 4:00 PM · Video · 30 min",
  },
  {
    id: "up-ananya",
    monthDay: "7",
    weekday: "WED",
    callerName: "Ananya Rao",
    initials: "A",
    callType: "Voice",
    durationMin: 15,
    priceInr: 800,
    timeRange: "6:00 – 6:15 PM",
    status: "scheduled",
    fullDateLabel: "Wed, Oct 7 · 6:00 PM · Voice · 15 min",
  },
  {
    id: "up-meera",
    monthDay: "10",
    weekday: "SAT",
    callerName: "Meera Iyer",
    initials: "M",
    callType: "Video",
    durationMin: 30,
    priceInr: 1500,
    timeRange: "12:00 – 12:30 PM",
    status: "scheduled",
    fullDateLabel: "Sat, Oct 10 · 12:00 PM · Video · 30 min",
  },
]

export const DECLINE_REASONS = [
  "I'm not available then",
  "Not something I offer",
  "Fully booked this week",
  "Other",
]

export const HERO_PREVIEW_DATA = {
  eyebrow: "BOOKINGS · 1:1 CALLS",
  title: "Get paid for your time, and let brands come to you",
  description:
    "Fans book paid video or voice calls with you. Brands book calls to talk collabs. You set the hours and prices — and approve every request.",
  ctaLabel: "Set up bookings",
  footnote: "Takes about 3 minutes. Nothing goes live until you share your link.",
  mockCard: {
    initials: "P",
    name: "Priya Sharma",
    meta: "Video · 30 min · Thu 4:00 PM",
    price: "₹1,500",
    brandChip: "Nike wants a collab call",
  },
  steps: [
    {
      step: 1,
      title: "Set your hours & prices",
      description:
        "Pick when people can book you and what each call costs — all on one page.",
      cta: "Set hours & prices",
      optional: false,
    },
    {
      step: 2,
      title: "Let AI take brand calls",
      description:
        "Your AI agent talks in your voice, finds out budget and timeline, and sends you a summary.",
      optional: true,
    },
  ],
}

export const AI_AGENT_SUMMARY = {
  headline: "Your AI agent spoke with 2 brands — Zomato and Lenskart",
}

export const BOOKING_LINK_FALLBACK = "creator.link/aisha"
