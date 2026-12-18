# Creators.app — Creator Registration, Website Onboarding & Bookings

A Next.js + TypeScript application implementing the **Creators.app** creator onboarding, authentication, website customization, and 1:1 bookings & availability management experience.

---

## Tech Stack

| Category | Technology | Purpose |
| --- | --- | --- |
| Framework | [Next.js 16](https://nextjs.org) (App Router) + [React 19](https://react.dev) + [TypeScript 5](https://www.typescriptlang.org) | Application routing, SSR/CSR, and type safety |
| Styling | [Tailwind CSS v4](https://tailwindcss.com) + `tw-animate-css` | Utility-first styling and animations |
| UI Primitives | [shadcn/ui](https://ui.shadcn.com) + [Radix UI](https://www.radix-ui.com) | Accessible dialogs, popovers, checkboxes, selects, command lists, and OTP inputs |
| Icons | [Lucide React](https://lucide.dev) | UI iconography |
| Forms & Validation | [React Hook Form](https://react-hook-form.com) + [Zod](https://zod.dev) | Auth, profile completion, and validation schemas |
| Dates & Time | [date-fns](https://date-fns.org) | Real-time call countdowns, lobby open times, and calendar formatting |
| State Management | [Zustand](https://zustand-demo.pmnd.rs) | Auth modal step machine, session state, and bookings/availability store |
| Notifications | [Sonner](https://sonner.emilkowal.ski) | Success, error, and demo OTP toast notifications |

---

### 1. Creator Registration & Login
- **Email / Phone Entry:** Branches automatically based on whether the email exists or switches to mobile entry.
- **Create Password:** New accounts create a password.
- **Profile Completion:**
  - Avatar upload with validation for missing photo, unsupported type, or size `> 5MB`.

### 2. Website Preview & Customize
- Live interactive preview of the creator's public site (`creators.app/<username>`) with color swatches (`Purple`, `Charcoal`, `Orange`, `Red`) and font family selector (`Geist`, `Figtree`, `DM Sans`, `Urbanist`).
- **Complete Building the Website** persists the theme and routes to `/dashboard/bookings`.

### 3. Bookings & Availability
- **First-Time Intro:** Shown until availability is saved for the first time, with a 2-step setup checklist.
- **Availability & Pricing:**
  - Weekly hours with inline **TimePicker** that greys out already-used start times.
  - Smart **Copy** popover  that detects days with matching hours and enables copying to remaining or disabled days.
  - **Add unavailable days** calendar modal highlighting already-blocked dates and warning about conflicting booked calls.
  - **Booking rules** (`Break between calls`, `Notice before a booking`, `Book up to`) and **Pricing** tab.
  - Unsaved-changes confirmation modals when navigating back or switching tabs, plus the saved confirmation pill.
- **Active Bookings:**
  - KPI stat cards, **Needs your response** cards, **View details** side drawer, **Decline** reason modal with green refund toast + **Undo**.
  - **Next call** dark card with real-time countdowns, **Upcoming** list with per-call actions and **Cancel all upcoming calls** , and global 10-minute / live call notifications.

---

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

---

## Getting Started

```bash
# Install dependencies
pnpm install

# Start the development server
pnpm dev

# Lint and typecheck
pnpm lint
npx tsc --noEmit

# Production build
pnpm build
```