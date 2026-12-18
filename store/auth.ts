import { create } from "zustand"
import { getCurrentSession, setCurrentSession, type CreatorProfile } from "@/lib/mockData"

export type AuthStep =
  | "email"
  | "phone"
  | "login"
  | "signup"
  | "otp"
  | "forgot"
  | "forgot-sent"
  | "profile"

interface AuthModalState {
  open: boolean
  step: AuthStep
  email: string
  phone: string
  authMethod: "email" | "phone"
  openModal: (step?: AuthStep) => void
  closeModal: () => void
  setOpen: (open: boolean) => void
  goTo: (
    step: AuthStep,
    patch?: { email?: string; phone?: string; authMethod?: "email" | "phone" }
  ) => void
}

export const useAuthModal = create<AuthModalState>((set) => ({
  open: false,
  step: "email",
  email: "",
  phone: "",
  authMethod: "email",
  openModal: (step = "email") =>
    set({
      open: true,
      step,
      email: "",
      phone: "",
      authMethod: step === "phone" ? "phone" : "email",
    }),
  closeModal: () => set({ open: false }),
  setOpen: (open) => set({ open }),
  goTo: (step, patch) => set((state) => ({ ...state, step, ...patch })),
}))

interface AuthSessionState {
  user: CreatorProfile | null
  hydrated: boolean
  hydrate: () => void
  loginUser: (profile: CreatorProfile) => void
  logout: () => void
}

export const useAuthSession = create<AuthSessionState>((set) => ({
  user: null,
  hydrated: false,
  hydrate: () => {
    const session = getCurrentSession()
    set({ user: session, hydrated: true })
  },
  loginUser: (profile) => {
    setCurrentSession(profile)
    set({ user: profile, hydrated: true })
  },
  logout: () => {
    setCurrentSession(null)
    set({ user: null, hydrated: true })
  },
}))
