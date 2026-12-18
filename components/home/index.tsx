"use client"

import { Button } from "../ui/button"
import { useAuthModal, useAuthSession } from "@/store/auth"

const HomePage = () => {
  const openModal = useAuthModal((s) => s.openModal)
  const user = useAuthSession((s) => s.user)

  return (
    <section className="flex min-h-[1331px] w-full flex-col items-center gap-5 bg-[#FAFAFA] px-6 py-24">
      <p className="text-[10px] uppercase tracking-[0.12em] text-neutral-500">
        Placeholder eyebrow text
      </p>

      <h1 className="max-w-[760px] text-center text-5xl font-bold leading-[1.15] tracking-normal text-neutral-800">
        Lo-Fi Dummy Headline Goes Here
      </h1>

      <p className="max-w-[480px] text-center text-base leading-snug text-neutral-500">
        Placeholder supporting copy for the dummy landing page. This text stands
        in for real messaging until content is finalized.
      </p>

      <div className="flex items-center gap-3">
        <Button
          type="button"
          onClick={() => {
            if (!user) openModal("email")
          }}
          className="h-9 rounded-sm bg-neutral-700 px-4 text-xs text-white hover:bg-neutral-800"
        >
          {user ? `Welcome, @${user.username}` : "Get Started"}
        </Button>
        <Button
          type="button"
          variant="outline"
          className="h-9 rounded-sm border-neutral-300 bg-white px-4 text-xs text-neutral-700 hover:bg-neutral-50"
        >
          Learn More
        </Button>
      </div>

      <div
        role="img"
        aria-label="Image placeholder"
        className="mt-1 flex aspect-[1000/460] w-full max-w-[1000px] items-center justify-center bg-[#D9D9D9]"
      >
        <span className="text-[10px] uppercase tracking-wider text-neutral-500">
          Image placeholder
        </span>
      </div>
    </section>
  )
}

export default HomePage
