"use client"

import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { DECLINE_REASONS, type CallRequest } from "@/data/bookings"
import { cn } from "@/lib/utils"
import { WalletMinimal } from "lucide-react"

interface DeclineRequestModalProps {
  request: CallRequest | null
  onClose: () => void
  onConfirmDecline: (request: CallRequest) => void
}

export function DeclineRequestModal({
  request,
  onClose,
  onConfirmDecline,
}: DeclineRequestModalProps) {
  const [reason, setReason] = useState(DECLINE_REASONS[0])
  const [message, setMessage] = useState("")
  const [sendBookingLink, setSendBookingLink] = useState(true)

  if (!request) return null

  const firstName = request.requesterName.split(" ")[0]

  return (
    <Dialog open={Boolean(request)} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-[500px] rounded-2xl border-neutral-200 bg-white p-6 shadow-2xl">
        <DialogHeader className="gap-1 text-left sm:text-left">
          <DialogTitle className="text-base font-semibold text-neutral-900">
            Decline {firstName}&apos;s request?
          </DialogTitle>
          <DialogDescription className="text-xs text-neutral-500">
            {request.dateLabel} · {request.timeRange.split("–")[0].trim()} ·{" "}
            {request.callType} · {request.durationMin} min · ₹
            {request.priceInr.toLocaleString("en-IN")}
          </DialogDescription>
        </DialogHeader>

        <div className="mt-2 space-y-4">
          <div>
            <p className="text-xs font-semibold text-neutral-900">Reason</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {DECLINE_REASONS.map((item) => {
                const selected = reason === item
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setReason(item)}
                    className={cn(
                      "rounded-full px-3 py-1.5 text-[11px] font-medium transition-colors",
                      selected
                        ? "bg-neutral-900 text-white"
                        : "border border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50"
                    )}
                  >
                    {item}
                  </button>
                )
              })}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-neutral-900">
              Message for {firstName}{" "}
              <span className="font-normal text-neutral-400">(optional)</span>
            </p>
            <p className="mt-0.5 text-[11px] text-neutral-500">
              {firstName} will see this. A short note on why helps.
            </p>
            <div className="relative mt-2">
              <textarea
                rows={3}
                maxLength={300}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={`E.g. "So sorry ${firstName}, I'm travelling that day — would love to chat another time!"`}
                className="w-full resize-none rounded-xl border border-neutral-200 bg-white px-3 py-2.5 text-xs text-neutral-900 placeholder:text-neutral-400 focus-visible:border-neutral-900 focus-visible:outline-none"
              />
              <span className="absolute bottom-2 right-3 text-[10px] text-neutral-400">
                {message.length} / 300
              </span>
            </div>
          </div>

          <label className="flex cursor-pointer items-start gap-2.5">
            <Checkbox
              checked={sendBookingLink}
              onCheckedChange={(checked) => setSendBookingLink(checked === true)}
              className="mt-0.5"
            />
            <div>
              <p className="text-xs font-semibold text-neutral-900">
                Send my booking link so {firstName} can pick another time
              </p>
              <p className="text-[11px] text-neutral-500">
                They&apos;ll see your open times for the next 30 days.
              </p>
            </div>
          </label>

          <div className="rounded-lg border border-neutral-200/80 bg-neutral-50 px-3 py-2 text-[11px] text-neutral-600">
            <div className="flex gap-2 items-center" >
              <WalletMinimal size={14} />
              {firstName} gets her ₹{request.priceInr.toLocaleString("en-IN")} back
              automatically. The slot opens up for others.
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 pt-1">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="h-9 px-4 text-xs font-medium"
            >
              Cancel
            </Button>
            <Button
              type="button"
              onClick={() => onConfirmDecline(request)}
              className="h-9 bg-red-500 px-4 text-xs font-semibold text-white hover:bg-red-600"
            >
              Decline request
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
