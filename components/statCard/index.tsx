import { Calendar, Mic, Radio, TrendingUp, Video } from "lucide-react"
import type { BookingStat } from "@/data/bookings"

const ICONS = {
  stream: Radio,
  video: Video,
  audio: Mic,
  calendar: Calendar,
}

export function StatCard({ stat }: { stat: BookingStat }) {
  const Icon = ICONS[stat.icon]

return (
  <div className="rounded-lg border border-[#E2E0E6] bg-white p-2.5 shadow-2xs">
    <div className="flex h-16 flex-col gap-[5px] rounded-[4px] bg-[#F5F5F5] p-1.5">
      <div className="flex items-center gap-1.5 text-sm text-neutral-500">
        <Icon
          className="size-4 text-violet-500"
          aria-hidden="true"
        />
        <span>{stat.label}</span>
      </div>

      <p className="text-xl font-semibold leading-none text-neutral-900">
        {stat.value}
      </p>
    </div>

    <div className="mt-4 flex items-center gap-1.5 px-1">
      <TrendingUp className="size-4 text-[#339933]" />
      <p className="text-sm font-medium text-[#339933]">
        {stat.delta}
      </p>
    </div>
  </div>
)}