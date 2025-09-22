"use client"

import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { XCircle } from "lucide-react"

export default function PaymentCancel() {
  const router = useRouter()

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4">
            <XCircle className="h-16 w-16 text-orange-500" />
          </div>
          <CardTitle className="text-2xl text-orange-600">Payment Cancelled</CardTitle>
          <CardDescription>Your payment was cancelled. No charges were made.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-center text-muted-foreground">
            You can try again anytime to purchase credits and continue generating amazing AI images.
          </p>

          <div className="flex gap-2">
            <Button onClick={() => router.push("/")} className="flex-1">
              Return to Dashboard
            </Button>
            <Button onClick={() => router.push("/?tab=credits")} variant="outline" className="flex-1">
              Try Again
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
