"use client"

import { Calendar, Check, ChevronRight, Clock, Mic, Video } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { CallRequest } from "@/data/bookings"

interface CallRequestCardProps {
  request: CallRequest
  onViewDetails: (request: CallRequest) => void
  onDecline: (request: CallRequest) => void
  onAccept: (request: CallRequest) => void
}

export function CallRequestCard({
  request,
  onViewDetails,
  onDecline,
  onAccept,
}: CallRequestCardProps) {
  const TypeIcon = request.callType === "Video" ? Video : Mic

  return (
    <div className="rounded-xl border border-neutral-200/80 bg-white p-4 shadow-2xs">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-neutral-100 text-xs font-semibold text-neutral-800">
            {request.initials}
          </span>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm font-semibold text-neutral-900">
                {request.requesterName}
              </span>
              <span className="inline-flex items-center gap-1 text-xs text-neutral-500">
                <TypeIcon className="size-3" aria-hidden="true" />
                {request.callType} · {request.durationMin} min
              </span>
            </div>
            <p className="mt-0.5 text-xs text-neutral-500">
              {request.handle} · {request.customerTag}
            </p>
          </div>
        </div>

        <div className="text-right">
          <p className="text-sm font-bold text-neutral-900">
            ₹{request.priceInr.toLocaleString("en-IN")}
          </p>
          <p className="mt-0.5 inline-flex items-center gap-1 text-[11px] font-medium text-amber-600">
            <Clock className="size-3" aria-hidden="true" />
            {request.respondIn}
          </p>
        </div>
      </div>

      <div className="mt-3 space-y-1.5 text-xs text-neutral-600">
        <p className="flex items-center gap-1.5 font-medium text-neutral-800">
          <Calendar className="size-3.5 text-neutral-400" aria-hidden="true" />
          <span>
            {request.dateLabel} · {request.timeRange}
          </span>
        </p>

        {request.conflictNote && (
          <p className="flex items-center gap-1.5 text-[11px] text-neutral-500 bg-[#F5F6F9] w-fit h-fit px-2 py-1 rounded-md">
            <Clock className="size-3" aria-hidden="true" />
            <span>{request.conflictNote}</span>
          </p>
        )}

        {request.message && (
          <p className="pt-0.5 text-xs italic text-neutral-500">
            {request.message}
          </p>
        )}
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onViewDetails(request)}
          className="inline-flex items-center gap-0.5 text-xs font-medium text-neutral-700 hover:text-neutral-950 hover:cursor-pointer"
        >
          <span>View details</span>
          <ChevronRight className="size-3.5" aria-hidden="true" />
        </button>

        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => onDecline(request)}
            className="h-8 px-3 text-xs font-medium text-neutral-700"
          >
            Decline
          </Button>
          <Button
            type="button"
            size="sm"
            onClick={() => onAccept(request)}
            className="h-8 gap-1 bg-neutral-900 px-3.5 text-xs font-medium text-white hover:bg-neutral-800"
          >
            <Check className="size-3.5" aria-hidden="true" />
            Accept
          </Button>
        </div>
      </div>
    </div>
  )
}
