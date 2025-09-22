import { type NextRequest, NextResponse } from "next/server"
import { stripe } from "@/lib/stripe"
import clientPromise from "@/lib/mongodb"
import type { User, CreditTransaction } from "@/lib/types"
import { ObjectId } from "mongodb"

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!

export async function POST(request: NextRequest) {
  try {
    const body = await request.text()
    const signature = request.headers.get("stripe-signature")!

    let event
    try {
      event = stripe.webhooks.constructEvent(body, signature, webhookSecret)
    } catch (err) {
      console.error("Webhook signature verification failed:", err)
      return NextResponse.json({ error: "Invalid signature" }, { status: 400 })
    }

    if (event.type === "checkout.session.completed") {
      const session = event.data.object as any
      const { userId, packageId, credits } = session.metadata

      if (!userId || !credits) {
        console.error("Missing metadata in webhook:", session.metadata)
        return NextResponse.json({ error: "Missing metadata" }, { status: 400 })
      }

      const client = await clientPromise
      const db = client.db("ai-saas")
      const users = db.collection<User>("users")
      const transactions = db.collection<CreditTransaction>("transactions")

      // Get current user
      const user = await users.findOne({ _id: new ObjectId(userId) })
      if (!user) {
        console.error("User not found:", userId)
        return NextResponse.json({ error: "User not found" }, { status: 404 })
      }

      // Add credits to user account
      const creditsToAdd = Number.parseInt(credits)
      const newCredits = user.credits + creditsToAdd

      await users.updateOne(
        { _id: new ObjectId(userId) },
        {
          $set: { credits: newCredits, updatedAt: new Date() },
        },
      )

      // Record credit transaction
      const transaction: Omit<CreditTransaction, "_id"> = {
        userId,
        amount: creditsToAdd,
        type: "purchase",
        description: `Credit purchase: ${packageId} package (${creditsToAdd} credits)`,
        createdAt: new Date(),
      }

      await transactions.insertOne(transaction)

      console.log(`Successfully added ${creditsToAdd} credits to user ${userId}`)
    }

    return NextResponse.json({ received: true })
  } catch (error) {
    console.error("Webhook error:", error)
    return NextResponse.json({ error: "Webhook processing failed" }, { status: 500 })
  }
}
