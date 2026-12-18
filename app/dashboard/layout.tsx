import { CallNotification } from "@/components/callNotification"
import { DashboardSidebar } from "@/components/dashboardSidebar"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen w-full overflow-x-clip bg-[#FAFAFA]">
      <DashboardSidebar />
      <main className="min-w-0 flex-1 overflow-x-hidden px-10 pt-10 pb-12 bg-white">
        {children}
      </main>
      <CallNotification />
    </div>
  )
}
