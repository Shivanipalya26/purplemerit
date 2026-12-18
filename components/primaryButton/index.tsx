import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function PrimaryButton({
  className,
  ...props
}: React.ComponentProps<typeof Button>) {
  return (
    <Button
      className={cn(
        "h-11 w-full bg-neutral-900 text-sm font-medium text-white hover:bg-neutral-800 disabled:bg-neutral-200 disabled:text-neutral-400 disabled:opacity-100",
        className
      )}
      {...props}
    />
  )
}