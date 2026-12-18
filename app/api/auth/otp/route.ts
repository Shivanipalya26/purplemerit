import { NextResponse } from "next/server"
import { z } from "zod"

const sendSchema = z.object({
  phone: z.string().regex(/^[6-9]\d{9}$/, "Invalid 10-digit mobile number"),
})

const verifySchema = z.object({
  phone: z.string().regex(/^[6-9]\d{9}$/, "Invalid 10-digit mobile number"),
  code: z.string().length(6, "Invalid 6-digit code"),
})

const OTP_TTL_MS = 5 * 60 * 1000
const otpStore = new Map<string, { code: string; expiresAt: number }>()

function generateOtp() {
  return String(Math.floor(100000 + Math.random() * 900000))
}

export async function POST(request: Request) {
  try {
    const json = await request.json()
    const parsed = sendSchema.safeParse(json)
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please enter a valid 10-digit mobile number." },
        { status: 400 }
      )
    }

    const { phone } = parsed.data
    const code = generateOtp()
    otpStore.set(phone, { code, expiresAt: Date.now() + OTP_TTL_MS })

    return NextResponse.json({ sent: true, otp: code })
  } catch {
    return NextResponse.json(
      { error: "Could not send verification code. Please try again." },
      { status: 500 }
    )
  }
}

export async function PUT(request: Request) {
  try {
    const json = await request.json()
    const parsed = verifySchema.safeParse(json)
    if (!parsed.success) {
      return NextResponse.json(
        { valid: false, error: "That code doesn't match. Try again." },
        { status: 400 }
      )
    }

    const { phone, code } = parsed.data
    const entry = otpStore.get(phone)

    if (entry && entry.expiresAt > Date.now() && entry.code === code) {
      otpStore.delete(phone)
      return NextResponse.json({ valid: true })
    }

    return NextResponse.json(
      { valid: false, error: "That code doesn't match. Try again." },
      { status: 400 }
    )
  } catch {
    return NextResponse.json(
      { valid: false, error: "Could not verify code. Please try again." },
      { status: 500 }
    )
  }
}
