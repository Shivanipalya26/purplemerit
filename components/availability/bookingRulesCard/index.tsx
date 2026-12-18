
"use client"

import {
  BOOK_UP_TO_OPTIONS,
  BREAK_OPTIONS,
  NOTICE_OPTIONS,
  type BookingRules,
} from "@/data/availability"

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

interface BookingRulesCardProps {
  rules: BookingRules
  onChange: (rules: BookingRules) => void
  onReset: () => void
}

export function BookingRulesCard({
  rules,
  onChange,
  onReset,
}: BookingRulesCardProps) {
  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-neutral-200/80 bg-white p-4 shadow-2xs">
        <h2 className="text-xs font-semibold text-neutral-900">
          Booking rules
        </h2>
        <p className="mt-0.5 text-[11px] text-neutral-500">
          Recommended settings — most creators keep these.
        </p>

        <div className="mt-3.5 space-y-2.5 text-xs">
          <div className="flex items-center justify-between gap-2">
            <span className="text-neutral-600">Break between calls</span>
            <Select
              value={rules.breakBetweenCalls}
              onValueChange={(value) =>
                onChange({ ...rules, breakBetweenCalls: value })
              }
            >
              <SelectTrigger
                aria-label="Break between calls"
                className="h-7 w-auto gap-1 rounded-md border-neutral-200 bg-white px-2 text-[11px] font-medium text-neutral-800 shadow-none focus-visible:ring-0"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent position="popper" align="end">
                {BREAK_OPTIONS.map((opt) => (
                  <SelectItem key={opt} value={opt} className="text-[11px]">
                    {opt}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center justify-between gap-2">
            <span className="text-neutral-600">
              Notice before a booking
            </span>
            <Select
              value={rules.noticeBeforeBooking}
              onValueChange={(value) =>
                onChange({ ...rules, noticeBeforeBooking: value })
              }
            >
              <SelectTrigger
                aria-label="Notice before a booking"
                className="h-7 w-auto gap-1 rounded-md border-neutral-200 bg-white px-2 text-[11px] font-medium text-neutral-800 shadow-none focus-visible:ring-0"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent position="popper" align="end">
                {NOTICE_OPTIONS.map((opt) => (
                  <SelectItem key={opt} value={opt} className="text-[11px]">
                    {opt}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center justify-between gap-2">
            <span className="text-neutral-600">Book up to</span>
            <Select
              value={rules.bookUpTo}
              onValueChange={(value) =>
                onChange({ ...rules, bookUpTo: value })
              }
            >
              <SelectTrigger
                aria-label="Book up to"
                className="h-7 w-auto gap-1 rounded-md border-neutral-200 bg-white px-2 text-[11px] font-medium text-neutral-800 shadow-none focus-visible:ring-0"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent position="popper" align="end">
                {BOOK_UP_TO_OPTIONS.map((opt) => (
                  <SelectItem key={opt} value={opt} className="text-[11px]">
                    {opt}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <button
          type="button"
          onClick={onReset}
          className="mt-3 text-[11px] font-medium text-neutral-500 hover:text-neutral-900"
        >
          Reset to recommended
        </button>
      </div>

      <div className="rounded-2xl border border-neutral-200/80 bg-white p-4 shadow-2xs">
        <h2 className="text-xs font-semibold text-neutral-900">
          Barter collaborations
        </h2>
        <p className="mt-1 text-[11px] leading-relaxed text-neutral-500">
          Whether brands can offer you a product-exchange deal instead of a paid
          one — based on your Instagram follower count.
        </p>
        <p className="mt-2.5 flex items-center gap-1.5 text-[11px] font-medium text-neutral-800">
          <span className="size-1.5 rounded-full bg-black" />
          <span>Available to you — under 10,000 Instagram followers</span>
        </p>
        <p className="mt-1.5 text-[10px] leading-relaxed text-neutral-400">
          AI never takes a barter call, even if your AI agent is on. You&apos;ll
          handle those yourself.
        </p>
      </div>
    </div>
  )
}
