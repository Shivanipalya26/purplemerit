"use client"

import { useState } from "react"
import { Check, Plus, ShieldCheck, X } from "lucide-react"
import { Checkbox } from "@/components/ui/checkbox"
import { TimePicker } from "@/components/timePicker"
import {
  TIME_OPTIONS,
  type DayAvailability,
  type DayName,
} from "@/data/availability"
import { cn } from "@/lib/utils"
import { CopyHoursPopover } from "../copyHoursPopover"

interface WeeklyHoursCardProps {
  days: DayAvailability[]
  onToggleDay: (day: DayName) => void
  onAddSlot: (day: DayName, start: string, end: string) => void
  onRemoveSlot: (day: DayName, slotId: string) => void
  onCopyToDays: (sourceDay: DayAvailability, targets: DayName[]) => void
}

export function WeeklyHoursCard({
  days,
  onToggleDay,
  onAddSlot,
  onRemoveSlot,
  onCopyToDays,
}: WeeklyHoursCardProps) {
  const [addingDay, setAddingDay] = useState<DayName | null>(null)
  const [newStart, setNewStart] = useState("7:00 PM")
  const [newEnd, setNewEnd] = useState("9:00 PM")
  const [copyOpenDay, setCopyOpenDay] = useState<DayName | null>(null)

  function openInlineAdd(day: DayName) {
    setAddingDay(day)
    setNewStart("7:00 PM")
    setNewEnd("9:00 PM")
    setCopyOpenDay(null)
  }

  function confirmAdd(day: DayName) {
    onAddSlot(day, newStart, newEnd)
    setAddingDay(null)
  }

  return (
    <section className="min-w-0 rounded-2xl border border-neutral-200/80 bg-white p-5 shadow-2xs">
      <div>
        <h2 className="text-sm font-semibold text-neutral-900">Weekly hours</h2>
        <p className="mt-1 text-xs leading-relaxed text-neutral-500">
          Set when you&apos;re free. Fans and brands book from these hours — you
          approve every request. Brand calls follow your AI agent&apos;s hours
          while it&apos;s on.
        </p>
      </div>

      <div className="mt-5 divide-y divide-neutral-100">
        {days.map((d) => {
          const usedStarts = new Set(d.slots.map((s) => s.start))
          const isAdding = addingDay === d.day

          return (
            <div key={d.day} className="relative py-3 first:pt-0 last:pb-0">
              <div className="flex min-w-0 flex-wrap items-start justify-between gap-3">
                <div className="flex min-w-0 flex-1 flex-wrap items-start gap-4">
                  <label className="flex w-24 shrink-0 cursor-pointer items-center gap-2 pt-1 text-xs font-medium text-neutral-800">
                    <Checkbox
                      checked={d.enabled}
                      onCheckedChange={() => onToggleDay(d.day)}
                    />
                    <span>{d.day}</span>
                  </label>

                  {d.enabled ? (
                    <div className="flex min-w-0 flex-1 flex-col gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        {d.slots.map((slot) => (
                          <span
                            key={slot.id}
                            className="group inline-flex items-center gap-1.5 rounded-md border border-neutral-200 bg-white px-2.5 py-1 text-[11px] font-medium text-neutral-800"
                          >
                            <span>
                              {slot.start} – {slot.end}
                            </span>
                            {d.slots.length > 1 && (
                              <button
                                type="button"
                                aria-label={`Remove ${slot.start} – ${slot.end}`}
                                onClick={() => onRemoveSlot(d.day, slot.id)}
                                className="text-neutral-400 hover:text-neutral-800"
                              >
                                <X className="size-3" />
                              </button>
                            )}
                          </span>
                        ))}

                        <button
                          type="button"
                          aria-label={`Add hours to ${d.day}`}
                          onClick={() => openInlineAdd(d.day)}
                          className="flex size-6 items-center justify-center rounded-md border border-neutral-200 text-neutral-500 hover:bg-neutral-50 hover:text-neutral-900"
                        >
                          <Plus className="size-3.5" />
                        </button>
                      </div>

                      {isAdding && (
                        <div className="relative flex flex-wrap items-center gap-2 pt-1">
                          <TimePicker
                            label="Start time"
                            value={newStart}
                            options={TIME_OPTIONS}
                            disabledOptions={usedStarts}
                            onChange={setNewStart}
                          />

                          <span className="text-xs text-neutral-400">–</span>

                          <TimePicker
                            label="End time"
                            value={newEnd}
                            options={TIME_OPTIONS}
                            onChange={setNewEnd}
                          />

                          <button
                            type="button"
                            aria-label="Confirm new hours"
                            onClick={() => confirmAdd(d.day)}
                            className="flex size-7 items-center justify-center rounded-md bg-neutral-900 text-white hover:bg-neutral-800"
                          >
                            <Check className="size-3.5" />
                          </button>
                          <button
                            type="button"
                            aria-label="Cancel adding hours"
                            onClick={() => setAddingDay(null)}
                            className="flex size-7 items-center justify-center rounded-md border border-neutral-200 text-neutral-500 hover:bg-neutral-50"
                          >
                            <X className="size-3.5" />
                          </button>
                        </div>
                      )}
                    </div>
                  ) : (
                    <span className="pt-1 text-xs text-neutral-400">
                      Unavailable
                    </span>
                  )}
                </div>

                <div className="relative pt-1">
                  <button
                    type="button"
                    disabled={!d.enabled}
                    onClick={() => {
                      setAddingDay(null)
                      setCopyOpenDay((prev) => (prev === d.day ? null : d.day))
                    }}
                    className={cn(
                      "text-[11px] font-medium",
                      d.enabled
                        ? "text-neutral-500 hover:text-neutral-900"
                        : "cursor-not-allowed text-neutral-300"
                    )}
                  >
                    Copy
                  </button>

                  {copyOpenDay === d.day && (
                    <CopyHoursPopover
                      sourceDay={d}
                      allDays={days}
                      onClose={() => setCopyOpenDay(null)}
                      onApply={(targets) => {
                        onCopyToDays(d, targets)
                        setCopyOpenDay(null)
                      }}
                    />
                  )}
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="mt-5 flex items-start gap-2 rounded-xl border border-neutral-200/80 bg-neutral-50 px-3.5 py-2.5 text-[11px] leading-relaxed text-neutral-500">
        <ShieldCheck
          className="mt-0.5 size-3.5 shrink-0 text-neutral-400"
          aria-hidden="true"
        />
        <span>
          Changes to your hours only apply to new bookings — calls already booked
          won&apos;t change. Every request needs your approval, and unanswered
          requests expire after 48h or 2h before the call.
        </span>
      </div>
    </section>
  )
}
