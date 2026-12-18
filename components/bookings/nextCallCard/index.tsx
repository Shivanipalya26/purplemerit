"use client"

import { Video } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import type { UpcomingCall } from "@/data/bookings"

export function NextCallCard({ call }: { call?: UpcomingCall }) {
  if (!call) {
    return (
      <div className="rounded-2xl bg-[#111113] p-4 text-white">
        <p className="text-[11px] text-neutral-400">Next call</p>
        <p className="mt-2 text-xs font-medium text-neutral-300">
          No upcoming calls scheduled
        </p>
      </div>
    )
  }

  const isSoon = call.status === "soon"
  const isLive = call.status === "live"
  const firstName = call.callerName.split(" ")[0]

  return (
    <div className="rounded-2xl bg-[#111113] p-4 text-white shadow-sm">
      <div className="flex items-center justify-between text-[11px]">
        <div className='bg-[#2E2D34] py-1 px-2.5 rounded-full'>
          <span className="inline-flex items-center gap-1.5 text-neutral-300">
            {isLive && <span className="size-1.5 rounded-full bg-red-500" />}
            {isLive ? "Live now" : "Next call"}
          </span>
        </div>
        <span className={isLive ? "font-medium text-red-300" : "text-neutral-300"}>
          {isLive ? "Started 2 min ago" : isSoon ? "in 8 min" : "in 2h 15m"}
        </span>
      </div>

      <div className="mt-3 flex items-center gap-2.5">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-xs font-semibold text-white">
          {call.initials}
        </span>
        <div>
          <p className="text-xs font-semibold text-white">{call.callerName}</p>
          <p className="text-[11px] text-neutral-400">{call.fullDateLabel}</p>
        </div>
      </div>

      {isLive ? (
        <Button
          type="button"
          onClick={() => toast.success(`Joining call with ${call.callerName}`)}
          className="mt-3.5 h-9 w-full gap-1.5 bg-red-500 text-xs font-semibold text-white hover:bg-red-600"
        >
          <Video className="size-3.5" aria-hidden="true" />
          Join now
        </Button>
      ) : isSoon ? (
        <Button
          type="button"
          onClick={() => toast.success(`Opening lobby for ${call.callerName}`)}
          className="mt-3.5 h-9 w-full bg-white text-xs font-semibold text-neutral-900 hover:bg-neutral-100"
        >
          Join call
        </Button>
      ) : (
        <div className="mt-3.5 rounded-lg bg-white/10 py-2 text-center text-xs font-medium text-neutral-300">
          Opens at 3:50 PM
        </div>
      )}

      <p className="mt-2.5 text-[10px] text-neutral-500">
        {isLive
          ? `${firstName} is waiting for you.`
          : isSoon
            ? `Check your camera and mic in the lobby before ${firstName} joins.`
            : "You can join 10 minutes before the call."}
      </p>
    </div>
  )
}
