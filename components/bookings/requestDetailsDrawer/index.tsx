"use client"

import { Calendar, Clock, CreditCard, Video, Mic, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { CallRequest } from "@/data/bookings"

interface RequestDetailsDrawerProps {
  request: CallRequest | null
  onClose: () => void
  onDecline: (request: CallRequest) => void
  onAccept: (request: CallRequest) => void
}

export function RequestDetailsDrawer({
  request,
  onClose,
  onDecline,
  onAccept,
}: RequestDetailsDrawerProps) {
  if (!request) return null

  const firstName = request.requesterName.split(" ")[0]
  const TypeIcon = request.callType === "Video" ? Video : Mic

  return (
    <div className="fixed inset-0 z-40 flex justify-end bg-black/30 ">
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`${request.requesterName} booking details`}
        className="flex h-full w-[500px] flex-col justify-between border-l border-neutral-200 bg-white shadow-2xl"
      >
        <div className="overflow-y-auto p-6">
          <div className="flex items-start justify-between gap-3 border-b border-neutral-100 pb-5">
            <div className="flex items-start gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-neutral-100 text-sm font-semibold text-neutral-800">
                {request.initials}
              </span>
              <div>
                <h2 className="text-base font-semibold text-neutral-900">
                  {request.requesterName}
                </h2>
                <p className="text-xs text-neutral-500">
                  {request.handle} · {request.memberSince}
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-1.5">
                  <span className="rounded-md bg-neutral-100 px-2 py-0.5 text-[10px] font-medium text-neutral-600">
                    {request.customerTag}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-md bg-amber-50 px-2 py-0.5 text-[10px] font-medium text-amber-700">
                    <Clock className="size-2.5" aria-hidden="true" />
                    {request.respondIn}
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              aria-label="Close details"
              onClick={onClose}
              className="rounded-md p-1 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-700"
            >
              <X className="size-4" />
            </button>
          </div>

          <div className="mt-5 space-y-5">
            <div className="flex items-start gap-3">
              <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#F5F6F9]">
                <Video className="size-4 text-[#34343D]" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-medium text-[#5F5F69]">Call</p>
                <p className="text-sm font-semibold text-neutral-900">
                  {request.callType} call · {request.durationMin} min
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#F5F6F9]">
                <Calendar className="size-4 text-[#34343D]" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-medium text-[#5F5F69]">When</p>
                <p className="text-sm font-semibold text-neutral-900">
                  {request.dateLabel} · {request.timeRange} IST
                </p>
                {request.conflictNote && (
                  <p className="mt-1 text-[11px] text-neutral-500">
                    {request.conflictNote}
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#F5F6F9]">
                <CreditCard className="size-4 text-[#34343D]" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-medium text-[#5F5F69]">Payment</p>
                <p className="text-sm font-semibold text-neutral-900">
                  ₹{request.priceInr.toLocaleString("en-IN")} paid
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-neutral-500">
                  Held safely until you accept. Refunded to {firstName}{" "}
                  automatically if you decline.
                </p>
              </div>
            </div>

            {request.message && (
              <div className="border-t border-neutral-100 pt-4">
                <p className="text-xs font-semibold text-neutral-900">
                  Message from {firstName}
                </p>
                <div className="mt-2 rounded-xl border border-neutral-200/80 bg-neutral-50 p-3 text-xs leading-relaxed text-neutral-700">
                  {request.message}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center justify-end gap-2.5 border-t border-neutral-100 px-6 py-4">
          <Button
            type="button"
            variant="outline"
            onClick={() => onDecline(request)}
            className="h-9 border-red-200 px-4 text-xs font-medium text-red-600 hover:bg-red-50 hover:text-red-700"
          >
            Decline
          </Button>
          <Button
            type="button"
            onClick={() => onAccept(request)}
            className="h-9 bg-neutral-900 px-5 text-xs font-medium text-white hover:bg-neutral-800"
          >
            Accept
          </Button>
        </div>
      </div>
    </div>
  )
}
