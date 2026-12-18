"use client"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

interface ConfirmDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  description: string
  discardLabel: string
  confirmLabel: string
  stayLabel: string
  onDiscard: () => void
  onConfirm: () => void
  onStay: () => void
}

export function ConfirmDialog({
  open,
  onOpenChange,
  title,
  description,
  discardLabel,
  confirmLabel,
  stayLabel,
  onDiscard,
  onConfirm,
  onStay,
}: ConfirmDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="max-w-[380px] rounded-2xl border-neutral-200 bg-white p-6 text-center shadow-xl"
      >
        <DialogHeader className="items-center gap-1.5 text-center sm:text-center">
          <DialogTitle className="text-base font-semibold text-neutral-900">
            {title}
          </DialogTitle>
          <DialogDescription className="text-xs leading-relaxed text-neutral-500">
            {description}
          </DialogDescription>
        </DialogHeader>

        <div className="mt-4 grid grid-cols-2 gap-2.5">
          <Button
            type="button"
            variant="outline"
            onClick={onDiscard}
            className="h-9 text-xs font-medium"
          >
            {discardLabel}
          </Button>
          <Button
            type="button"
            onClick={onConfirm}
            className="h-9 bg-neutral-900 text-xs font-medium text-white hover:bg-neutral-800"
          >
            {confirmLabel}
          </Button>
        </div>

        <button
          type="button"
          onClick={onStay}
          className="mt-2 text-xs font-medium text-neutral-500 hover:text-neutral-900"
        >
          {stayLabel}
        </button>
      </DialogContent>
    </Dialog>
  )
}
