"use client"

import { useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  BarChart3,
  BookOpen,
  Briefcase,
  Calendar,
  CalendarClock,
  ChevronRight,
  ChevronsUpDown,
  Home,
  MessageSquare,
  Wallet,
  Zap,
} from "lucide-react"

import { SIDEBAR_FALLBACK_USER, SIDEBAR_NAV_SECTIONS } from "@/data/navigation"
import { cn } from "@/lib/utils"
import { useAuthSession } from "@/store/auth"

const ICONS = {
  home: Home,
  bookings: Calendar,
  messages: MessageSquare,
  analytics: BarChart3,
  brands: Briefcase,
  automation: Zap,
  scheduling: CalendarClock,
  wallet: Wallet,
  learn: BookOpen,
}

export function DashboardSidebar() {
  const pathname = usePathname()
  const user = useAuthSession((s) => s.user)
  const hydrated = useAuthSession((s) => s.hydrated)
  const hydrate = useAuthSession((s) => s.hydrate)

  useEffect(() => {
    if (!hydrated) {
      hydrate()
    }
  }, [hydrated, hydrate])

  const displayName = user
    ? `${user.firstName} ${user.lastName}`
    : SIDEBAR_FALLBACK_USER.name
  const displayEmail = user?.email ?? SIDEBAR_FALLBACK_USER.email
  const siteSlug = user?.username
    ? `creators.app/${user.username}`
    : SIDEBAR_FALLBACK_USER.siteSlug
  const initials = user
    ? `${user.firstName.charAt(0)}${user.lastName.charAt(0)}`.toUpperCase()
    : SIDEBAR_FALLBACK_USER.initials
  const siteInitials = user
    ? `${user.firstName.charAt(0)}${user.lastName.charAt(0)}`.toUpperCase()
    : SIDEBAR_FALLBACK_USER.siteInitials

  return (
    <aside className="sticky top-0 flex h-screen w-[266px] shrink-0 flex-col justify-between overflow-y-auto overflow-x-hidden border-r border-neutral-200 bg-[#F5F6F9] px-3 py-4">
      <div>
        <Link href="/" className="flex items-center gap-2 px-2 py-1">
          <span className="size-4 rounded-[4px] bg-neutral-900" />
          <span className="text-sm font-semibold text-[#353241]">
            Creators.app
          </span>
        </Link>

        <div className="mt-5">
          <p className="px-2 text-xs font-normal uppercase text-[#6C6C77]">
            Your Website
          </p>
          <Link
            href="/onboarding/website"
            className="mt-2 flex items-center justify-between rounded-xl border border-[#E2E0E6] bg-white px-2.5 py-2 transition-colors hover:bg-neutral-100"
          >
            <div className="flex min-w-0 items-center gap-2">
              <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-neutral-900 text-[10px] font-semibold text-white">
                {siteInitials}
              </span>
              <span className="truncate text-xs font-medium text-neutral-800">
                {siteSlug}
              </span>
            </div>
            <ChevronRight className="size-3.5 shrink-0 text-neutral-400" />
          </Link>
        </div>

        <nav aria-label="Dashboard navigation" className="mt-5 space-y-5">
          {SIDEBAR_NAV_SECTIONS.map((section) => (
            <div key={section.title}>
              <p className="px-2 text-xs font-normal uppercase text-[#6C6C77]">
                {section.title}
              </p>
              <ul className="mt-1.5 space-y-0.5">
                {section.items.map((item) => {
                  const Icon = ICONS[item.icon]
                  const isBookings =
                    item.href === "/dashboard/bookings" &&
                    pathname.startsWith("/dashboard/bookings")
                  const isHome =
                    item.href === "/dashboard" &&
                    item.label === "Home" &&
                    pathname === "/dashboard"
                  const isActive = isBookings || isHome

                  return (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        className={cn(
                          "flex items-center justify-between rounded-lg px-2.5 py-2 text-xs transition-colors",
                          isActive
                            ? "bg-white text-neutral-900 border border-[#E2E0E6]"
                            : "text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900"
                        )}
                      >
                        <span className="flex items-center gap-2.5">
                          <Icon
                            className={cn(
                              "size-3.5",
                              isActive ? "text-neutral-900" : "text-neutral-400"
                            )}
                            aria-hidden="true"
                          />
                          <span>{item.label}</span>
                        </span>
                        {item.badge && (
                          <span className="flex size-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-semibold text-white">
                            {item.badge}
                          </span>
                        )}
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className="h-[63px] flex items-center justify-between gap-2 rounded-xl border border-neutral-200/80 bg-white px-2.5 py-2">
        <div className="flex min-w-0 items-center gap-2">
          <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-black text-[12px] font-semibold text-white">
            {initials}
          </span>
          <div className="min-w-0">
            <p className="truncate text-xs font-semibold text-neutral-900">
              {displayName}
            </p>
            <p className="truncate text-[10px] text-neutral-400">{displayEmail}</p>
          </div>
        </div>
        <ChevronsUpDown className="size-3.5 shrink-0 text-neutral-400" />
      </div>
    </aside>
  )
}
