"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { updateCreatorTheme, type WebsiteTheme } from "@/lib/mockData"
import { getColorOption, getFontOption } from "@/lib/websiteTheme"
import { useAuthSession } from "@/store/auth"
import { ThemeCustomizer } from "./themeCustomizer"
import { WebsitePreview } from "./websitePreview"

export function WebsiteOnboarding() {
  const router = useRouter()
  const user = useAuthSession((s) => s.user)
  const hydrated = useAuthSession((s) => s.hydrated)
  const hydrate = useAuthSession((s) => s.hydrate)
  const loginUser = useAuthSession((s) => s.loginUser)

  const [selectedColor, setSelectedColor] = useState<WebsiteTheme["color"]>("purple")
  const [selectedFont, setSelectedFont] = useState<WebsiteTheme["font"]>("geist")

  useEffect(() => {
    if (!hydrated) {
      hydrate()
    }
  }, [hydrated, hydrate])

  const activeColor = getColorOption(selectedColor)
  const activeFont = getFontOption(selectedFont)

  const displayName = user
    ? `${user.firstName} ${user.lastName}`
    : "Maya Chen"
  const username = user?.username ?? "aanya"

  function handleComplete() {
    const theme: WebsiteTheme = { color: selectedColor, font: selectedFont }
    if (user) {
      const updated = updateCreatorTheme(user.id, theme)
      loginUser(updated ?? { ...user, websiteTheme: theme })
    }
    toast.success("Website ready!", {
      description: `creators.app/${username} is customized with ${activeColor.label} & ${activeFont.label}.`,
    })
    router.push("/dashboard/bookings")
  }

  function handleSkip() {
    router.push("/dashboard/bookings")
  }

  return (
    <main className="min-h-screen bg-white px-4 py-10 sm:px-8 lg:py-12">
      <div className="mx-auto max-w-[1300px]">
        <header className="text-center">
          <h1 className="text-[26px] font-bold tracking-tight text-neutral-900">
            Here&apos;s your website
          </h1>
          <p className="mt-1 text-[13px] text-neutral-500">
            Preview and customize the look — you can always change this later.
          </p>
        </header>

        <div className="mt-8 grid items-start gap-6 lg:grid-cols-[1fr_340px]">
          <div className="space-y-6">
            <WebsitePreview
              username={username}
              displayName={displayName}
              avatarUrl={user?.avatarUrl}
              accentHex={activeColor.hex}
              fontFamily={activeFont.fontFamily}
            />

            <div className="flex flex-wrap items-center gap-3">
              <Button
                type="button"
                onClick={handleComplete}
                className="h-10 rounded-lg px-5 text-xs font-medium text-white transition-colors"
                style={{ backgroundColor: activeColor.hex }}
              >
                Complete Building the Website
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={handleSkip}
                className="h-10 rounded-lg border-neutral-200 bg-neutral-50/80 px-5 text-xs font-medium text-neutral-700 hover:bg-neutral-100"
              >
                Skip to Dashboard
              </Button>
            </div>
          </div>

          <ThemeCustomizer
            selectedColor={selectedColor}
            selectedFont={selectedFont}
            onSelectColor={setSelectedColor}
            onSelectFont={setSelectedFont}
          />
        </div>
      </div>
    </main>
  )
}
