import { type NextRequest, NextResponse } from "next/server"
import clientPromise from "@/lib/mongodb"
import { verifyToken } from "@/lib/auth"
import type { GeneratedImage } from "@/lib/types"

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
    const images = db.collection<GeneratedImage>("images")

    // Get user's generated images, sorted by creation date (newest first)
    const userImages = await images
      .find({ userId: decoded.userId })
      .sort({ createdAt: -1 })
      .limit(50) // Limit to last 50 images
      .toArray()

    return NextResponse.json({
      images: userImages,
    })
  } catch (error) {
    console.error("History fetch error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
