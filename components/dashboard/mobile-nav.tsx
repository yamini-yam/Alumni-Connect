"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Menu } from "lucide-react"
import { LayoutDashboard, User, MessageSquare, Users, Calendar, Users2, Settings, LogOut } from "lucide-react"
import { logoutUser } from "@/app/actions/auth"

interface MobileNavProps {
  navItems: {
    title: string
    href: string
    icon: string
  }[]
}

export function MobileNav({ navItems }: MobileNavProps) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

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
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden">
          <Menu />
          <span className="sr-only">Toggle menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="pr-0">
        <div className="px-2 py-6 flex flex-col h-full">
          <div className="text-xl font-bold mb-6">Alumni Connect</div>
          <div className="grid gap-2 flex-1">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>
                <Button variant="ghost" className={cn("w-full justify-start", pathname === item.href && "bg-muted")}>
                  {getIcon(item.icon)}
                  {item.title}
                </Button>
              </Link>
            ))}
          </div>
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
        </div>
      </SheetContent>
    </Sheet>
  )
}
