export interface NavItem {
  label: string
  href: string
  icon:
    | "home"
    | "bookings"
    | "messages"
    | "analytics"
    | "brands"
    | "automation"
    | "scheduling"
    | "wallet"
    | "learn"
  badge?: number
}

export interface NavSection {
  title: string
  items: NavItem[]
}

export const SIDEBAR_NAV_SECTIONS: NavSection[] = [
  {
    title: "OVERVIEW",
    items: [
      { label: "Home", href: "/dashboard", icon: "home" },
      { label: "Bookings", href: "/dashboard/bookings", icon: "bookings" },
      { label: "Messages", href: "/dashboard", icon: "messages" },
      { label: "Analytics", href: "/dashboard", icon: "analytics" },
    ],
  },
  {
    title: "MAIN",
    items: [
      { label: "Brands & Work", href: "/dashboard", icon: "brands", badge: 3 },
      { label: "DM Automation", href: "/dashboard", icon: "automation" },
      { label: "Scheduling Posts", href: "/dashboard", icon: "scheduling" },
    ],
  },
  {
    title: "MORE",
    items: [
      { label: "Wallet & Earnings", href: "/dashboard", icon: "wallet" },
      { label: "Learn & Earn", href: "/dashboard", icon: "learn" },
    ],
  },
]

export const SIDEBAR_FALLBACK_USER = {
  initials: "KD",
  name: "Karina Dang",
  email: "karinadang.design@gmail.com",
  siteSlug: "creators.app/aanya",
  siteInitials: "AK",
}
