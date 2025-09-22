"use client"

import { CreditStats } from "./credit-stats"
import { CreditTransactions } from "./credit-transactions"

export function CreditManagement() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-balance">Credit Management</h2>
        <p className="text-muted-foreground mt-2">Track your credit usage and purchase history</p>
      </div>

      <CreditStats />
      <CreditTransactions />
    </div>
  )
}
