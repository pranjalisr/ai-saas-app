"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { ImageIcon, History, CreditCard, Settings, ChevronLeft, ChevronRight, BarChart3 } from "lucide-react"

interface SidebarProps {
  activeTab: string
  onTabChange: (tab: string) => void
}

export function Sidebar({ activeTab, onTabChange }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false)

  const menuItems = [
    { id: "generate", label: "Generate Images", icon: ImageIcon },
    { id: "history", label: "History", icon: History },
    { id: "credits", label: "Buy Credits", icon: CreditCard },
    { id: "management", label: "Credit Stats", icon: BarChart3 },
    { id: "settings", label: "Settings", icon: Settings },
  ]

  return (
    <div className={cn("bg-card border-r transition-all duration-300 flex flex-col", collapsed ? "w-16" : "w-64")}>
      <div className="p-4 border-b">
        <Button variant="ghost" size="sm" onClick={() => setCollapsed(!collapsed)} className="ml-auto flex">
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </Button>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon
          return (
            <Button
              key={item.id}
              variant={activeTab === item.id ? "default" : "ghost"}
              className={cn("w-full justify-start", collapsed && "px-2")}
              onClick={() => onTabChange(item.id)}
            >
              <Icon className="h-4 w-4" />
              {!collapsed && <span className="ml-2">{item.label}</span>}
            </Button>
          )
        })}
      </nav>
    </div>
  )
}
