"use client"

import Link from "next/link"
import { ArrowUpRight, Calendar1, Handshake } from "lucide-react"
import { Button } from "@/components/ui/button"
import { HERO_PREVIEW_DATA } from "@/data/bookings"

export function FirstTimeHero() {
  return (
    <div className="space-y-5">
      <header>
        <h1 className="text-2xl font-semibold text-neutral-900">
          Bookings
        </h1>
        <p className="mt-1 text-xs text-neutral-500">
          Get booked for 1:1 calls by fans and brands.
        </p>
      </header>

      <section className="relative w-full h-auto overflow-hidden rounded-2xl bg-[#111113] p-7 text-white sm:p-9">
        <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#AAA8B4]">
              {HERO_PREVIEW_DATA.eyebrow}
            </p>
            <h2 className="mt-2.5 max-w-[380px] text-2xl font-bold leading-snug tracking-tight sm:text-[28px]">
              {HERO_PREVIEW_DATA.title}
            </h2>
            <p className="mt-3 max-w-[420px] text-xs leading-relaxed text-[#C8C7D0]">
              {HERO_PREVIEW_DATA.description}
            </p>

            <div className="mt-6">
              <Button
                asChild
                className="h-10 gap-1.5 rounded-lg bg-white px-4 text-xs font-semibold text-neutral-900 hover:bg-neutral-100"
              >
                <Link href="/dashboard/bookings/availability">
                  <span>{HERO_PREVIEW_DATA.ctaLabel}</span>
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </Link>
              </Button>
              <p className="mt-2.5 text-[11px] text-[#9695A0]">
                {HERO_PREVIEW_DATA.footnote}
              </p>
            </div>
          </div>

          <div className="relative flex flex-col items-end">
            <div className="w-full max-w-[300px] rotate-3 rounded-2xl border border-neutral-200/20 bg-white p-4 text-neutral-900 shadow-2xl">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="flex size-8 items-center justify-center rounded-full bg-neutral-100 text-xs font-semibold text-neutral-800">
                    {HERO_PREVIEW_DATA.mockCard.initials}
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-neutral-900">
                      {HERO_PREVIEW_DATA.mockCard.name}
                    </p>
                    <p className="flex items-center gap-1 text-[10px] text-neutral-500">
                      {HERO_PREVIEW_DATA.mockCard.meta}
                    </p>
                  </div>
                </div>
                <span className="text-xs font-bold text-neutral-900">
                  {HERO_PREVIEW_DATA.mockCard.price}
                </span>
              </div>

              <div className="mt-3.5 grid grid-cols-2 gap-2">
                <span className="rounded-lg border border-neutral-200 py-1.5 text-center text-[11px] font-medium text-neutral-600">
                  Decline
                </span>
                <span className="rounded-lg bg-neutral-900 py-1.5 text-center text-[11px] font-medium text-white">
                  Accept
                </span>
              </div>
            </div>

            <div className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white px-3 py-1 text-[11px] font-medium text-black backdrop-blur-xs">
              <Handshake className="size-3.5 text-neutral-900" />
              <span>{HERO_PREVIEW_DATA.mockCard.brandChip}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-neutral-200/80 bg-white p-6 shadow-2xs">
        <div className="flex items-center justify-between gap-4">
          <p className="text-[10px] font-semibold uppercase tracking-[1.6px] text-neutral-500">
            GET STARTED · 2 STEPS + 2 <span className="normal-case">s</span> OPTIONAL
          </p>
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-6 rounded-full bg-neutral-200" />
            <span className="h-1.5 w-6 rounded-full bg-neutral-200" />
            <span className="text-[11px] text-neutral-400">0 of 2 done</span>
          </div>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {HERO_PREVIEW_DATA.steps.map((item) => (
            <div
              key={item.step}
              className="flex flex-col justify-between rounded-xl border border-neutral-200/80 bg-white p-5"
            >
              <div>
                <span className="flex size-5 items-center justify-center rounded-md border border-neutral-200 text-[11px] font-semibold text-neutral-600">
                  {item.step}
                </span>
                <div className="mt-3 flex items-center gap-2">
                  <h3 className="text-sm font-semibold text-neutral-900">
                    {item.title}
                  </h3>
                  {item.optional && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-neutral-100 px-2 py-0.5 text-[10px] font-medium text-neutral-500">
                      
                      Optional
                    </span>
                  )}
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-neutral-500">
                  {item.description}
                </p>
              </div>

              {item.cta && (
                <div className="mt-4">
                  <Button
                    asChild
                    size="sm"
                    className="h-8 bg-neutral-900 px-3 text-xs font-medium text-white hover:bg-neutral-800 gap-2"
                  >
                    <Link href="/dashboard/bookings/availability">
                    <Calendar1  className="size-3.5" aria-hidden="true" /> 
                    {item.cta}</Link>
                  </Button>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
