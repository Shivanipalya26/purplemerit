"use client"

import type { ReactNode } from "react"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { AuthStep, useAuthModal } from "@/store/auth"
import { AuthCard } from "../authCard"
import { CreatePassword } from "../createPassword"
import { EmailAuth } from "../emailAuth"
import { ForgotPassword, ForgotPasswordSent } from "../forgotPassword"
import { LoginPassword } from "../loginPassword"
import { OtpVerification } from "../otpVerification"
import { PhoneAuth } from "../phoneAuth"
import { ProfileCompletion } from "../profileCompletion"

const STEP_RENDERERS: Record<AuthStep, () => ReactNode> = {
  email: () => (
    <AuthCard social>
      <EmailAuth />
    </AuthCard>
  ),
  phone: () => (
    <AuthCard>
      <PhoneAuth />
    </AuthCard>
  ),
  login: () => <LoginPassword />,
  signup: () => <CreatePassword />,
  otp: () => <OtpVerification />,
  forgot: () => <ForgotPassword />,
  "forgot-sent": () => <ForgotPasswordSent />,
  profile: () => <ProfileCompletion />,
}

export function AuthModal() {
  const open = useAuthModal((s) => s.open)
  const step = useAuthModal((s) => s.step)
  const setOpen = useAuthModal((s) => s.setOpen)

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-h-[calc(100dvh-2rem)] max-w-[calc(100%-2rem)] gap-0 overflow-y-auto rounded-xl border-neutral-200 bg-white p-0 shadow-xl sm:max-w-[520px]">
        {STEP_RENDERERS[step]()}
      </DialogContent>
    </Dialog>
  )
}
