"use client"

import { useState } from "react"
import { Header } from "@/components/layout/header"
import { Sidebar } from "@/components/layout/sidebar"
import { ImageGenerator } from "./image-generator"
import { ImageHistory } from "./image-history"
import { CreditPurchase } from "./credit-purchase"
import { CreditManagement } from "./credit-management"

export function Dashboard() {
  const [activeTab, setActiveTab] = useState("generate")

  const renderContent = () => {
    switch (activeTab) {
      case "generate":
        return <ImageGenerator />
      case "history":
        return <ImageHistory />
      case "credits":
        return <CreditPurchase />
      case "management":
        return <CreditManagement />
      case "settings":
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold">Settings</h2>
            <p className="text-muted-foreground">Settings panel coming soon...</p>
          </div>
        )
      default:
        return <ImageGenerator />
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="flex">
        <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
        <main className="flex-1 p-6">{renderContent()}</main>
      </div>
    </div>
  )
}
