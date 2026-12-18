"use client"

import { useState } from "react"
import Link from "next/link"
import { Calendar, Check, ChevronRight, Sparkles } from "lucide-react"
import { toast } from "sonner"

import { BookingLinkCard } from "@/components/bookingLinkCard"
import { StatCard } from "@/components/statCard"
import { Button } from "@/components/ui/button"
import {
  AI_AGENT_SUMMARY,
  BOOKING_LINK_FALLBACK,
  BOOKING_STATS,
  type CallRequest,
} from "@/data/bookings"
import { useAuthSession } from "@/store/auth"
import { useBookingsStore } from "@/store/bookings"
import { CallRequestCard } from "./callRequestCard"
import { DeclineRequestModal } from "./declineRequestModal"
import { FirstTimeHero } from "./firstTimeHero"
import { NextCallCard } from "./nextCallCard"
import { RequestDetailsDrawer } from "./requestDetailsDrawer"
import { UpcomingCallRow } from "./upcomingCallRow"

export function BookingsScreen() {
  const user = useAuthSession((s) => s.user)
  const hasSetupBookings = useBookingsStore((s) => s.hasSetupBookings)
  const requests = useBookingsStore((s) => s.requests)
  const upcoming = useBookingsStore((s) => s.upcoming)
  const lastDeclined = useBookingsStore((s) => s.lastDeclined)
  const notificationMode = useBookingsStore((s) => s.notificationMode)

  const acceptRequest = useBookingsStore((s) => s.acceptRequest)
  const declineRequest = useBookingsStore((s) => s.declineRequest)
  const undoLastDecline = useBookingsStore((s) => s.undoLastDecline)
  const cancelUpcomingCall = useBookingsStore((s) => s.cancelUpcomingCall)
  const cancelAllUpcoming = useBookingsStore((s) => s.cancelAllUpcoming)

  const [selectedRequest, setSelectedRequest] = useState<CallRequest | null>(null)
  const [declineTarget, setDeclineTarget] = useState<CallRequest | null>(null)
  const [openMenuId, setOpenMenuId] = useState<string | null>(null)
  const [showRefundPill, setShowRefundPill] = useState(false)

  const bookingUrl = user?.username
    ? `creator.link/${user.username}`
    : BOOKING_LINK_FALLBACK

  if (!hasSetupBookings) {
    return <FirstTimeHero />
  }

  function handleAccept(req: CallRequest) {
    acceptRequest(req.id)
    setSelectedRequest(null)
    setShowRefundPill(false)
    toast.success(`Accepted ${req.requesterName}`, {
      description: `${req.dateLabel} · ${req.timeRange} added to Upcoming`,
    })
  }

  function handleConfirmDecline(req: CallRequest) {
    declineRequest(req.id)
    setDeclineTarget(null)
    setSelectedRequest(null)
    setShowRefundPill(true)
  }

  function handleUndoDecline() {
    undoLastDecline()
    setShowRefundPill(false)
    toast.success("Request restored")
  }

  return (
    <div className="relative space-y-6 pb-16 bg-white">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-neutral-900">
            Bookings
          </h1>
          <p className="mt-1 text-sm text-neutral-500">
            Manage 1:1 call requests from fans and brands, and your upcoming calls.
          </p>
        </div>

        <div>
          <Button
            asChild
            variant="outline"
            className="h-9 border-neutral-200 bg-white px-3.5 text-sm font-semibold text-neutral-900 hover:bg-neutral-50"
          >
            <Link href="/dashboard/bookings/availability">
              <Calendar className="size-4" />
              Manage availability &amp; Pricing
            </Link>
          </Button>
        </div>
      </header>

      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {BOOKING_STATS.map((stat) => (
          <StatCard key={stat.id} stat={stat} />
        ))}
      </section>

      <div className="grid min-w-0 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_290px]">
        <div className="min-w-0 space-y-6">
          <section>
            <div className="mb-3">
              <div className="mb-4 flex justify-end">
                <button
                  type="button"
                  onClick={() => toast.info("Showing past calls history")}
                  className="inline-flex items-center gap-0.5 text-[13px] font-medium text-[#353241] hover:text-neutral-900"
                >
                  Past calls
                  <ChevronRight className="size-3.5" aria-hidden="true" />
                </button>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <h2 className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                    Needs your response
                  </h2>
                  <span className="flex size-5 items-center justify-center rounded-full bg-neutral-100 text-[10px] font-semibold text-neutral-700">
                    {requests.length}
                  </span>
                </div>

                <span className="text-xs text-[#8A8A96]">
                  Unanswered requests expire after 48h, or 2h before the call.
                </span>
              </div>
            </div>

            {requests.length === 0 ? (
              <div className="rounded-xl border border-dashed border-neutral-200 bg-white p-6 text-center text-xs text-neutral-500">
                All caught up! No pending booking requests right now.
              </div>
            ) : (
              <div className="space-y-3">
                {requests.map((req) => (
                  <CallRequestCard
                    key={req.id}
                    request={req}
                    onViewDetails={setSelectedRequest}
                    onDecline={setDeclineTarget}
                    onAccept={handleAccept}
                  />
                ))}
              </div>
            )}
          </section>

          <section>
            <div className="mb-3 flex items-center gap-2">
              <h2 className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                Upcoming
              </h2>
              <span className="flex size-5 items-center justify-center rounded-full bg-neutral-100 text-[10px] font-semibold text-neutral-700">
                {upcoming.length}
              </span>
            </div>

            {upcoming.length === 0 ? (
              <div className="rounded-xl border border-dashed border-neutral-200 bg-white p-6 text-center text-xs text-neutral-500">
                No upcoming calls scheduled.
              </div>
            ) : (
              <div className="divide-y divide-neutral-100 rounded-xl border border-neutral-200/80 bg-white shadow-2xs">
                {upcoming.map((call) => (
                  <UpcomingCallRow
                    key={call.id}
                    call={call}
                    menuOpen={openMenuId === call.id}
                    onToggleMenu={() => {
                      setOpenMenuId((prev) => (prev === call.id ? null : call.id))
                    }}
                    onCancelCall={(id) => {
                      cancelUpcomingCall(id)
                      toast.success("Call cancelled")
                    }}
                  />
                ))}
              </div>
            )}

            {upcoming.length > 0 && (
              <div className="mt-5 flex justify-center">
                <Button
                  type="button"
                  onClick={() => {
                    cancelAllUpcoming()
                    toast.success("All upcoming calls cancelled")
                  }}
                  className="h-9 bg-red-500 px-4 text-xs font-semibold text-white hover:bg-red-600"
                >
                  Cancel all upcoming calls
                </Button>
              </div>
            )}
          </section>
        </div>

        <aside className="space-y-3">
          <NextCallCard call={upcoming[0]} />

          <div className="flex items-center justify-between gap-2 rounded-xl border border-neutral-200/80 bg-white p-3.5 shadow-2xs">
            <div className="flex items-start gap-2.5">
              <Sparkles
                className="mt-0.5 size-4 shrink-0 text-neutral-500"
                aria-hidden="true"
              />
              <p className="text-[11px] font-medium leading-snug text-neutral-700">
                {AI_AGENT_SUMMARY.headline}
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                toast.info("Brand AI Agent", {
                  description: "Zomato & Lenskart summaries ready.",
                })
              }
              className="inline-flex shrink-0 items-center text-[11px] font-semibold text-neutral-800 hover:underline"
            >
              View all
              <ChevronRight className="size-3" aria-hidden="true" />
            </button>
          </div>

          <BookingLinkCard
            url={bookingUrl}
            label="Your booking link"
            description="One link for everyone — bio, stories, emails, media kit. Fans pick a time and pay; brands share what they want and tell you who they are when booking."
          />
        </aside>
      </div>

      {showRefundPill && lastDeclined && (
        <div className="fixed bottom-6 left-1/2 z-40 flex -translate-x-1/2 items-center gap-3 rounded-full bg-emerald-600 px-4 py-2 text-xs font-medium text-white shadow-lg">
          <Check className="size-3.5" aria-hidden="true" />
          <span>
            Request declined · {lastDeclined.request.requesterName.split(" ")[0]} is
            refunded ₹{lastDeclined.request.priceInr.toLocaleString("en-IN")}
          </span>
          <button
            type="button"
            onClick={handleUndoDecline}
            className="font-semibold underline underline-offset-2 hover:text-emerald-100"
          >
            Undo
          </button>
        </div>
      )}

      <RequestDetailsDrawer
        request={selectedRequest}
        onClose={() => setSelectedRequest(null)}
        onDecline={(req) => {
          setSelectedRequest(null)
          setDeclineTarget(req)
        }}
        onAccept={handleAccept}
      />

      <DeclineRequestModal
        key={declineTarget?.id ?? "none"}
        request={declineTarget}
        onClose={() => setDeclineTarget(null)}
        onConfirmDecline={handleConfirmDecline}
      />
    </div>
  )
}
