import { type NextRequest, NextResponse } from "next/server"
import clientPromise from "@/lib/mongodb"
import { verifyToken } from "@/lib/auth"
import type { User, CreditTransaction } from "@/lib/types"
import { ObjectId } from "mongodb"

export async function POST(request: NextRequest) {
  try {
    const authHeader = request.headers.get("authorization")
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json({ error: "Authorization token required" }, { status: 401 })
    }

    const token = authHeader.substring(7)
    const decoded = verifyToken(token)
    if (!decoded) {
      return NextResponse.json({ error: "Invalid token" }, { status: 401 })
    }

    const { credits, description, paymentId } = await request.json()

    if (!credits || credits <= 0) {
      return NextResponse.json({ error: "Invalid credit amount" }, { status: 400 })
    }

    const client = await clientPromise
    const db = client.db("ai-saas")
    const users = db.collection<User>("users")
    const transactions = db.collection<CreditTransaction>("transactions")

    // Get current user
    const user = await users.findOne({ _id: new ObjectId(decoded.userId) })
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    // Add credits to user account
    const newCredits = user.credits + credits
    await users.updateOne(
      { _id: new ObjectId(decoded.userId) },
      {
        $set: { credits: newCredits, updatedAt: new Date() },
      },
    )

    // Record credit transaction
    const transaction: Omit<CreditTransaction, "_id"> = {
      userId: decoded.userId,
      amount: credits,
      type: "purchase",
      description: description || `Credit purchase: ${credits} credits`,
      createdAt: new Date(),
    }

    if (paymentId) {
      ;(transaction as any).paymentId = paymentId
    }

    await transactions.insertOne(transaction)

    return NextResponse.json({
      message: "Credits added successfully",
      newBalance: newCredits,
      creditsAdded: credits,
    })
  } catch (error) {
    console.error("Add credits error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
