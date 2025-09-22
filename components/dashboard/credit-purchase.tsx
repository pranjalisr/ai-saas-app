"use client"

import { useState } from "react"
import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Check, CreditCard, Zap } from "lucide-react"

const creditPackages = [
  {
    id: "starter",
    name: "Starter Pack",
    credits: 50,
    price: 9.99,
    popular: false,
    features: ["50 AI Image Generations", "High Quality Images", "Commercial Use"],
  },
  {
    id: "pro",
    name: "Pro Pack",
    credits: 150,
    price: 24.99,
    popular: true,
    features: ["150 AI Image Generations", "High Quality Images", "Commercial Use", "Priority Support"],
  },
  {
    id: "enterprise",
    name: "Enterprise Pack",
    credits: 500,
    price: 79.99,
    popular: false,
    features: ["500 AI Image Generations", "High Quality Images", "Commercial Use", "Priority Support", "API Access"],
  },
]

export function CreditPurchase() {
  const [loading, setLoading] = useState<string | null>(null)
  const { user, updateCredits } = useAuth()

  const handlePurchase = async (packageId: string) => {
    setLoading(packageId)

    try {
      const response = await fetch("/api/payments/create-checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({ packageId }),
      })

      const data = await response.json()

      if (data.checkoutUrl) {
        window.location.href = data.checkoutUrl
      }
    } catch (error) {
      console.error("Purchase failed:", error)
    } finally {
      setLoading(null)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-balance">Buy Credits</h2>
        <p className="text-muted-foreground mt-2">Purchase credits to generate more AI images</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {creditPackages.map((pkg) => (
          <Card key={pkg.id} className={`relative ${pkg.popular ? "border-primary shadow-lg" : ""}`}>
            {pkg.popular && <Badge className="absolute -top-2 left-1/2 transform -translate-x-1/2">Most Popular</Badge>}

            <CardHeader className="text-center">
              <CardTitle className="flex items-center justify-center gap-2">
                <Zap className="h-5 w-5" />
                {pkg.name}
              </CardTitle>
              <CardDescription>
                <span className="text-3xl font-bold text-foreground">${pkg.price}</span>
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="text-center">
                <Badge variant="secondary" className="text-lg px-3 py-1">
                  {pkg.credits} Credits
                </Badge>
              </div>

              <ul className="space-y-2">
                {pkg.features.map((feature, index) => (
                  <li key={index} className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-primary" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                onClick={() => handlePurchase(pkg.id)}
                disabled={loading === pkg.id}
                className="w-full"
                variant={pkg.popular ? "default" : "outline"}
              >
                {loading === pkg.id ? (
                  "Processing..."
                ) : (
                  <>
                    <CreditCard className="h-4 w-4 mr-2" />
                    Purchase Credits
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
