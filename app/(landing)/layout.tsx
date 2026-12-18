import { AuthModal } from "@/components/authModal"

export default function LandingLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <AuthModal />
    </>
  )
}
