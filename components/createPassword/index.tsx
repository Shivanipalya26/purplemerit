"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { AlertTriangle } from "lucide-react"
import { toast } from "sonner"

import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
} from "@/components/ui/form"
import {
  PASSWORD_HINT,
  createPasswordSchema,
  type CreatePasswordValues,
} from "@/lib/validations/auth"
import { StepCard } from "../stepCard"
import { PasswordInput } from "../passwordInput"
import { PrimaryButton } from "../primaryButton"
import { useAuthModal } from "@/store/auth"
import { registerUser } from "@/lib/mockData"

export function CreatePassword() {
  const email = useAuthModal((s) => s.email)
  const goTo = useAuthModal((s) => s.goTo)

  const form = useForm<CreatePasswordValues>({
    resolver: zodResolver(createPasswordSchema),
    defaultValues: { password: "" },
    reValidateMode: "onChange",
  })

  async function onSubmit({ password }: CreatePasswordValues) {
    await registerUser(email, password)
    toast.success("Account created", {
      description: "Enter your password to log in.",
    })
    goTo("login", { email, authMethod: "email" })
  }

  return (
    <StepCard
      email={email}
      onBack={() => goTo("email")}
      title="Create a password"
      description="You're creating a new Creators.app account."
    >
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5" noValidate>
          <FormField
            control={form.control}
            name="password"
            render={({ field, fieldState }) => (
              <FormItem className="space-y-2">
                <FormLabel className="sr-only">Password</FormLabel>
                <FormControl>
                  <PasswordInput
                    className="focus-visible:ring-0 focus-visible:ring-offset-0"
                    autoComplete="new-password"
                    placeholder="Create a password"
                    aria-invalid={Boolean(fieldState.error)}
                    autoFocus
                    {...field}
                  />
                </FormControl>
                {fieldState.error ? (
                  <p className="flex items-start gap-1.5 text-xs font-medium text-destructive">
                    <AlertTriangle className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
                    <span>{fieldState.error.message}</span>
                  </p>
                ) : (
                  <FormDescription className="text-neutral-500">
                    {PASSWORD_HINT}
                  </FormDescription>
                )}
              </FormItem>
            )}
          />

          <PrimaryButton
            type="submit"
            // disabled={!passwordValue || form.formState.isSubmitting}
          >
            Create Account
          </PrimaryButton>
        </form>
      </Form>
    </StepCard>
  )
}