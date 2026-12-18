"use client"

import {
  BadgeCheck,
  ChevronDown,
  Image as ImageIcon,
  Pin,
  Send,
  User,
} from "lucide-react"

interface WebsitePreviewProps {
  username: string
  displayName: string
  avatarUrl?: string
  accentHex: string
  fontFamily: string
}

const HIGHLIGHTS = ["Yoga", "Recipes", "Studio", "Q&A", "Travel"]

const SUBSCRIPTIONS = [
  {
    name: "Community",
    price: "₹199",
    perks: "Community posts & Lives",
  },
  {
    name: "Inner Circle",
    price: "₹599",
    perks: "Everything + 1:1 sessions",
  },
]

function MediaPlaceholder({
  className,
  children,
}: {
  className?: string
  children?: React.ReactNode
}) {
  return (
    <div
      className={`relative flex items-center justify-center rounded-[4px] bg-[#D4D4D4] text-neutral-500/80 ${className ?? ""}`}
    >
      <ImageIcon className="size-3.5" aria-hidden="true" />
      {children}
    </div>
  )
}

export function WebsitePreview({
  username,
  displayName,
  avatarUrl,
  accentHex,
  fontFamily,
}: WebsitePreviewProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-neutral-200/90 bg-white shadow-[0_10px_35px_rgba(0,0,0,0.06)]">
      <div className="flex items-center gap-3 border-b border-neutral-200/80 bg-[#FAFAFA] px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-neutral-300" />
          <span className="size-2 rounded-full bg-neutral-300" />
          <span className="size-2 rounded-full bg-neutral-300" />
        </div>
        <div className="rounded-full border border-neutral-200/90 bg-white px-3 py-0.5 text-[10px] font-medium text-neutral-500">
          creators.app/{username}
        </div>
      </div>

      <div className="bg-white px-4 pb-5 pt-3 sm:px-5" style={{ fontFamily }}>
        <div className="flex items-center justify-between border-b border-neutral-100 pb-2.5">
          <div className="flex items-center gap-4 text-[10px] font-medium">
            <span
              className="border-b-2 pb-1 text-neutral-900"
              style={{ borderColor: accentHex }}
            >
              Home
            </span>
            <span className="pb-1 text-neutral-500">Exclusive</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[10px] font-medium text-neutral-600">
              Log In
            </span>
            <span
              className="rounded px-2.5 py-1 text-[10px] font-semibold text-white transition-colors"
              style={{ backgroundColor: accentHex }}
            >
              Join
            </span>
            <Send className="ml-0.5 size-3 text-neutral-400" aria-hidden="true" />
          </div>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-[175px_1fr_170px]">
          <div className="space-y-3">
            <div className="overflow-hidden rounded-xl border border-neutral-200/80 bg-white pb-3 shadow-2xs">
              <div className="relative h-28 w-full overflow-hidden bg-gradient-to-b from-[#64748B] via-[#C29584] to-[#E6B89C]">
                <svg
                  viewBox="0 0 180 112"
                  className="absolute inset-0 size-full"
                  aria-hidden="true"
                >
                  <circle cx="128" cy="76" r="18" fill="#FCE7C8" opacity="0.55" />
                  <path
                    d="M0 94 Q60 88 180 94 L180 112 L0 112 Z"
                    fill="#1F2937"
                    opacity="0.35"
                  />
                  <g fill="#18181B">
                    <circle cx="94" cy="40" r="5" />
                    <path d="M92 46 L86 68 L84 94 L89 94 L93 70 L108 58 L119 42 L115 39 L104 52 L95 52 L75 34 L72 37 Z" />
                  </g>
                </svg>
              </div>

              <div className="px-2.5 text-center">
                <div className="mx-auto -mt-6 mb-1.5 flex size-10 items-center justify-center overflow-hidden rounded-full border-2 border-white bg-neutral-200 shadow-xs">
                  {avatarUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={avatarUrl}
                      alt={displayName}
                      className="size-full object-cover"
                    />
                  ) : (
                    <User className="size-4 text-neutral-500" />
                  )}
                </div>

                <div className="flex items-center justify-center gap-1">
                  <span className="truncate text-[11px] font-semibold text-neutral-900">
                    {displayName}
                  </span>
                  <BadgeCheck
                    className="size-3 shrink-0"
                    style={{ color: accentHex }}
                  />
                </div>

                <p className="mt-1 text-[8px] leading-[1.35] text-neutral-500">
                  Yoga teacher &amp; wellness coach · slow living advocate. Sharing
                  what&apos;s helping me build a life that feels good, one mindful
                  step at a time{" "}
                  <span className="font-medium text-neutral-700">see more</span>
                </p>

                <div className="mt-2.5 grid grid-cols-[1fr_auto] gap-1.5">
                  <span
                    className="rounded px-2 py-1 text-center text-[9px] font-medium text-white transition-colors"
                    style={{ backgroundColor: accentHex }}
                  >
                    Send Enquiry
                  </span>
                  <span className="inline-flex items-center gap-0.5 rounded border border-neutral-200 bg-white px-2 py-1 text-[9px] font-medium text-neutral-700">
                    Connect
                    <ChevronDown className="size-2.5" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-neutral-200/80 bg-white p-2.5">
              <p className="text-[9.5px] font-semibold text-neutral-800">
                Highlights
              </p>
              <div className="mt-2 grid grid-cols-5 gap-1">
                {HIGHLIGHTS.map((item) => (
                  <div key={item} className="flex flex-col items-center gap-1">
                    <span className="size-6 rounded-md bg-neutral-100 ring-1 ring-neutral-200/70" />
                    <span className="text-[7px] text-neutral-500">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-1.5">
              <span className="rounded-full bg-neutral-900 px-2.5 py-0.5 text-[9px] font-medium text-white">
                All
              </span>
              <span className="rounded-full bg-neutral-100 px-2.5 py-0.5 text-[9px] font-medium text-neutral-600">
                Members Only
              </span>
              <span className="rounded-full bg-neutral-100 px-2.5 py-0.5 text-[9px] font-medium text-neutral-600">
                Public
              </span>
            </div>

            <div>
              <p className="text-[9.5px] font-semibold text-neutral-800">Recent</p>

              <div className="mt-1.5 space-y-1.5">
                <div className="flex items-center gap-1 text-[7.5px] text-neutral-400">
                  <Pin className="size-2.5" aria-hidden="true" />
                  <span>Pinned · 1h ago</span>
                </div>

                <div className="grid h-[116px] grid-cols-[1.7fr_1fr_1fr] grid-rows-2 gap-1">
                  <MediaPlaceholder className="row-span-2 h-full" />

                  <MediaPlaceholder className="h-full" />
                  <MediaPlaceholder className="h-full" />

                  <MediaPlaceholder className="h-full" />
                  <MediaPlaceholder className="relative h-full">
                    <div className="absolute inset-0 flex items-center justify-center rounded-[4px] bg-neutral-900/70 text-xs font-semibold text-white">
                      +3
                    </div>
                  </MediaPlaceholder>
                </div>

                <p className="text-[8.5px] font-medium text-neutral-800">
                  Sunday market haul + what&apos;s in my studio bag this week
                </p>
              </div>

              <div className="mt-3 border-t border-neutral-100 pt-2">
                <p className="text-[7.5px] text-neutral-400">3h ago</p>
                <p className="mt-1 text-[8px] leading-[1.4] text-neutral-700">
                  Three things I wish someone told me before my first year of
                  teaching yoga: your body will not look like your students&apos;
                  bodies, rest is a practice not a reward, and the...
                </p>
                <span className="mt-0.5 inline-block text-[8px] font-semibold text-neutral-800">
                  see more
                </span>
              </div>

              <div className="mt-3 space-y-1.5 border-t border-neutral-100 pt-2">
                <p className="text-[7.5px] text-neutral-400">5h ago</p>
                <div className="grid grid-cols-[1.7fr_1fr] gap-1">
                  <MediaPlaceholder className="h-[96px]" />
                  <div className="grid grid-rows-2 gap-1">
                    <MediaPlaceholder className="h-[46px]" />
                    <MediaPlaceholder className="h-[46px]" />
                  </div>
                </div>
                <p className="text-[8.5px] font-medium text-neutral-800">
                  Studio shoot
                </p>
                <p className="text-[7.5px] text-neutral-400">16h ago</p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="rounded-xl bg-gradient-to-br from-[#2B145A] via-[#3A1C71] to-[#1D1135] p-3 text-white">
              <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-1.5 py-0.5 text-[6.5px] font-semibold uppercase tracking-wider">
                <span className="size-1 rounded-full bg-emerald-400" />
                Upcoming Event
              </span>

              <p className="mt-4 text-[10px] font-semibold leading-snug">
                Live Q&amp;A: Building a Slow Morning Routine
              </p>
              <p className="mt-1 text-[7.5px] text-white/70">Mar 28 · 10:00 AM</p>

              <span className="mt-2.5 inline-block rounded bg-white px-2 py-0.5 text-[8px] font-semibold text-neutral-900">
                Set Reminder
              </span>

              <div className="mt-2 flex items-center justify-center gap-1">
                <span className="h-1 w-2.5 rounded-full bg-white" />
                <span className="size-1 rounded-full bg-white/40" />
                <span className="size-1 rounded-full bg-white/40" />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[9.5px] font-semibold text-neutral-800">
                  Subscriptions
                </span>
                <span className="text-[8px] font-medium text-neutral-500">
                  View all ›
                </span>
              </div>

              {SUBSCRIPTIONS.map((tier) => (
                <div
                  key={tier.name}
                  className="rounded-xl border border-neutral-200/80 bg-white p-2.5"
                >
                  <p className="text-[8.5px] font-semibold text-neutral-800">
                    {tier.name}
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-neutral-900">
                    {tier.price}
                    <span className="text-[8px] font-normal text-neutral-400">
                      /mo
                    </span>
                  </p>
                  <p className="text-[7.5px] text-neutral-500">{tier.perks}</p>
                  <div
                    className="mt-2 rounded py-1 text-center text-[9px] font-semibold text-white transition-colors"
                    style={{ backgroundColor: accentHex }}
                  >
                    Subscribe
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
