export type DayName =
  | "Monday"
  | "Tuesday"
  | "Wednesday"
  | "Thursday"
  | "Friday"
  | "Saturday"
  | "Sunday"

export interface TimeSlot {
  id: string
  start: string
  end: string
}

export interface DayAvailability {
  day: DayName
  enabled: boolean
  slots: TimeSlot[]
}

export interface UnavailableRange {
  id: string
  monthShort: string
  dayRange: string
  title: string
  subtitle: string
  days: number[]
}

export interface BookingRules {
  breakBetweenCalls: string
  noticeBeforeBooking: string
  bookUpTo: string
}

export interface CalendarConflict {
  id: string
  name: string
  when: string
  type: "Video" | "Voice"
  dayOfMonth: number
}

export interface PricingTier {
  id: string
  title: string
  description: string
  duration: string
  priceInr: number
  enabled: boolean
}

export const TIMEZONE_OPTIONS = [
  "Asia/Kolkata (IST)",
  "America/New_York (EST)",
  "Europe/London (GMT)",
  "Asia/Dubai (GST)",
  "Asia/Singapore (SGT)",
]

export const TIME_OPTIONS = [
  "9:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "1:00 PM",
  "2:00 PM",
  "3:00 PM",
  "4:00 PM",
  "5:00 PM",
  "6:00 PM",
  "6:30 PM",
  "7:00 PM",
  "7:30 PM",
  "8:00 PM",
  "8:30 PM",
  "9:00 PM",
]

export const INITIAL_WEEKLY_HOURS: DayAvailability[] = [
  {
    day: "Monday",
    enabled: true,
    slots: [
      { id: "mon-1", start: "10:00 AM", end: "1:00 PM" },
      { id: "mon-2", start: "3:00 PM", end: "6:00 PM" },
    ],
  },
  {
    day: "Tuesday",
    enabled: true,
    slots: [
      { id: "tue-1", start: "10:00 AM", end: "1:00 PM" },
      { id: "tue-2", start: "2:00 PM", end: "6:00 PM" },
    ],
  },
  {
    day: "Wednesday",
    enabled: true,
    slots: [{ id: "wed-1", start: "10:00 AM", end: "6:00 PM" }],
  },
  {
    day: "Thursday",
    enabled: true,
    slots: [
      { id: "thu-1", start: "11:00 AM", end: "1:00 PM" },
      { id: "thu-2", start: "2:00 PM", end: "6:00 PM" },
    ],
  },
  {
    day: "Friday",
    enabled: true,
    slots: [{ id: "fri-1", start: "10:00 AM", end: "4:00 PM" }],
  },
  {
    day: "Saturday",
    enabled: true,
    slots: [{ id: "sat-1", start: "11:00 AM", end: "2:00 PM" }],
  },
  {
    day: "Sunday",
    enabled: false,
    slots: [{ id: "sun-1", start: "10:00 AM", end: "1:00 PM" }],
  },
]

export const INITIAL_UNAVAILABLE_DAYS: UnavailableRange[] = [
  {
    id: "unavail-1",
    monthShort: "OCT",
    dayRange: "15–18",
    title: "Travelling",
    subtitle: "Unavailable all day",
    days: [15, 16, 17, 18],
  },
]

export const RECOMMENDED_BOOKING_RULES: BookingRules = {
  breakBetweenCalls: "15 min",
  noticeBeforeBooking: "24 hours",
  bookUpTo: "30 days ahead",
}

export const BREAK_OPTIONS = ["No break", "15 min", "30 min", "45 min"]
export const NOTICE_OPTIONS = ["2 hours", "12 hours", "24 hours", "48 hours"]
export const BOOK_UP_TO_OPTIONS = [
  "14 days ahead",
  "30 days ahead",
  "60 days ahead",
  "90 days ahead",
]

export const OCTOBER_2026_CONFLICTS: CalendarConflict[] = [
  {
    id: "conf-1",
    name: "Ananya Rao",
    when: "Wed, Oct 21 · 6:00 PM",
    type: "Voice",
    dayOfMonth: 21,
  },
  {
    id: "conf-2",
    name: "Mamaearth",
    when: "Thu, Oct 22 · 2:00 PM",
    type: "Video",
    dayOfMonth: 22,
  },
]

export const INITIAL_PRICING_TIERS: PricingTier[] = [
  {
    id: "tier-video-30",
    title: "1:1 Video Call",
    description: "Face-to-face video session with fans or brand partners.",
    duration: "30 min",
    priceInr: 1500,
    enabled: true,
  },
  {
    id: "tier-voice-15",
    title: "Quick Voice Call",
    description: "Audio-only Q&A, feedback, or quick advice session.",
    duration: "15 min",
    priceInr: 800,
    enabled: true,
  },
  {
    id: "tier-brand-45",
    title: "Brand Discovery Call",
    description: "Campaign briefing, deliverables, and sponsorship alignment.",
    duration: "45 min",
    priceInr: 3500,
    enabled: true,
  },
]
