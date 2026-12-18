"use client"

import { CreditCard, Image as ImageIcon, Link2 } from "lucide-react"
import { cn } from "@/lib/utils"
import type { WebsiteTheme } from "@/lib/mockData"
import {
  WEBSITE_COLOR_OPTIONS,
  WEBSITE_FONT_OPTIONS,
} from "@/lib/websiteTheme"

interface ThemeCustomizerProps {
  selectedColor: WebsiteTheme["color"]
  selectedFont: WebsiteTheme["font"]
  onSelectColor: (color: WebsiteTheme["color"]) => void
  onSelectFont: (font: WebsiteTheme["font"]) => void
}

const FEATURE_ITEMS = [
  {
    icon: ImageIcon,
    text: "Post exclusive content for your subscribers",
  },
  {
    icon: CreditCard,
    text: "Sell memberships & one-off unlocks",
  },
  {
    icon: Link2,
    text: "Replace every other bio link with this one",
  },
]

export function ThemeCustomizer({
  selectedColor,
  selectedFont,
  onSelectColor,
  onSelectFont,
}: ThemeCustomizerProps) {
  return (
    <aside className="space-y-4">
      <div className="rounded-2xl border border-neutral-200/90 bg-white p-6 shadow-2xs">
        <h2 className="text-[17px] font-semibold text-neutral-900">
          Make it yours
        </h2>
        <p className="mt-1 text-xs text-neutral-500">
          Pick a look for your site. You can change this anytime.
        </p>

        <div className="mt-5">
          <p className="text-xs font-medium text-neutral-800">Color</p>
          <div className="mt-3 flex items-start gap-5">
            {WEBSITE_COLOR_OPTIONS.map((color) => {
              const selected = selectedColor === color.id
              return (
                <button
                  key={color.id}
                  type="button"
                  onClick={() => onSelectColor(color.id)}
                  className="flex flex-col items-center gap-1.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900"
                >
                  <span
                    className={cn(
                      "flex size-8 items-center justify-center rounded-full transition-all",
                      selected && "ring-2 ring-neutral-900 ring-offset-2"
                    )}
                    style={{ backgroundColor: color.hex }}
                  />
                  <span
                    className={cn(
                      "text-[11px]",
                      selected
                        ? "font-semibold text-neutral-900"
                        : "text-neutral-500"
                    )}
                  >
                    {color.label}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="mt-5">
          <p className="text-xs font-medium text-neutral-800">Font</p>
          <div className="mt-2.5 space-y-2">
            {WEBSITE_FONT_OPTIONS.map((font) => {
              const selected = selectedFont === font.id
              return (
                <button
                  key={font.id}
                  type="button"
                  onClick={() => onSelectFont(font.id)}
                  style={{ fontFamily: font.fontFamily }}
                  className={cn(
                    "flex w-full items-center gap-2.5 rounded-lg border px-3.5 py-2.5 text-left text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900",
                    selected
                      ? "border-neutral-900 bg-[#F3F3F1] font-medium text-neutral-900"
                      : "border-transparent bg-[#F3F3F1] text-neutral-700 hover:border-neutral-300"
                  )}
                >
                  <span className="text-xs font-medium text-neutral-500">Aa</span>
                  <span>{font.label}</span>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      <div className="space-y-3.5 rounded-2xl border border-neutral-200/90 bg-white p-5 shadow-2xs">
        {FEATURE_ITEMS.map(({ icon: Icon, text }) => (
          <div key={text} className="flex items-center gap-2.5">
            <Icon className="size-4 shrink-0 text-neutral-400" aria-hidden="true" />
            <p className="text-xs text-neutral-600">{text}</p>
          </div>
        ))}
      </div>
    </aside>
  )
}
