"use client"

import { useMemo, useState } from "react"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import type { DayAvailability, DayName, TimeSlot } from "@/data/availability"
import { cn } from "@/lib/utils"

interface CopyHoursPopoverProps {
  sourceDay: DayAvailability
  allDays: DayAvailability[]
  onClose: () => void
  onApply: (targetDays: DayName[]) => void
}

function slotsMatch(a: TimeSlot[], b: TimeSlot[]) {
  if (a.length !== b.length) return false
  return a.every((slot, i) => slot.start === b[i].start && slot.end === b[i].end)
}

export function CopyHoursPopover({
  sourceDay,
  allDays,
  onClose,
  onApply,
}: CopyHoursPopoverProps) {
  const otherDays = useMemo(
    () => allDays.filter((d) => d.day !== sourceDay.day),
    [allDays, sourceDay.day]
  )

  const matchingDays = useMemo(
    () =>
      otherDays.filter(
        (d) => d.enabled && slotsMatch(d.slots, sourceDay.slots)
      ),
    [otherDays, sourceDay.slots]
  )

  const [selected, setSelected] = useState<DayName[]>(() =>
    otherDays
      .filter((d) => d.enabled && !slotsMatch(d.slots, sourceDay.slots))
      .map((d) => d.day)
  )

  const summary = sourceDay.slots.map((s) => `${s.start} – ${s.end}`).join(", ")

  function toggleDay(day: DayName) {
    setSelected((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    )
  }

  const buttonLabel =
    selected.length === 1
      ? `Copy to ${selected[0]}`
      : `Copy to ${selected.length} days`

  return (
    <div
      role="dialog"
      aria-label={`Copy ${sourceDay.day}'s hours`}
      className="absolute right-0 top-9 z-30 w-[260px] rounded-xl border border-neutral-200 bg-white p-3.5 shadow-xl"
    >
      <div className="space-y-2">
        <p className="text-xs font-semibold text-neutral-900">
          Copy {sourceDay.day}&apos;s hours to
        </p>
        <p className="mt-0.5 text-[10px] text-neutral-500">{summary}</p>
      </div>

      {matchingDays.length > 0 && (
        <div className="mt-2 rounded-lg bg-neutral-100 px-2.5 py-1.5 text-[10px] leading-snug text-neutral-600">
          {matchingDays.map((d) => d.day.slice(0, 3)).join(", ")} already{" "}
          {matchingDays.length === 1 ? "has" : "have"} these hours — nothing to
          copy there.
        </div>
      )}

      <div className="mt-2.5 space-y-1.5">
        {otherDays.map((d) => {
          const isSame = d.enabled && slotsMatch(d.slots, sourceDay.slots)
          const isChecked = selected.includes(d.day)

          return (
            <label
              key={d.day}
              className={cn(
                "flex items-center justify-between text-xs",
                isSame
                  ? "cursor-not-allowed text-neutral-400"
                  : "cursor-pointer text-neutral-800"
              )}
            >
              <span className="flex items-center gap-2">
                <Checkbox
                  disabled={isSame}
                  checked={!isSame && isChecked}
                  onCheckedChange={() => toggleDay(d.day)}
                  className="size-3.5"
                />
                <span>{d.day}</span>
              </span>

              {isSame && (
                <span className="text-[10px] text-neutral-400">Same hours</span>
              )}
              {!d.enabled && (
                <span className="text-[10px] text-neutral-400">Turns it on</span>
              )}
            </label>
          )
        })}
      </div>

      <p className="mt-2.5 text-[10px] text-neutral-400">
        Replaces the hours on the days you pick.
      </p>

      <div className="mt-3 flex items-center justify-end gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={onClose}
          className="h-7 px-2.5 text-[11px]"
        >
          Cancel
        </Button>
        <Button
          type="button"
          size="sm"
          disabled={selected.length === 0}
          onClick={() => onApply(selected)}
          className="h-7 bg-neutral-900 px-3 text-[11px] font-medium text-white hover:bg-neutral-800"
        >
          {buttonLabel}
        </Button>
      </div>
    </div>
  )
}
