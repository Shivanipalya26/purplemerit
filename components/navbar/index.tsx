"use client"

import { useEffect } from "react"
import Link from "next/link"
import { LogOut, User } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { useAuthModal, useAuthSession } from "@/store/auth"

const links = [
  { label: "Nav 1", href: "#" },
  { label: "Nav 2", href: "#" },
  { label: "Nav 3", href: "#" },
  { label: "Nav 4", href: "#" },
]

const Navbar = () => {
  const openModal = useAuthModal((s) => s.openModal)
  const user = useAuthSession((s) => s.user)
  const hydrated = useAuthSession((s) => s.hydrated)
  const hydrate = useAuthSession((s) => s.hydrate)
  const logout = useAuthSession((s) => s.logout)

  useEffect(() => {
    if (!hydrated) {
      hydrate()
    }
  }, [hydrated, hydrate])

  function handleLogout() {
    logout()
    toast.success("Signed out")
  }

  return (
    <header className="w-full border-b border-neutral-200 bg-white">
      <nav
        aria-label="Primary"
        className="mx-auto grid h-16 w-full max-w-[1440px] grid-cols-[1fr_auto_1fr] items-center px-6 md:px-8"
      >
        <Link href="/" aria-label="Home" className="justify-self-start">
          <div className="h-6 w-28 bg-neutral-300" />
        </Link>

        <ul className="hidden items-center gap-6 md:flex">
          {links.map((l) => (
            <li key={l.label}>
              <Link
                href={l.href}
                className="text-xs text-neutral-600 transition-colors hover:text-neutral-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="ml-auto flex items-center gap-3">
          {user ? (
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2.5">
                {user.avatarUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={user.avatarUrl}
                    alt={`${user.firstName} ${user.lastName}`}
                    className="size-8 rounded-full border border-neutral-200 object-cover"
                  />
                ) : (
                  <div className="flex size-8 items-center justify-center rounded-full bg-neutral-200 text-neutral-600">
                    <User className="size-4" aria-hidden="true" />
                  </div>
                )}
                <div className="hidden text-left sm:block">
                  <p className="text-xs font-semibold leading-tight text-neutral-900">
                    {user.firstName} {user.lastName}
                  </p>
                  <p className="text-[11px] leading-tight text-neutral-500">
                    @{user.username}
                  </p>
                </div>
              </div>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={handleLogout}
                className="h-8 gap-1.5 px-2.5 text-xs text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900"
              >
                <LogOut className="size-3.5" aria-hidden="true" />
                Sign Out
              </Button>
            </div>
          ) : (
            <>
              <Button
                type="button"
                variant="ghost"
                className="h-9 px-3 text-sm font-normal text-neutral-950 hover:bg-neutral-200/60"
                onClick={() => openModal("email")}
              >
                Sign In
              </Button>
              <Button
                type="button"
                className="h-9 bg-[#1a1a1a] px-4 text-sm font-normal text-white hover:bg-neutral-700"
                onClick={() => openModal("email")}
              >
                Join as a Creator
              </Button>
            </>
          )}
        </div>
      </nav>
    </header>
  )
}

export default Navbar
