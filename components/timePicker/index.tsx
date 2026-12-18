"use client"

import { useState } from "react"
import { Check, ChevronsUpDown } from "lucide-react"
import { cn } from "@/lib/utils"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandList,
} from "@/components/ui/command"

interface TimePickerProps {
  value: string
  options: string[]
  disabledOptions?: Set<string>
  onChange: (value: string) => void
  label: string
}

export function TimePicker({
  value,
  options,
  disabledOptions = new Set(),
  onChange,
  label,
}: TimePickerProps) {
  const [open, setOpen] = useState(false)

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          aria-label={label}
          className="inline-flex h-8 w-[112px] items-center justify-between rounded-md border border-neutral-200 bg-white px-2.5 text-[11px] font-medium text-neutral-900 hover:bg-neutral-50"
        >
          <span>{value}</span>
          <ChevronsUpDown className="size-3 text-neutral-500" aria-hidden="true" />
        </button>
      </PopoverTrigger>

      <PopoverContent align="start" className="w-[176px] p-1">
        <Command>
          <CommandList className="max-h-48">
            <CommandEmpty>No time found.</CommandEmpty>
            <CommandGroup>
              {options.map((time) => {
                const disabled = disabledOptions.has(time)

                return (
                  <CommandItem
                    key={time}
                    value={time}
                    disabled={disabled}
                    onSelect={() => {
                      if (disabled) return
                      onChange(time)
                      setOpen(false)
                    }}
                    className={cn(
                      "text-[11px]",
                      disabled && "text-neutral-300"
                    )}
                  >
                    <span>{time}</span>
                    {disabled ? (
                      <span className="ml-auto text-[10px]">In use</span>
                    ) : (
                      <Check
                        className={cn(
                          "ml-auto size-3",
                          value === time ? "opacity-100" : "opacity-0"
                        )}
                      />
                    )}
                  </CommandItem>
                )
              })}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}
