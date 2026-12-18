"use client"

import { X } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { UnavailableRange } from "@/data/availability"

interface UnavailableDaysCardProps {
  ranges: UnavailableRange[]
  onRemove: (id: string) => void
  onOpenAddModal: () => void
}

export function UnavailableDaysCard({
  ranges,
  onRemove,
  onOpenAddModal,
}: UnavailableDaysCardProps) {
  return (
    <div className="rounded-2xl border border-neutral-200/80 bg-white p-4 shadow-2xs">
      <h2 className="text-xs font-semibold text-neutral-900">
        Unavailable days
      </h2>
      <p className="mt-1 text-[11px] leading-relaxed text-neutral-500">
        No one can book you on these days. If your AI agent is on, it still takes
        brand calls.
      </p>

      <div className="mt-3 space-y-2">
        {ranges.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between gap-2 rounded-xl border border-neutral-200/80 bg-neutral-50/70 px-3 py-2"
          >
            <div className="flex items-center gap-2.5">
              <div className="rounded-md border border-neutral-200 bg-white px-2 py-1 text-center">
                <p className="text-[8px] font-semibold uppercase text-neutral-400">
                  {item.monthShort}
                </p>
                <p className="text-[11px] font-bold text-neutral-900">
                  {item.dayRange}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-neutral-900">
                  {item.title}
                </p>
                <p className="text-[10px] text-neutral-500">{item.subtitle}</p>
              </div>
            </div>

            <button
              type="button"
              aria-label={`Remove ${item.title}`}
              onClick={() => onRemove(item.id)}
              className="rounded p-1 text-neutral-400 hover:bg-neutral-200/60 hover:text-neutral-700"
            >
              <X className="size-3.5" />
            </button>
          </div>
        ))}
      </div>

      <Button
        type="button"
        variant="outline"
        onClick={onOpenAddModal}
        className="mt-3 h-8 w-full border-neutral-200 text-xs font-medium text-neutral-800 hover:bg-neutral-50"
      >
        Add unavailable days
      </Button>
    </div>
  )
}
