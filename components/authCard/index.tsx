"use client"

import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { AppleIcon, GoogleIcon } from "@/icons/socialIcons"

export function AuthCard({
  social = false,
  children,
}: {
  social?: boolean
  children: React.ReactNode
}) {
  return (
    <>
      <div className="px-6 pb-8 pt-12 sm:px-12">
        <DialogHeader className="items-center gap-0 text-center sm:text-center">
          <div
            aria-hidden="true"
            className="mb-5 size-[72px] rounded-full"
            style={{
              backgroundImage: "repeating-conic-gradient(#e5e5e5 0% 25%, #ffffff 0% 50%)",
              backgroundSize: "8px 8px",
            }}
          />
          <DialogTitle className="text-lg font-semibold text-neutral-900">
            Welcome to Creators.app
          </DialogTitle>
          <DialogDescription className="mt-1.5 text-sm text-neutral-600">
            Please sign in or sign up below.
          </DialogDescription>
        </DialogHeader>

        <div className="mt-10">{children}</div>
      </div>

      {social && (
        <div className="px-6 pb-8 sm:px-12">
          <div className="relative flex items-center py-2">
            <div className="grow border-t border-neutral-200" />
            <span className="mx-3 shrink-0 text-xs text-neutral-400">or</span>
            <div className="grow border-t border-neutral-200" />
          </div>
          <div className="mt-4 space-y-3">
            <Button
              type="button"
              variant="outline"
              className="h-10 w-full gap-2 text-sm font-medium"
              onClick={() => toast.info("Google sign-in is not connected in this demo")}
            >
              <GoogleIcon />
              Sign in with Google
            </Button>
            <Button
              type="button"
              variant="outline"
              className="h-10 w-full gap-2 text-sm font-medium"
              onClick={() => toast.info("Apple sign-in is not connected in this demo")}
            >
              <AppleIcon />
              Sign in with Apple
            </Button>
          </div>
        </div>
      )}
    </>
  )
}

