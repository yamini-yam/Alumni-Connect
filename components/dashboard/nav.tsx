"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { LayoutDashboard, User, MessageSquare, Users, Calendar, Users2, Settings, LogOut } from "lucide-react"
import { logoutUser } from "@/app/actions/auth"

interface NavProps {
  items: {
    title: string
    href: string
    icon: string
  }[]
}

export function DashboardNav({ items }: NavProps) {
  const pathname = usePathname()

  const getIcon = (icon: string) => {
    switch (icon) {
      case "layout-dashboard":
        return <LayoutDashboard className="mr-2 h-4 w-4" />
      case "user":
        return <User className="mr-2 h-4 w-4" />
      case "message-square":
        return <MessageSquare className="mr-2 h-4 w-4" />
      case "users":
        return <Users className="mr-2 h-4 w-4" />
      case "calendar":
        return <Calendar className="mr-2 h-4 w-4" />
      case "users-2":
        return <Users2 className="mr-2 h-4 w-4" />
      case "settings":
        return <Settings className="mr-2 h-4 w-4" />
      default:
        return null
    }
  }

  return (
    <nav className="grid items-start gap-2 p-4">
      {items.map((item) => (
        <Link key={item.href} href={item.href}>
          <Button variant="ghost" className={cn("w-full justify-start", pathname === item.href && "bg-muted")}>
            {getIcon(item.icon)}
            {item.title}
          </Button>
        </Link>
      ))}
      <form action={logoutUser}>
        <Button
          type="submit"
          variant="ghost"
          className="w-full justify-start text-red-500 hover:text-red-600 hover:bg-red-50 mt-4"
        >
          <LogOut className="mr-2 h-4 w-4" />
          Logout
        </Button>
      </form>
    </nav>
  )
}
