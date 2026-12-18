import { useAuthModal } from "@/store/auth"
import { Button } from "../ui/button"
import { ArrowLeft } from "lucide-react"
import { DialogDescription, DialogHeader, DialogTitle } from "../ui/dialog"

export function StepCard({
  onBack,
  email,
  title,
  description,
  children,
}: {
  onBack: () => void
  email?: string
  title: string
  description: React.ReactNode
  children: React.ReactNode
}) {
  const goTo = useAuthModal((s) => s.goTo)

  return (
    <div className="p-6 sm:p-12">
      <Button
        type="button"
        variant="ghost"
        size="icon"
        onClick={onBack}
        aria-label="Back"
        className="-ml-2 size-8 text-neutral-700 hover:bg-neutral-100"
      >
        <ArrowLeft className="size-4" />
      </Button>

      {email && (
        <div className="mt-4 flex h-10 items-center justify-between rounded-md bg-neutral-100 px-3">
          <span className="truncate text-sm text-neutral-800">{email}</span>
          <button
            type="button"
            onClick={() => goTo("email")}
            className="ml-3 shrink-0 rounded-sm text-sm font-semibold text-neutral-900 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
          >
            Edit
          </button>
        </div>
      )}

      <DialogHeader className="mt-6 gap-1 text-left sm:text-left">
        <DialogTitle className="text-base font-semibold text-neutral-900">
          {title}
        </DialogTitle>
        <DialogDescription className="text-sm text-neutral-600">
          {description}
        </DialogDescription>
      </DialogHeader>

      <div className="mt-5">{children}</div>
    </div>
  )
}