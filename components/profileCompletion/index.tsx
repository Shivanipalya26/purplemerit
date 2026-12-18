"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { useRouter } from "next/navigation"
import { useForm, useWatch } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { AlertTriangle, Camera, Plus, User } from "lucide-react"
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
import { DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { profileSchema, type ProfileValues } from "@/lib/validations/auth"
import {
  isUsernameTaken,
  saveCreatorProfile,
  suggestUsernames,
} from "@/lib/mockData"
import { useAuthModal, useAuthSession } from "@/store/auth"
import { cn } from "@/lib/utils"
import { PrimaryButton } from "../primaryButton"
import { CropPhoto } from "./cropPhoto"

const MAX_FILE_BYTES = 5 * 1024 * 1024 // 5MB
const ACCEPTED_TYPES = new Set(["image/png", "image/jpeg", "image/jpg", "image/webp"])

export function ProfileCompletion() {
  const router = useRouter()
  const email = useAuthModal((s) => s.email)
  const phone = useAuthModal((s) => s.phone)
  const authMethod = useAuthModal((s) => s.authMethod)
  const closeModal = useAuthModal((s) => s.closeModal)
  const loginUser = useAuthSession((s) => s.loginUser)

  const fileInputRef = useRef<HTMLInputElement | null>(null)
  const [avatarUrl, setAvatarUrl] = useState("")
  const [photoError, setPhotoError] = useState<string | null>(null)
  const [cropSource, setCropSource] = useState<{
    src: string
    failed?: boolean
  } | null>(null)

  const form = useForm<ProfileValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      username: "",
    },
    mode: "onTouched",
    reValidateMode: "onChange",
  })

  const firstName = useWatch({ control: form.control, name: "firstName" }) ?? ""
  const lastName = useWatch({ control: form.control, name: "lastName" }) ?? ""
  const username = useWatch({ control: form.control, name: "username" }) ?? ""

  const usernameTaken = useMemo(() => {
    const clean = username.trim().toLowerCase()
    return clean.length >= 3 && isUsernameTaken(clean)
  }, [username])

  const suggestions = useMemo(() => {
    if (!usernameTaken) return []
    return suggestUsernames(firstName, lastName, username)
  }, [usernameTaken, firstName, lastName, username])

  useEffect(() => {
    return () => {
      if (cropSource?.src.startsWith("blob:")) {
        URL.revokeObjectURL(cropSource.src)
      }
    }
  }, [cropSource])

  function openFilePicker() {
    fileInputRef.current?.click()
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    e.target.value = ""
    if (!file) return

    if (!ACCEPTED_TYPES.has(file.type)) {
      setPhotoError("Please use a PNG or JPG image under 5MB.")
      return
    }

    if (file.size > MAX_FILE_BYTES) {
      setPhotoError("This file is too large. Please use a PNG or JPG under 5MB.")
      return
    }

    setPhotoError(null)
    const objectUrl = URL.createObjectURL(file)
    const simulateFailure = file.name.toLowerCase().includes("fail")
    setCropSource({ src: objectUrl, failed: simulateFailure })
  }

  function onSubmit(values: ProfileValues) {
    if (!avatarUrl) {
      setPhotoError("A profile photo is required.")
      return
    }

    const cleanUsername = values.username.trim().toLowerCase()
    if (isUsernameTaken(cleanUsername)) {
      form.setError("username", {
        message: "This username is already taken.",
      })
      return
    }

    const profile = saveCreatorProfile({
      email: authMethod === "email" ? email : undefined,
      phone: authMethod === "phone" ? phone : undefined,
      firstName: values.firstName.trim(),
      lastName: values.lastName.trim(),
      username: cleanUsername,
      avatarUrl,
    })

    loginUser(profile)
    toast.success("Profile completed!", {
      description: `Welcome to Creators.app, @${profile.username}`,
    })
    closeModal()
    router.push("/onboarding/website")
  }

  if (cropSource) {
    return (
      <CropPhoto
        key={cropSource.src}
        imageSrc={cropSource.src}
        initialFailed={cropSource.failed}
        onCancel={() => setCropSource(null)}
        onRetryFile={() => {
          setCropSource(null)
          openFilePicker()
        }}
        onSave={(croppedDataUrl) => {
          setAvatarUrl(croppedDataUrl)
          setPhotoError(null)
          setCropSource(null)
        }}
      />
    )
  }

  const hasAllFields =
    Boolean(firstName.trim()) &&
    Boolean(lastName.trim()) &&
    Boolean(username.trim())

  const isReadyWithPhoto =
    Boolean(avatarUrl) && hasAllFields && !usernameTaken && form.formState.isValid

  return (
    <div className="p-6 sm:p-10">
      <DialogHeader className="items-center gap-1 text-center sm:text-center">
        <DialogTitle className="text-lg font-semibold text-neutral-900">
          Complete your profile
        </DialogTitle>
        <DialogDescription className="text-sm text-neutral-600">
          This is how fans will see you.
        </DialogDescription>
      </DialogHeader>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/png,image/jpeg,image/jpg,image/webp"
        className="hidden"
        onChange={handleFileChange}
      />

      <div className="mt-6 flex flex-col items-center">
        <button
          type="button"
          onClick={openFilePicker}
          aria-label={avatarUrl ? "Change profile photo" : "Upload profile photo"}
          className={cn(
            "group relative flex size-20 items-center justify-center rounded-full bg-neutral-200 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2",
            photoError && "border-2 border-destructive ring-4 ring-destructive/15"
          )}
        >
          {avatarUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={avatarUrl}
              alt="Profile preview"
              className="size-full rounded-full object-cover"
            />
          ) : (
            <User className="size-9 text-neutral-500" aria-hidden="true" />
          )}

          <span className="absolute bottom-0 right-0 flex size-6 items-center justify-center rounded-full border-2 border-white bg-neutral-900 text-white shadow-sm transition-transform group-hover:scale-105">
            {avatarUrl ? (
              <Camera className="size-3" aria-hidden="true" />
            ) : (
              <Plus className="size-3.5" aria-hidden="true" />
            )}
          </span>
        </button>

        {avatarUrl && !photoError && (
          <button
            type="button"
            onClick={openFilePicker}
            className="mt-2 text-xs font-medium text-neutral-600 underline-offset-2 hover:text-neutral-900 hover:underline"
          >
            Replace Photo
          </button>
        )}

        {photoError && (
          <p className="mt-2.5 flex items-center gap-1.5 text-center text-xs font-medium text-destructive">
            <AlertTriangle className="size-3.5 shrink-0" aria-hidden="true" />
            <span>{photoError}</span>
          </p>
        )}
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="mt-6 space-y-4" noValidate>
          <div className="grid grid-cols-2 items-start gap-3">
            <FormField
              control={form.control}
              name="firstName"
              render={({ field, fieldState }) => (
                <FormItem className="space-y-1.5">
                  <FormLabel className="text-xs font-semibold text-neutral-900">
                    First Name
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="First name"
                      className="h-11 text-sm focus-visible:ring-0 focus-visible:ring-offset-0"
                      aria-invalid={Boolean(fieldState.error)}
                      autoFocus
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="lastName"
              render={({ field, fieldState }) => (
                <FormItem className="space-y-1.5">
                  <FormLabel className="text-xs font-semibold text-neutral-900">
                    Last Name
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Last name"
                      className="h-11 text-sm focus-visible:ring-0 focus-visible:ring-offset-0"
                      aria-invalid={Boolean(fieldState.error)}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="username"
            render={({ field, fieldState }) => {
              const showTaken = usernameTaken
              const hasError = Boolean(fieldState.error) || showTaken
              return (
                <FormItem className="space-y-1.5">
                  <FormLabel className="text-xs font-semibold text-neutral-900">
                    Username
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Choose a username"
                      className="h-11 text-sm focus-visible:ring-0 focus-visible:ring-offset-0"
                      aria-invalid={hasError}
                      {...field}
                      onChange={(e) =>
                        field.onChange(e.target.value.toLowerCase().replace(/\s+/g, ""))
                      }
                    />
                  </FormControl>

                  {showTaken ? (
                    <div className="space-y-2 pt-0.5">
                      <p className="flex items-center gap-1.5 text-xs font-medium text-destructive">
                        <AlertTriangle className="size-3.5 shrink-0" aria-hidden="true" />
                        <span>This username is already taken.</span>
                      </p>
                      {suggestions.length > 0 && (
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="text-xs text-neutral-500">Try:</span>
                          {suggestions.map((suggestion) => (
                            <button
                              key={suggestion}
                              type="button"
                              onClick={() => {
                                form.setValue("username", suggestion, {
                                  shouldValidate: true,
                                  shouldDirty: true,
                                })
                                form.clearErrors("username")
                              }}
                              className="rounded-full border border-neutral-200 bg-neutral-50 px-2.5 py-0.5 text-xs font-medium text-neutral-700 transition-colors hover:border-neutral-300 hover:bg-neutral-100"
                            >
                              {suggestion}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <FormMessage />
                  )}
                </FormItem>
              )
            }}
          />

          <p className="text-center text-xs text-neutral-500">
            creators.app/{username.trim().toLowerCase() || "username"}
          </p>

          <PrimaryButton
            type="submit"
            disabled={!hasAllFields || form.formState.isSubmitting}
            className={cn(
              isReadyWithPhoto && "bg-[#6C5CE7] text-white hover:bg-[#5B4BD5]"
            )}
          >
            Continue
          </PrimaryButton>
        </form>
      </Form>
    </div>
  )
}
