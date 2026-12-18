"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { ArrowLeft, Calendar, Check, ChevronDown, Globe, IndianRupee } from "lucide-react"

import { BookingLinkCard } from "@/components/bookingLinkCard"
import { ConfirmDialog } from "@/components/confirmDialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { BOOKING_LINK_FALLBACK } from "@/data/bookings"
import {
  RECOMMENDED_BOOKING_RULES,
  TIMEZONE_OPTIONS,
  type BookingRules,
  type DayAvailability,
  type DayName,
  type PricingTier,
  type UnavailableRange,
} from "@/data/availability"
import { cn } from "@/lib/utils"
import { useAuthSession } from "@/store/auth"
import { useBookingsStore } from "@/store/bookings"
import { AddUnavailableModal } from "./addUnavailableModal"
import { BookingRulesCard } from "./bookingRulesCard"
import { UnavailableDaysCard } from "./unavailableDaysCard"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select"
import { WeeklyHoursCard } from "./weeklyHoursCard"

export function AvailabilityScreen() {
  const router = useRouter()
  const user = useAuthSession((s) => s.user)

  const storedTimezone = useBookingsStore((s) => s.timezone)
  const storedWeeklyHours = useBookingsStore((s) => s.weeklyHours)
  const storedUnavailable = useBookingsStore((s) => s.unavailableDays)
  const storedRules = useBookingsStore((s) => s.bookingRules)
  const storedPricing = useBookingsStore((s) => s.pricingTiers)
  const saveAvailability = useBookingsStore((s) => s.saveAvailability)

  const [activeTab, setActiveTab] = useState<"availability" | "pricing">(
    "availability"
  )
  const [timezone, setTimezone] = useState(storedTimezone)
  const [weeklyHours, setWeeklyHours] =
    useState<DayAvailability[]>(storedWeeklyHours)
  const [unavailableDays, setUnavailableDays] =
    useState<UnavailableRange[]>(storedUnavailable)
  const [bookingRules, setBookingRules] = useState<BookingRules>(storedRules)
  const [pricingTiers, setPricingTiers] = useState<PricingTier[]>(storedPricing)

  const [isDirty, setIsDirty] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [showSavedToast, setShowSavedToast] = useState(false)
  const [addUnavailableOpen, setAddUnavailableOpen] = useState(false)

  const [leaveModalOpen, setLeaveModalOpen] = useState(false)
  const [tabModalOpen, setTabModalOpen] = useState(false)
  const [pendingTab, setPendingTab] = useState<"availability" | "pricing">(
    "pricing"
  )

  const bookingUrl = user?.username
    ? `creator.link/${user.username}`
    : BOOKING_LINK_FALLBACK

  function markDirty() {
    setIsDirty(true)
    setShowSavedToast(false)
  }

  function handleSave(onDone?: () => void) {
    setIsSaving(true)
    setTimeout(() => {
      saveAvailability({
        timezone,
        weeklyHours,
        unavailableDays,
        bookingRules,
        pricingTiers,
      })
      setIsSaving(false)
      setIsDirty(false)
      setShowSavedToast(true)
      onDone?.()
    }, 350)
  }

  function handleDiscard() {
    setTimezone(storedTimezone)
    setWeeklyHours(storedWeeklyHours)
    setUnavailableDays(storedUnavailable)
    setBookingRules(storedRules)
    setPricingTiers(storedPricing)
    setIsDirty(false)
  }

  function handleBackClick() {
    if (isDirty) {
      setLeaveModalOpen(true)
      return
    }
    router.push("/dashboard/bookings")
  }

  function handleTabSwitch(tab: "availability" | "pricing") {
    if (tab === activeTab) return
    if (isDirty) {
      setPendingTab(tab)
      setTabModalOpen(true)
      return
    }
    setActiveTab(tab)
  }

  return (
    <div className="relative space-y-5 pb-16">
      {/* Back Link */}
      <button
        type="button"
        onClick={handleBackClick}
        className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-500 hover:text-neutral-900"
      >
        <ArrowLeft className="size-3.5" aria-hidden="true" />
        <span>Bookings</span>
      </button>

      {/* Header */}
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-neutral-900">
            Availability
          </h1>
          <p className="mt-1 text-sm text-neutral-500">
            Set when people can book you, and what your calls cost.
          </p>

          {/* Tabs */}
          <div className="mt-4 inline-flex items-center gap-1 rounded-lg border border-neutral-200 bg-white p-1">
            <button
              type="button"
              onClick={() => handleTabSwitch("availability")}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
                activeTab === "availability"
                  ? "bg-neutral-900 text-white"
                  : "text-neutral-600 hover:text-neutral-900"
              )}
            >
              <Calendar className="size-3.5" aria-hidden="true" />
              Availability
            </button>
            <button
              type="button"
              onClick={() => handleTabSwitch("pricing")}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
                activeTab === "pricing"
                  ? "bg-neutral-900 text-white"
                  : "text-neutral-600 hover:text-neutral-900"
              )}
            >
              <IndianRupee className="size-3.5" aria-hidden="true" />
              Pricing
            </button>
          </div>
        </div>

        {/* Right Controls */}

        <div className="flex items-center gap-2.5">
          <Select
            value={timezone}
            onValueChange={(value) => {
              setTimezone(value)
              markDirty()
            }}
          >
            <SelectTrigger
              aria-label="Timezone"
              className="h-[39px] w-[180px] rounded-[10px] border border-neutral-200 bg-white px-[14px] py-[18px] text-[13px] font-medium text-neutral-800 shadow-none focus-visible:ring-0 [&>svg:last-child]:size-3.5 [&>svg:last-child]:opacity-100"
            >
              <Globe className="size-3 shrink-0 text-neutral-500" />
              <SelectValue className="flex-1 whitespace-nowrap text-left" />
            </SelectTrigger>

            <SelectContent
              position="popper"
              sideOffset={4}
              align="start"
              className="w-[180px] min-w-[180px] rounded-xl border border-neutral-200 bg-white p-1 shadow-lg"
            >
              {TIMEZONE_OPTIONS.map((tz) => (
                <SelectItem
                  key={tz}
                  value={tz}
                  className="min-h-8 cursor-pointer rounded-md px-2 py-1.5 text-[13px] font-medium text-neutral-800"
                >
                  {tz}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Button
            type="button"
            disabled={!isDirty || isSaving}
            onClick={() => handleSave()}
            className="h-[40px] w-[146px] shrink-0 rounded-[10px] bg-neutral-900 px-[18px] py-[11px] text-sm font-medium text-white shadow-none hover:bg-neutral-800 disabled:bg-[#ECEAE7] disabled:text-[#A3A3A3] disabled:opacity-100"
          >
            {isSaving ? "Saving..." : "Save availability"}
          </Button>

        </div>
      </header>

      {/* Main Content */}
      {activeTab === "availability" ? (
        <>
          <div className="grid w-full grid-cols-[minmax(0,2fr)_minmax(0,1fr)] items-start gap-6">
            <WeeklyHoursCard
              days={weeklyHours}
              onToggleDay={(day: DayName) => {
                setWeeklyHours((prev) =>
                  prev.map((d) =>
                    d.day === day ? { ...d, enabled: !d.enabled } : d
                  )
                )
                markDirty()
              }}
              onAddSlot={(day: DayName, start: string, end: string) => {
                setWeeklyHours((prev) =>
                  prev.map((d) =>
                    d.day === day
                      ? {
                        ...d,
                        enabled: true,
                        slots: [
                          ...d.slots,
                          { id: `${day}-${Date.now()}`, start, end },
                        ],
                      }
                      : d
                  )
                )
                markDirty()
              }}
              onRemoveSlot={(day: DayName, slotId: string) => {
                setWeeklyHours((prev) =>
                  prev.map((d) =>
                    d.day === day
                      ? { ...d, slots: d.slots.filter((s) => s.id !== slotId) }
                      : d
                  )
                )
                markDirty()
              }}
              onCopyToDays={(sourceDay, targets) => {
                setWeeklyHours((prev) =>
                  prev.map((d) =>
                    targets.includes(d.day)
                      ? {
                        ...d,
                        enabled: true,
                        slots: sourceDay.slots.map((s, idx) => ({
                          ...s,
                          id: `${d.day}-${Date.now()}-${idx}`,
                        })),
                      }
                      : d
                  )
                )
                markDirty()
              }}
            />

            <aside className="space-y-4">
              <UnavailableDaysCard
                ranges={unavailableDays}
                onRemove={(id) => {
                  setUnavailableDays((prev) => prev.filter((r) => r.id !== id))
                  markDirty()
                }}
                onOpenAddModal={() => setAddUnavailableOpen(true)}
              />

              <BookingRulesCard
                rules={bookingRules}
                onChange={(next) => {
                  setBookingRules(next)
                  markDirty()
                }}
                onReset={() => {
                  setBookingRules(RECOMMENDED_BOOKING_RULES)
                  markDirty()
                }}
              />


            </aside>
          </div>

          <div className="fixed bottom-5 right-10 z-40">
            <BookingLinkCard
              url={bookingUrl}
              label="Your booking page"
              showOpenButton
              compact
            />
          </div>
        </>
      ) : (
        <section className="max-w-[740px] space-y-3 rounded-2xl border border-neutral-200/80 bg-white p-5 shadow-2xs">
          <div>
            <h2 className="text-sm font-semibold text-neutral-900">
              Call pricing
            </h2>
            <p className="mt-1 text-xs text-neutral-500">
              Set what fans and brands pay per 1:1 session.
            </p>
          </div>

          <div className="divide-y divide-neutral-100">
            {pricingTiers.map((tier) => (
              <div
                key={tier.id}
                className="flex flex-wrap items-center justify-between gap-4 py-4 first:pt-2 last:pb-1"
              >
                <div>
                  <p className="text-xs font-semibold text-neutral-900">
                    {tier.title}{" "}
                    <span className="font-normal text-neutral-400">
                      · {tier.duration}
                    </span>
                  </p>
                  <p className="mt-0.5 text-[11px] text-neutral-500">
                    {tier.description}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-medium text-neutral-500">₹</span>
                  <Input
                    type="number"
                    min={0}
                    value={tier.priceInr}
                    onChange={(e) => {
                      const nextVal = Number(e.target.value) || 0
                      setPricingTiers((prev) =>
                        prev.map((p) =>
                          p.id === tier.id ? { ...p, priceInr: nextVal } : p
                        )
                      )
                      markDirty()
                    }}
                    className="h-8 w-24 text-xs font-semibold"
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Bottom Saved Pill Toast (C40b) */}
      {showSavedToast && (
        <div className="fixed bottom-6 left-1/2 z-40 flex -translate-x-1/2 items-center gap-2 rounded-full bg-emerald-600 px-4 py-2 text-xs font-medium text-white shadow-lg">
          <Check className="size-3.5" aria-hidden="true" />
          <span>Availability saved · Your booked calls stay as they are</span>
        </div>
      )}

      {/* Add Unavailable Days Modal (C27) */}
      <AddUnavailableModal
        open={addUnavailableOpen}
        existingRanges={unavailableDays}
        onClose={() => setAddUnavailableOpen(false)}
        onAdd={(range) => {
          setUnavailableDays((prev) => [...prev, range])
          markDirty()
        }}
      />

      {/* Unsaved Changes Modal when leaving (C41) */}
      <ConfirmDialog
        open={leaveModalOpen}
        onOpenChange={setLeaveModalOpen}
        title="Save changes to availability?"
        description="You changed your weekly hours. If you leave now, these changes won't be saved."
        discardLabel="Discard"
        confirmLabel="Save and leave"
        stayLabel="Keep editing"
        onDiscard={() => {
          handleDiscard()
          setLeaveModalOpen(false)
          router.push("/dashboard/bookings")
        }}
        onConfirm={() => {
          handleSave(() => {
            setLeaveModalOpen(false)
            router.push("/dashboard/bookings")
          })
        }}
        onStay={() => setLeaveModalOpen(false)}
      />

      {/* Unsaved Changes Modal when switching tabs (C42) */}
      <ConfirmDialog
        open={tabModalOpen}
        onOpenChange={setTabModalOpen}
        title="Save changes to availability?"
        description="You changed your weekly hours. Save them before you switch to Pricing, or they'll be lost."
        discardLabel="Discard"
        confirmLabel="Save availability"
        stayLabel="Stay on Availability"
        onDiscard={() => {
          handleDiscard()
          setTabModalOpen(false)
          setActiveTab(pendingTab)
        }}
        onConfirm={() => {
          handleSave(() => {
            setTabModalOpen(false)
            setActiveTab(pendingTab)
          })
        }}
        onStay={() => setTabModalOpen(false)}
      />
    </div>
  )
}
