"use client"

import { useEffect, useState } from "react"
import { useForm, useWatch } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { REGEXP_ONLY_DIGITS } from "input-otp"
import { toast } from "sonner"

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp"
import { formatPhone } from "@/lib/phone"
import { otpSchema, type OtpValues } from "@/lib/validations/auth"
import { StepCard } from "../stepCard"
import { PrimaryButton } from "../primaryButton"
import { useAuthModal, useAuthSession } from "@/store/auth"
import { getCreatorProfileByPhone } from "@/lib/mockData"

const RESEND_SECONDS = 30

export function OtpVerification() {
  const phone = useAuthModal((s) => s.phone)
  const goTo = useAuthModal((s) => s.goTo)
  const closeModal = useAuthModal((s) => s.closeModal)
  const loginUser = useAuthSession((s) => s.loginUser)
  const [secondsLeft, setSecondsLeft] = useState(RESEND_SECONDS)

  useEffect(() => {
    if (secondsLeft <= 0) return
    const id = setTimeout(() => setSecondsLeft((s) => s - 1), 1000)
    return () => clearTimeout(id)
  }, [secondsLeft])

  const form = useForm<OtpValues>({
    resolver: zodResolver(otpSchema),
    defaultValues: { code: "" },
    mode: "onChange",
  })

  const codeValue = useWatch({ control: form.control, name: "code" }) ?? ""

  async function onSubmit({ code }: OtpValues) {
    try {
      const res = await fetch("/api/auth/otp", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone, code }),
      })

      if (!res.ok) {
        const data = (await res.json().catch(() => null)) as { error?: string } | null
        form.setError("code", {
          message: data?.error ?? "That code doesn't match. Try again.",
        })
        return
      }

      const existing = getCreatorProfileByPhone(phone)
      if (existing) {
        loginUser(existing)
        toast.success("Welcome back!")
        closeModal()
      } else {
        toast.success("Mobile number verified")
        goTo("profile", { phone, authMethod: "phone" })
      }
    } catch {
      form.setError("code", {
        message: "Could not verify code. Please try again.",
      })
    }
  }

  async function resend() {
    try {
      const res = await fetch("/api/auth/otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone }),
      })

      const data = (await res.json().catch(() => null)) as {
        otp?: string
        error?: string
      } | null

      if (!res.ok) {
        toast.error(data?.error ?? "Could not resend code. Please try again.")
        return
      }

      setSecondsLeft(RESEND_SECONDS)
      form.reset({ code: "" })
      toast.success("New code sent", {
        description: `Demo code: ${data?.otp ?? ""}`,
      })
    } catch {
      toast.error("Could not resend code. Please try again.")
    }
  }

  return (
    <StepCard
      onBack={() => goTo("phone")}
      title="Enter verification code"
      description={`We sent a 6-digit code to ${formatPhone(phone)}.`}
    >
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5" noValidate>
          <FormField
            control={form.control}
            name="code"
            render={({ field, fieldState }) => (
              <FormItem className="space-y-2">
                <FormLabel className="sr-only">Verification code</FormLabel>
                <FormControl>
                  <InputOTP
                    maxLength={6}
                    pattern={REGEXP_ONLY_DIGITS}
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    autoFocus
                    containerClassName="w-full"
                    {...field}
                  >
                    <InputOTPGroup className="w-full gap-2">
                      {Array.from({ length: 6 }).map((_, i) => (
                        <InputOTPSlot
                          key={i}
                          index={i}
                          aria-invalid={Boolean(fieldState.error)}
                          className="h-12 flex-1 rounded-md border text-base"
                        />
                      ))}
                    </InputOTPGroup>
                  </InputOTP>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <p className="text-center text-xs text-neutral-500" aria-live="polite">
            Didn&apos;t get a code?{" "}
            {secondsLeft > 0 ? (
              <>Resend in 00:{String(secondsLeft).padStart(2, "0")}</>
            ) : (
              <button
                type="button"
                onClick={resend}
                className="rounded-sm font-medium text-neutral-900 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
              >
                Resend code
              </button>
            )}
          </p>

          <PrimaryButton
            type="submit"
            disabled={codeValue.length < 6 || form.formState.isSubmitting}
          >
            Verify
          </PrimaryButton>
        </form>
      </Form>
    </StepCard>
  )
}
