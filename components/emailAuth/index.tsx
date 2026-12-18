"use client"

import { useForm, useWatch } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Smartphone } from "lucide-react"

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { emailSchema, type EmailValues } from "@/lib/validations/auth"
import { PrimaryButton } from "../primaryButton"
import { useAuthModal } from "@/store/auth"
import { Input } from "../ui/input"
import { emailExists } from "@/lib/mockData"

export function EmailAuth() {
  const goTo = useAuthModal((s) => s.goTo)
  const savedEmail = useAuthModal((s) => s.email)

  const form = useForm<EmailValues>({
    resolver: zodResolver(emailSchema),
    defaultValues: { email: savedEmail },
    mode: "onTouched",
    reValidateMode: "onChange",
  })

  const emailValue = useWatch({ control: form.control, name: "email" }) ?? ""

  function onSubmit({ email }: EmailValues) {
    const clean = email.trim()
    goTo(emailExists(clean) ? "login" : "signup", {
      email: clean,
      authMethod: "email",
    })
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5" noValidate>
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem className="space-y-2">
              <div className="flex items-center justify-between">
                <FormLabel className="text-sm font-semibold text-neutral-900">
                  Email
                </FormLabel>
                <button
                  type="button"
                  onClick={() => goTo("phone")}
                  className="inline-flex items-center gap-1.5 rounded-sm text-sm font-medium text-neutral-900 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
                >
                  <Smartphone className="size-3.5" aria-hidden="true" />
                  Use Mobile Number
                </button>
              </div>
              <FormControl>
                <Input
                  type="email"
                  autoComplete="email"
                  placeholder="you@email.com"
                  className="h-12 text-sm focus-visible:ring-0 focus-visible:ring-offset-0"
                  autoFocus
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <PrimaryButton type="submit" disabled={!emailValue?.trim()}>
          Continue with Email
        </PrimaryButton>
      </form>
    </Form>
  )
}