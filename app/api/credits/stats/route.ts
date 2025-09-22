import { type NextRequest, NextResponse } from "next/server"
import clientPromise from "@/lib/mongodb"
import { verifyToken } from "@/lib/auth"
import type { CreditTransaction, GeneratedImage } from "@/lib/types"

export async function GET(request: NextRequest) {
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

    const client = await clientPromise
    const db = client.db("ai-saas")
    const transactions = db.collection<CreditTransaction>("transactions")
    const images = db.collection<GeneratedImage>("images")

    // Get credit statistics
    const [totalPurchased, totalUsed, imagesGenerated, recentActivity] = await Promise.all([
      // Total credits purchased
      transactions
        .aggregate([
          { $match: { userId: decoded.userId, type: "purchase" } },
          { $group: { _id: null, total: { $sum: "$amount" } } },
        ])
        .toArray(),

      // Total credits used
      transactions
        .aggregate([
          { $match: { userId: decoded.userId, type: "usage" } },
          { $group: { _id: null, total: { $sum: { $abs: "$amount" } } } },
        ])
        .toArray(),

      // Total images generated
      images.countDocuments({ userId: decoded.userId }),

      // Recent activity (last 30 days)
      transactions
        .aggregate([
          {
            $match: {
              userId: decoded.userId,
              createdAt: { $gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) },
            },
          },
          {
            $group: {
              _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
              purchased: {
                $sum: { $cond: [{ $eq: ["$type", "purchase"] }, "$amount", 0] },
              },
              used: {
                $sum: { $cond: [{ $eq: ["$type", "usage"] }, { $abs: "$amount" }, 0] },
              },
            },
          },
          { $sort: { _id: 1 } },
        ])
        .toArray(),
    ])

    return NextResponse.json({
      totalPurchased: totalPurchased[0]?.total || 0,
      totalUsed: totalUsed[0]?.total || 0,
      imagesGenerated,
      recentActivity,
    })
  } catch (error) {
    console.error("Credit stats error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
