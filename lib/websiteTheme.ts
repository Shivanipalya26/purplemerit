import type { WebsiteTheme } from "./mockData"

export interface ColorOption {
  id: WebsiteTheme["color"]
  label: string
  hex: string
}

export interface FontOption {
  id: WebsiteTheme["font"]
  label: string
  fontFamily: string
}

export const WEBSITE_COLOR_OPTIONS: ColorOption[] = [
  { id: "purple", label: "Purple", hex: "#6226E6" },
  { id: "charcoal", label: "Charcoal", hex: "#0A0A0A" },
  { id: "orange", label: "Orange", hex: "#F2541B" },
  { id: "red", label: "Red", hex: "#EF2B2D" },
]

export const WEBSITE_FONT_OPTIONS: FontOption[] = [
  { id: "geist", label: "Geist", fontFamily: "var(--font-geist), sans-serif" },
  { id: "figtree", label: "Figtree", fontFamily: "var(--font-figtree), sans-serif" },
  { id: "dm-sans", label: "DM Sans", fontFamily: "var(--font-dm-sans), sans-serif" },
  { id: "urbanist", label: "Urbanist", fontFamily: "var(--font-urbanist), sans-serif" },
]

export function getColorOption(id: WebsiteTheme["color"]): ColorOption {
  return WEBSITE_COLOR_OPTIONS.find((c) => c.id === id) ?? WEBSITE_COLOR_OPTIONS[0]
}

export function getFontOption(id: WebsiteTheme["font"]): FontOption {
  return WEBSITE_FONT_OPTIONS.find((f) => f.id === id) ?? WEBSITE_FONT_OPTIONS[0]
}
