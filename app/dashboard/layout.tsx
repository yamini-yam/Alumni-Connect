import type React from "react"
import type { Metadata } from "next"
import { DashboardNav } from "@/components/dashboard/nav"
import { UserNav } from "@/components/dashboard/user-nav"
import { MobileNav } from "@/components/dashboard/mobile-nav"

export const metadata: Metadata = {
  title: "Dashboard | Alumni Connect",
  description: "Alumni Connect Dashboard",
}

const navItems = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: "layout-dashboard",
  },
  {
    title: "Profile",
    href: "/dashboard/profile",
    icon: "user",
  },
  {
    title: "Messages",
    href: "/dashboard/messages",
    icon: "message-square",
  },
  {
    title: "Alumni Directory",
    href: "/dashboard/directory",
    icon: "users",
  },
  {
    title: "Events",
    href: "/dashboard/events",
    icon: "calendar",
  },
  {
    title: "Groups",
    href: "/dashboard/groups",
    icon: "users-2",
  },
  {
    title: "Settings",
    href: "/dashboard/settings",
    icon: "settings",
  },
]

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <div className="border-b">
        <div className="flex h-16 items-center px-4">
          <div className="md:hidden">
            <MobileNav navItems={navItems} />
          </div>
          <div className="mx-6 md:flex text-xl font-bold hidden">Alumni Connect</div>
          <div className="ml-auto flex items-center space-x-4">
            <UserNav />
          </div>
        </div>
      </div>
      <div className="flex-1 flex flex-col md:grid md:grid-cols-[220px_1fr]">
        <aside className="hidden md:flex flex-col border-r">
          <DashboardNav items={navItems} />
        </aside>
        <main className="flex flex-col flex-1">{children}</main>
      </div>
    </div>
  )
}
