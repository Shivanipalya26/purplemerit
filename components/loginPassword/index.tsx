"use client"

import { useForm, useWatch } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { toast } from "sonner"

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { loginSchema, type LoginValues } from "@/lib/validations/auth"
import { StepCard } from "../stepCard"
import { PasswordInput } from "../passwordInput"
import { PrimaryButton } from "../primaryButton"
import { useAuthModal, useAuthSession } from "@/store/auth"
import { checkPassword, getCreatorProfileByEmail } from "@/lib/mockData"

export function LoginPassword() {
  const email = useAuthModal((s) => s.email)
  const goTo = useAuthModal((s) => s.goTo)
  const closeModal = useAuthModal((s) => s.closeModal)
  const loginUser = useAuthSession((s) => s.loginUser)

  const form = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { password: "" },
    mode: "onTouched",
    reValidateMode: "onChange",
  })

  const passwordValue = useWatch({ control: form.control, name: "password" }) ?? ""

  async function onSubmit({ password }: LoginValues) {
    const ok = await checkPassword(email, password)
    if (!ok) {
      form.setError("password", {
        message: "Incorrect password. Try again or reset it.",
      })
      return
    }

    const profile = getCreatorProfileByEmail(email)
    if (profile) {
      loginUser(profile)
      toast.success("Welcome back!")
      closeModal()
    } else {
      goTo("profile", { email, authMethod: "email" })
    }
  }

  return (
    <StepCard
      email={email}
      onBack={() => goTo("email")}
      title="Enter your password"
      description="Welcome back! Enter your password to continue."
    >
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3" noValidate>
          <FormField
            control={form.control}
            name="password"
            render={({ field, fieldState }) => (
              <FormItem className="space-y-2">
                <FormLabel className="sr-only">Password</FormLabel>
                <FormControl>
                  <PasswordInput
                    className="focus-visible:ring-0 focus-visible:ring-offset-0"
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    aria-invalid={Boolean(fieldState.error)}
                    autoFocus
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => goTo("forgot")}
              className="rounded-sm text-xs font-medium text-neutral-900 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
            >
              Forgot password?
            </button>
          </div>

          <PrimaryButton
            type="submit"
            className="mt-2"
            disabled={!passwordValue || form.formState.isSubmitting}
          >
            Log In
          </PrimaryButton>
        </form>
      </Form>
    </StepCard>
  )
}
