import Link from "next/link"
import { Button } from "@/components/ui/button"

const links = [
  { label: "Nav 1", href: "#" },
  { label: "Nav 2", href: "#" },
  { label: "Nav 3", href: "#" },
  { label: "Nav 4", href: "#" },
]

const Navbar = () => {
  return (
    <header className="w-full border-b border-neutral-200 bg-white">
      <nav
        aria-label="Primary"
        className="mx-auto grid h-16 w-full max-w-[1440px] grid-cols-[1fr_auto_1fr] items-center px-6 md:px-8"
      >
        <Link href="/" aria-label="Home" className="justify-self-start">
          <div className="h-6 w-28  bg-neutral-300" />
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

        <div className="col-start-3 flex items-center gap-4 justify-self-end">
          <Link
            href="/sign-in"
            className="text-xs text-neutral-700 hover:text-neutral-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
          >
            Sign In
          </Link>
          <Button
            asChild
            size="sm"
            className="h-8 rounded-sm bg-neutral-950 px-3 text-xs text-white hover:bg-neutral-800"
          >
            <Link href="/join">Join as a Creator</Link>
          </Button>
        </div>
      </nav>
    </header>
  )
}

export default Navbar;