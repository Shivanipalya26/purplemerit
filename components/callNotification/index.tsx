"use client"

import { Video, X } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { useBookingsStore } from "@/store/bookings"

export function CallNotification() {
  const mode = useBookingsStore((s) => s.notificationMode)
  const upcoming = useBookingsStore((s) => s.upcoming)
  const setNotificationMode = useBookingsStore((s) => s.setNotificationMode)

  if (mode === "none" || upcoming.length === 0) return null

  const nextCall = upcoming[0]
  const firstName = nextCall.callerName.split(" ")[0]

  if (mode === "upcoming") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="fixed right-6 top-6 z-50 w-[320px] rounded-xl border border-neutral-200 bg-white p-4 shadow-xl"
      >
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-start gap-2.5">
            <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-neutral-100 text-xs font-semibold text-neutral-800">
              {nextCall.initials}
            </span>
            <div>
              <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-amber-600">
                <span className="size-1.5 rounded-full bg-amber-500" />
                Starts in 10 min
              </p>
              <p className="mt-0.5 text-xs font-semibold text-neutral-900">
                Your call with {firstName} is coming up
              </p>
              <p className="mt-0.5 text-[11px] text-neutral-500">
                {nextCall.callerName} · {nextCall.callType} · {nextCall.durationMin} min
              </p>
            </div>
          </div>
          <button
            type="button"
            aria-label="Close notification"
            onClick={() => setNotificationMode("none")}
            className="rounded p-0.5 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-700"
          >
            <X className="size-3.5" />
          </button>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => {
              setNotificationMode("none")
              toast.info("We'll remind you 5 minutes before the call")
            }}
            className="h-8 text-[11px] font-medium"
          >
            Remind me in 5 min
          </Button>
          <Button
            type="button"
            size="sm"
            onClick={() =>
              toast.success(`Opening lobby for ${nextCall.callerName}`)
            }
            className="h-8 gap-1.5 bg-neutral-900 text-[11px] font-medium text-white hover:bg-neutral-800"
          >
            <Video className="size-3" aria-hidden="true" />
            Open lobby
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed right-6 top-6 z-50 w-[320px] rounded-xl border border-neutral-200 bg-white p-4 shadow-xl"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-start gap-2.5">
          <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-neutral-100 text-xs font-semibold text-neutral-800">
            {nextCall.initials}
          </span>
          <div>
            <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-red-600">
              <span className="size-1.5 rounded-full bg-red-500" />
              Live now
            </p>
            <p className="mt-0.5 text-xs font-semibold text-neutral-900">
              {firstName} is waiting — your call has started
            </p>
            <p className="mt-0.5 text-[11px] text-neutral-500">
              {nextCall.callerName} · {nextCall.callType} · {nextCall.durationMin} min
            </p>
          </div>
        </div>
        <button
          type="button"
          aria-label="Close notification"
          onClick={() => setNotificationMode("none")}
          className="rounded p-0.5 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-700"
        >
          <X className="size-3.5" />
        </button>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => setNotificationMode("none")}
          className="h-8 text-[11px] font-medium"
        >
          Dismiss
        </Button>
        <Button
          type="button"
          size="sm"
          onClick={() => toast.success(`Joining call with ${nextCall.callerName}`)}
          className="h-8 gap-1.5 bg-red-500 text-[11px] font-medium text-white hover:bg-red-600"
        >
          <Video className="size-3" aria-hidden="true" />
          Join now
        </Button>
      </div>
    </div>
  )
}
