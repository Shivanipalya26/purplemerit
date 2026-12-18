"use client"

import { Clock, Mic, MoreHorizontal, Video } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import type { UpcomingCall } from "@/data/bookings"
import { cn } from "@/lib/utils"

interface UpcomingCallRowProps {
  call: UpcomingCall
  menuOpen: boolean
  onToggleMenu: () => void
  onCancelCall: (id: string) => void
}

export function UpcomingCallRow({
  call,
  menuOpen,
  onToggleMenu,
  onCancelCall,
}: UpcomingCallRowProps) {
  const isToday = call.weekday === "TODAY"
  const TypeIcon = call.callType === "Video" ? Video : Mic

  return (
    <div className="relative flex items-center justify-between gap-3 px-4 py-3.5">
      <div className="flex items-center gap-3.5">
        <div
          className={cn(
            "flex h-11 w-10 shrink-0 flex-col items-center justify-center rounded-lg border text-center",
            isToday
              ? "border-neutral-900 bg-neutral-900 text-white"
              : "border-neutral-200 bg-white text-neutral-800"
          )}
        >
          <span
            className={cn(
              "text-[8px] font-semibold uppercase tracking-wider",
              isToday ? "text-neutral-300" : "text-neutral-400"
            )}
          >
            {call.weekday}
          </span>
          <span className="text-sm font-bold leading-tight">{call.monthDay}</span>
        </div>

        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-neutral-100 text-xs font-semibold text-neutral-700">
          {call.initials}
        </span>

        <div>
          <p className="text-xs font-semibold text-neutral-900">{call.callerName}</p>
          <p className="mt-0.5 flex items-center gap-1 text-[11px] text-neutral-500">
            <TypeIcon className="size-3" aria-hidden="true" />
            <span>
              {call.timeRange} · {call.callType} · {call.durationMin} min · ₹
              {call.priceInr.toLocaleString("en-IN")}
            </span>
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        {call.status === "soon" && (
          <>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-medium text-emerald-700">
              <Clock className="size-3" aria-hidden="true" />
              {call.startsInLabel}
            </span>
            <Button
              type="button"
              size="sm"
              onClick={() => toast.success(`Joining lobby for ${call.callerName}`)}
              className="h-8 gap-1.5 bg-neutral-900 px-3 text-xs font-medium text-white hover:bg-neutral-800"
            >
              <Video className="size-3" aria-hidden="true" />
              Join
            </Button>
          </>
        )}

        {call.status === "live" && (
          <>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-2.5 py-1 text-[11px] font-medium text-red-600">
              <span className="size-1.5 rounded-full bg-red-500" />
              Live
            </span>
            <Button
              type="button"
              size="sm"
              onClick={() => toast.success(`Joining call with ${call.callerName}`)}
              className="h-8 gap-1.5 bg-red-500 px-3 text-xs font-medium text-white hover:bg-red-600"
            >
              <Video className="size-3" aria-hidden="true" />
              Join now
            </Button>
          </>
        )}

        {call.status === "scheduled" && call.startsInLabel && (
          <span className="inline-flex items-center gap-1 text-[11px] text-neutral-500">
            <Clock className="size-3" aria-hidden="true" />
            {call.startsInLabel}
          </span>
        )}

        {call.status === "scheduled" && !call.startsInLabel && (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() =>
              toast.info(call.callerName, { description: call.fullDateLabel })
            }
            className="h-7 px-2.5 text-[11px] font-medium"
          >
            Details
          </Button>
        )}

        <div className="relative">
          <button
            type="button"
            aria-label={`More actions for ${call.callerName}`}
            onClick={onToggleMenu}
            className="rounded-md p-1 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-700"
          >
            <MoreHorizontal className="size-4" />
          </button>

          {menuOpen && (
            <div className="absolute right-0 top-8 z-20 w-36 rounded-lg border border-neutral-200 bg-white py-1 shadow-lg">
              <button
                type="button"
                onClick={() => {
                  onToggleMenu()
                  toast.info(call.callerName, { description: call.fullDateLabel })
                }}
                className="block w-full px-3 py-1.5 text-left text-xs text-neutral-700 hover:bg-neutral-50"
              >
                View details
              </button>
              <button
                type="button"
                onClick={() => {
                  onToggleMenu()
                  onCancelCall(call.id)
                }}
                className="block w-full px-3 py-1.5 text-left text-xs font-medium text-red-600 hover:bg-red-50"
              >
                Cancel call
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
