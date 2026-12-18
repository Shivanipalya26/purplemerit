"use client"

import { toast } from "sonner"
import { StepCard } from "../stepCard"
import { PrimaryButton } from "../primaryButton"
import { useAuthModal } from "@/store/auth"

export function ForgotPassword() {
  const email = useAuthModal((s) => s.email)
  const goTo = useAuthModal((s) => s.goTo)

  return (
    <StepCard
      email={email}
      onBack={() => goTo("login")}
      title="Reset your password"
      description="We'll send a reset link to the email above."
    >
      <PrimaryButton type="button" onClick={() => goTo("forgot-sent")}>
        Send Reset Link
      </PrimaryButton>
    </StepCard>
  )
}

export function ForgotPasswordSent() {
  const email = useAuthModal((s) => s.email)
  const goTo = useAuthModal((s) => s.goTo)

  return (
    <StepCard
      email={email}
      onBack={() => goTo("forgot")}
      title="Check your inbox"
      description={`We've sent a password reset link to ${email}.`}
    >
      <div className="space-y-4">
        <PrimaryButton type="button" onClick={() => goTo("login")}>
          Back to Log In
        </PrimaryButton>
        <p className="text-center text-xs text-neutral-500">
          Didn&apos;t get it?{" "}
          <button
            type="button"
            onClick={() => toast.success("Reset link sent again", { description: email })}
            className="rounded-sm font-medium text-neutral-900 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
          >
            Resend link
          </button>
        </p>
      </div>
    </StepCard>
  )
}