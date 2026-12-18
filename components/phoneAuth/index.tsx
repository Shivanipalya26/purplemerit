"use client"

import { useForm, useWatch } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Mail } from "lucide-react"
import { toast } from "sonner"

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { phoneSchema, type PhoneValues } from "@/lib/validations/auth"
import { PrimaryButton } from "../primaryButton"
import { useAuthModal } from "@/store/auth"
import { formatPhone, parsePhone } from "@/lib/phone"

export function PhoneAuth() {
  const goTo = useAuthModal((s) => s.goTo)
  const savedPhone = useAuthModal((s) => s.phone)

  const form = useForm<PhoneValues>({
    resolver: zodResolver(phoneSchema),
    defaultValues: { phone: savedPhone },
    mode: "onTouched",
    reValidateMode: "onChange",
  })

  const phoneValue = useWatch({ control: form.control, name: "phone" }) ?? ""

  async function onSubmit({ phone }: PhoneValues) {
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
        toast.error(data?.error ?? "Could not send verification code.")
        return
      }

      toast.success("Code sent", {
        description: `Demo code: ${data?.otp ?? ""}`,
      })
      goTo("otp", { phone, authMethod: "phone" })
    } catch {
      toast.error("Could not send verification code. Please try again.")
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5" noValidate>
        <FormField
          control={form.control}
          name="phone"
          render={({ field }) => (
            <FormItem className="space-y-2">
              <div className="flex items-center justify-between">
                <FormLabel className="text-sm font-semibold text-neutral-900">
                  Mobile number
                </FormLabel>
                <button
                  type="button"
                  onClick={() => goTo("email")}
                  className="inline-flex items-center gap-1.5 rounded-sm text-sm font-medium text-neutral-900 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
                >
                  <Mail className="size-3.5" aria-hidden="true" />
                  Use Email
                </button>
              </div>
              <FormControl>
                <Input
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel"
                  placeholder="+91 00000 00000"
                  className="h-12 text-sm focus-visible:ring-0 focus-visible:ring-offset-0"
                  autoFocus
                  {...field}
                  value={formatPhone(field.value)}
                  onChange={(e) => field.onChange(parsePhone(e.target.value))}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <PrimaryButton
          type="submit"
          disabled={!phoneValue?.trim() || form.formState.isSubmitting}
        >
          Send Code
        </PrimaryButton>
      </form>
    </Form>
  )
}
