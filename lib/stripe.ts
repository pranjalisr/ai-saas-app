import Stripe from "stripe"

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error('Invalid/Missing environment variable: "STRIPE_SECRET_KEY"')
}

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2024-12-18.acacia",
})

export const creditPackages = {
  starter: {
    id: "starter",
    name: "Starter Pack",
    credits: 50,
    price: 999, // $9.99 in cents
    priceId: process.env.STRIPE_STARTER_PRICE_ID,
  },
  pro: {
    id: "pro",
    name: "Pro Pack",
    credits: 150,
    price: 2499, // $24.99 in cents
    priceId: process.env.STRIPE_PRO_PRICE_ID,
  },
  enterprise: {
    id: "enterprise",
    name: "Enterprise Pack",
    credits: 500,
    price: 7999, // $79.99 in cents
    priceId: process.env.STRIPE_ENTERPRISE_PRICE_ID,
  },
}
