import { create } from "zustand"
import {
  INITIAL_CALL_REQUESTS,
  INITIAL_UPCOMING_CALLS,
  type CallNotificationMode,
  type CallRequest,
  type UpcomingCall,
} from "@/data/bookings"
import {
  INITIAL_PRICING_TIERS,
  INITIAL_UNAVAILABLE_DAYS,
  INITIAL_WEEKLY_HOURS,
  RECOMMENDED_BOOKING_RULES,
  type BookingRules,
  type DayAvailability,
  type PricingTier,
  type UnavailableRange,
} from "@/data/availability"

interface BookingsStore {
  hasSetupBookings: boolean
  requests: CallRequest[]
  upcoming: UpcomingCall[]
  lastDeclined: { request: CallRequest; index: number } | null
  notificationMode: CallNotificationMode

  timezone: string
  weeklyHours: DayAvailability[]
  unavailableDays: UnavailableRange[]
  bookingRules: BookingRules
  pricingTiers: PricingTier[]

  completeSetup: () => void
  resetToFirstTime: () => void
  acceptRequest: (id: string) => CallRequest | null
  declineRequest: (id: string) => CallRequest | null
  undoLastDecline: () => void
  cancelUpcomingCall: (id: string) => void
  cancelAllUpcoming: () => void
  setNotificationMode: (mode: CallNotificationMode) => void

  saveAvailability: (patch: {
    timezone: string
    weeklyHours: DayAvailability[]
    unavailableDays: UnavailableRange[]
    bookingRules: BookingRules
    pricingTiers: PricingTier[]
  }) => void
}

export const useBookingsStore = create<BookingsStore>((set, get) => ({
  hasSetupBookings: false,
  requests: INITIAL_CALL_REQUESTS,
  upcoming: INITIAL_UPCOMING_CALLS,
  lastDeclined: null,
  notificationMode: "none",

  timezone: "Asia/Kolkata (IST)",
  weeklyHours: INITIAL_WEEKLY_HOURS,
  unavailableDays: INITIAL_UNAVAILABLE_DAYS,
  bookingRules: RECOMMENDED_BOOKING_RULES,
  pricingTiers: INITIAL_PRICING_TIERS,

  completeSetup: () => set({ hasSetupBookings: true }),
  resetToFirstTime: () => set({ hasSetupBookings: false }),

  acceptRequest: (id) => {
    const { requests, upcoming } = get()
    const target = requests.find((r) => r.id === id) ?? null
    if (!target) return null

    const newUpcoming: UpcomingCall = {
      id: `up-${target.id}`,
      monthDay: target.dateLabel.replace(/\D/g, "") || "8",
      weekday: target.dateLabel.split(",")[0]?.toUpperCase() || "THU",
      callerName: target.requesterName,
      initials: target.initials,
      callType: target.callType,
      durationMin: target.durationMin,
      priceInr: target.priceInr,
      timeRange: target.timeRange,
      status: "scheduled",
      fullDateLabel: `${target.dateLabel} · ${target.timeRange}`,
    }

    set({
      requests: requests.filter((r) => r.id !== id),
      upcoming: [...upcoming, newUpcoming],
      lastDeclined: null,
    })
    return target
  },

  declineRequest: (id) => {
    const { requests } = get()
    const index = requests.findIndex((r) => r.id === id)
    if (index === -1) return null
    const target = requests[index]
    set({
      requests: requests.filter((r) => r.id !== id),
      lastDeclined: { request: target, index },
    })
    return target
  },

  undoLastDecline: () => {
    const { lastDeclined, requests } = get()
    if (!lastDeclined) return
    const next = [...requests]
    next.splice(lastDeclined.index, 0, lastDeclined.request)
    set({ requests: next, lastDeclined: null })
  },

  cancelUpcomingCall: (id) =>
    set((state) => ({
      upcoming: state.upcoming.filter((c) => c.id !== id),
    })),

  cancelAllUpcoming: () => set({ upcoming: [] }),

  setNotificationMode: (notificationMode) =>
    set((state) => ({
      notificationMode,
      upcoming: state.upcoming.map((c, idx) => {
        if (idx !== 0) return c
        if (notificationMode === "upcoming") {
          return { ...c, status: "soon", startsInLabel: "Starts in 8 min" }
        }
        if (notificationMode === "live") {
          return { ...c, status: "live", startsInLabel: "Live" }
        }
        return { ...c, status: "scheduled", startsInLabel: "Starts in 2h 15m" }
      }),
    })),

  saveAvailability: (patch) =>
    set({
      hasSetupBookings: true,
      ...patch,
    }),
}))
