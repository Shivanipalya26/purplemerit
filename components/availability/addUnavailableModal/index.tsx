"use client"

import { useMemo, useState } from "react"
import {
  AlertTriangle,
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"
import { format } from "date-fns"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  OCTOBER_2026_CONFLICTS,
  type UnavailableRange,
} from "@/data/availability"
import { cn } from "@/lib/utils"

interface AddUnavailableModalProps {
  open: boolean
  existingRanges: UnavailableRange[]
  onClose: () => void
  onAdd: (range: UnavailableRange) => void
}

const WEEKDAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"]
const OCT_2026_OFFSET = 3
const OCT_2026_DAYS = 31

export function AddUnavailableModal({
  open,
  existingRanges,
  onClose,
  onAdd,
}: AddUnavailableModalProps) {
  const [startDay, setStartDay] = useState<number | null>(20)
  const [endDay, setEndDay] = useState<number | null>(22)
  const [note, setNote] = useState("Goa shoot")

  const blockedDays = useMemo(() => {
    const set = new Set<number>()
    for (const r of existingRanges) {
      for (const d of r.days) set.add(d)
    }
    return set
  }, [existingRanges])

  const selectedDays = useMemo(() => {
    if (startDay === null) return []
    const lo = endDay !== null ? Math.min(startDay, endDay) : startDay
    const hi = endDay !== null ? Math.max(startDay, endDay) : startDay
    const list: number[] = []
    for (let d = lo; d <= hi; d++) list.push(d)
    return list
  }, [startDay, endDay])

  const conflicts = useMemo(
    () =>
      OCTOBER_2026_CONFLICTS.filter((c) => selectedDays.includes(c.dayOfMonth)),
    [selectedDays]
  )

  function handleDayClick(day: number) {
    if (blockedDays.has(day)) return
    if (startDay === null || (startDay !== null && endDay !== null)) {
      setStartDay(day)
      setEndDay(null)
    } else {
      setEndDay(day)
    }
  }

  function handleSubmit() {
    if (selectedDays.length === 0) return
    const first = selectedDays[0]
    const last = selectedDays[selectedDays.length - 1]
    onAdd({
      id: `unavail-${Date.now()}`,
      monthShort: "OCT",
      dayRange: first === last ? `${first}` : `${first}–${last}`,
      title: note.trim() || "Unavailable",
      subtitle: "Unavailable all day",
      days: selectedDays,
    })
    onClose()
  }

  const rangeSummary = useMemo(() => {
    if (selectedDays.length === 0) return "Select dates on the calendar"
    const first = new Date(2026, 9, selectedDays[0])
    const last = new Date(2026, 9, selectedDays[selectedDays.length - 1])
    if (selectedDays.length === 1) {
      return `${format(first, "EEE, MMM d")} · 1 day unavailable`
    }
    return `${format(first, "EEE, MMM d")} – ${format(last, "EEE, MMM d")} · ${selectedDays.length} days unavailable`
  }, [selectedDays])

  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <DialogContent className="sm:max-w-[560px] rounded-2xl border-neutral-200 bg-white p-6 shadow-2xl">
        <DialogHeader className="gap-1 text-left sm:text-left">
          <DialogTitle className="text-base font-semibold text-neutral-900">
            Add unavailable days
          </DialogTitle>
          <DialogDescription className="text-xs text-neutral-500">
            Pick the days you&apos;re not available. No one can book you on these
            days.
          </DialogDescription>
        </DialogHeader>

        <div className="mt-2 rounded-xl border border-neutral-200/80 p-3.5">
          <div className="flex items-center justify-between">
            <button
              type="button"
              aria-label="Previous month"
              className="rounded p-1 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-700"
            >
              <ChevronLeft className="size-4" />
            </button>
            <span className="text-xs font-semibold text-neutral-900">
              October 2026
            </span>
            <button
              type="button"
              aria-label="Next month"
              className="rounded p-1 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-700"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>

          <div className="mt-3 grid grid-cols-7 gap-1 text-center text-[10px] font-medium text-neutral-400">
            {WEEKDAYS.map((w) => (
              <span key={w} className="py-1">
                {w}
              </span>
            ))}
          </div>

          <div className="mt-1 grid grid-cols-7 gap-1 text-center">
            {Array.from({ length: OCT_2026_OFFSET }).map((_, i) => (
              <span key={`empty-${i}`} />
            ))}
            {Array.from({ length: OCT_2026_DAYS }).map((_, i) => {
              const day = i + 1
              const isBlocked = blockedDays.has(day)
              const isEdge =
                day === selectedDays[0] ||
                day === selectedDays[selectedDays.length - 1]
              const isInRange = selectedDays.includes(day)

              return (
                <button
                  key={day}
                  type="button"
                  disabled={isBlocked}
                  onClick={() => handleDayClick(day)}
                  className={cn(
                    "flex h-8 items-center justify-center rounded-md text-xs transition-colors",
                    isBlocked
                      ? "cursor-not-allowed bg-neutral-100 text-neutral-300 line-through"
                      : isEdge
                        ? "bg-neutral-900 font-semibold text-white"
                        : isInRange
                          ? "bg-neutral-100 font-medium text-neutral-900"
                          : "text-neutral-700 hover:bg-neutral-100"
                  )}
                >
                  {day}
                </button>
              )
            })}
          </div>

          <p className="mt-2.5 text-[10px] text-neutral-400">
            Oct 15–18 is already unavailable (Travelling)
          </p>
        </div>

        <p className="flex items-center gap-1.5 text-xs font-medium text-neutral-700">
          <CalendarIcon className="size-3.5 text-neutral-400" aria-hidden="true" />
          <span>{rangeSummary}</span>
        </p>

        {/* Note */}
        <div>
          <label className="text-xs font-semibold text-neutral-800">
            Note for yourself{" "}
            <span className="font-normal text-neutral-400">(optional)</span>
          </label>
          <Input
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="E.g. Travelling, Goa shoot"
            className="mt-1.5 h-9 text-xs"
          />
        </div>

        {conflicts.length > 0 && (
          <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3">
            <p className="flex items-center gap-1.5 text-xs font-semibold text-amber-800">
              <AlertTriangle className="size-3.5 shrink-0" aria-hidden="true" />
              <span>
                {conflicts.length} booked{" "}
                {conflicts.length === 1 ? "call falls" : "calls fall"} on these
                days
              </span>
            </p>
            <div className="mt-1.5 space-y-1 text-[11px] text-amber-900">
              {conflicts.map((c) => (
                <p key={c.id}>
                  <span className="font-semibold">{c.name}</span>{" "}
                  <span className="text-amber-700">
                    {c.when} · {c.type}
                  </span>
                </p>
              ))}
            </div>
            <p className="mt-2 text-[10px] leading-relaxed text-amber-700">
              These calls stay booked. If you can&apos;t make one, cancel it from
              Upcoming — they&apos;ll get your booking link to pick another time.
            </p>
          </div>
        )}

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
            disabled={selectedDays.length === 0}
            onClick={handleSubmit}
            className="h-9 bg-neutral-900 px-4 text-xs font-medium text-white hover:bg-neutral-800"
          >
            Add unavailable days
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
