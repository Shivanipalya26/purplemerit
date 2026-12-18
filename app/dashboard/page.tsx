"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useAuthSession } from "@/store/auth"
import { useBookingsStore } from "@/store/bookings"

export default function DashboardHomePage() {
  const user = useAuthSession((s) => s.user)
  const setNotificationMode = useBookingsStore((s) => s.setNotificationMode)
  const firstName = user?.firstName ?? "Aanya"

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-neutral-900">
            Good afternoon, {firstName}
          </h1>
          <p className="mt-1 text-xs text-neutral-500">
            Here&apos;s what&apos;s happening with your page today.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setNotificationMode("upcoming")}
            className="h-8 text-xs"
          >
            Preview 10m alert
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setNotificationMode("live")}
            className="h-8 text-xs"
          >
            Preview Live alert
          </Button>
          <Button asChild size="sm" className="h-8 gap-1.5 bg-neutral-900 text-xs text-white hover:bg-neutral-800">
            <Link href="/dashboard/bookings">
              <span>Go to Bookings</span>
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="h-24 rounded-xl border border-neutral-200/80 bg-white p-4"
          >
            <div className="h-2.5 w-20 rounded bg-neutral-100" />
            <div className="mt-3 h-5 w-16 rounded bg-neutral-200/70" />
          </div>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="h-64 rounded-2xl border border-neutral-200/80 bg-white p-5">
          <div className="h-3 w-32 rounded bg-neutral-100" />
          <div className="mt-4 space-y-2.5">
            <div className="h-2.5 w-full rounded bg-neutral-100" />
            <div className="h-2.5 w-4/5 rounded bg-neutral-100" />
            <div className="h-2.5 w-3/4 rounded bg-neutral-100" />
          </div>
        </div>
        <div className="h-64 rounded-2xl border border-neutral-200/80 bg-white p-5">
          <div className="h-3 w-32 rounded bg-neutral-100" />
          <div className="mt-4 space-y-2.5">
            <div className="h-2.5 w-full rounded bg-neutral-100" />
            <div className="h-2.5 w-4/5 rounded bg-neutral-100" />
            <div className="h-2.5 w-3/4 rounded bg-neutral-100" />
          </div>
        </div>
      </div>
    </div>
  )
}
