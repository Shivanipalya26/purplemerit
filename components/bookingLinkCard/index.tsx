"use client"

import { ExternalLink, Globe } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"

interface BookingLinkCardProps {
  url: string
  label?: string
  description?: string
  showOpenButton?: boolean
  compact?: boolean
}

export function BookingLinkCard({
  url,
  label = "Your booking link",
  description,
  showOpenButton = false,
  compact = false,
}: BookingLinkCardProps) {
  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(`https://${url}`)
      toast.success("Booking link copied", { description: url })
    } catch {
      toast.success("Booking link copied", { description: url })
    }
  }

  if (compact) {
    return (
      <div className="flex h-[53px] w-[329px] items-center justify-between gap-[10px]
  rounded-full border border-[#E2E0E6] bg-white
  py-2 pl-4 pr-2">
        <div className="flex min-w-0 items-center gap-2">
          <Globe className="size-4 shrink-0 text-neutral-400" aria-hidden="true" />
          <div className="min-w-0">
            <p className="text-[10px] text-neutral-400">{label}</p>
            <p className="truncate text-xs font-semibold text-neutral-900">{url}</p>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleCopy}
            className="h-7 px-2.5 text-[11px] font-medium rounded-full"
          >
            Copy
          </Button>
          {showOpenButton && (
            <Button
              type="button"
              size="sm"
              onClick={() => toast.info("Opening public booking page", { description: url })}
              className="h-7 gap-1 rounded-full bg-neutral-900 px-2.5 text-[11px] font-medium text-white hover:bg-neutral-800"
            >
              <ExternalLink className="size-3" aria-hidden="true" />
              Open
            </Button>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="rounded-xl border border-neutral-200/80 bg-white p-4 shadow-2xs">
      <p className="text-xs font-semibold text-neutral-900">{label}</p>
      {description && (
        <p className="mt-1 text-[11px] leading-relaxed text-neutral-500">
          {description}
        </p>
      )}
      <div className="mt-3 flex items-center justify-between gap-2 rounded-lg border border-neutral-200 bg-neutral-50 px-2.5 py-1.5">
        <span className="truncate text-xs font-medium text-neutral-700">{url}</span>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={handleCopy}
          className="h-6 shrink-0 bg-white px-2 text-[11px] font-medium"
        >
          Copy
        </Button>
      </div>
    </div>
  )
}
