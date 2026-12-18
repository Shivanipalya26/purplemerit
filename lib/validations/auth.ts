import { z } from "zod"

export const emailSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address.")
    .email("Please enter a valid email address."),
})

export const phoneSchema = z.object({
  // 10 raw digits, Indian mobile numbers start with 6-9
  phone: z
    .string()
    .min(1, "Please enter your mobile number.")
    .regex(/^[6-9]\d{9}$/, "Please enter a valid 10-digit mobile number."),
})

export const loginSchema = z.object({
  password: z.string().min(1, "Please enter your password."),
})

export const PASSWORD_HINT =
  "Use 8+ characters with a mix of letters, numbers & symbols."

export const PASSWORD_ERROR =
  "Password must be 8+ characters and include a letter, a number, and a symbol."

export const createPasswordSchema = z.object({
  password: z
    .string()
    .min(8, PASSWORD_ERROR)
    .regex(/[A-Za-z]/, PASSWORD_ERROR)
    .regex(/\d/, PASSWORD_ERROR)
    .regex(/[^A-Za-z0-9]/, PASSWORD_ERROR),
})

export const otpSchema = z.object({
  code: z.string().length(6, "Enter the 6-digit verification code."),
})

export const profileSchema = z.object({
  firstName: z.string().trim().min(1, "First name is required."),
  lastName: z.string().trim().min(1, "Last name is required."),
  username: z
    .string()
    .trim()
    .toLowerCase()
    .min(3, "Username must be at least 3 characters.")
    .max(24, "Username must be 24 characters or fewer.")
    .regex(
      /^[a-z0-9](?:[a-z0-9._]*[a-z0-9])?$/,
      "Use lowercase letters, numbers, dots, or underscores."
    ),
})

export type EmailValues = z.infer<typeof emailSchema>
export type PhoneValues = z.infer<typeof phoneSchema>
export type LoginValues = z.infer<typeof loginSchema>
export type CreatePasswordValues = z.infer<typeof createPasswordSchema>
export type OtpValues = z.infer<typeof otpSchema>
export type ProfileValues = z.infer<typeof profileSchema>
