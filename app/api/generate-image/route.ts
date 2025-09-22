import { type NextRequest, NextResponse } from "next/server"
import clientPromise from "@/lib/mongodb"
import { verifyToken } from "@/lib/auth"
import type { User, GeneratedImage, CreditTransaction } from "@/lib/types"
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

    const { prompt } = await request.json()
    if (!prompt || prompt.trim().length === 0) {
      return NextResponse.json({ error: "Prompt is required" }, { status: 400 })
    }

    const client = await clientPromise
    const db = client.db("ai-saas")
    const users = db.collection<User>("users")
    const images = db.collection<GeneratedImage>("images")
    const transactions = db.collection<CreditTransaction>("transactions")

    // Get user and check credits
    const user = await users.findOne({ _id: new ObjectId(decoded.userId) })
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    if (user.credits < 1) {
      return NextResponse.json({ error: "Insufficient credits" }, { status: 400 })
    }

    // Generate image using ClipDrop API
    const clipdropResponse = await fetch("https://clipdrop-api.co/text-to-image/v1", {
      method: "POST",
      headers: {
        "x-api-key": process.env.CLIPDROP_API_KEY!,
      },
      body: new URLSearchParams({
        prompt: prompt,
      }),
    })

    if (!clipdropResponse.ok) {
      const errorText = await clipdropResponse.text()
      console.error("ClipDrop API error:", errorText)
      return NextResponse.json({ error: "Failed to generate image" }, { status: 500 })
    }

    // Get the image as a buffer
    const imageBuffer = await clipdropResponse.arrayBuffer()
    const imageBase64 = Buffer.from(imageBuffer).toString("base64")
    const imageUrl = `data:image/png;base64,${imageBase64}`

    // Deduct credit from user
    const newCredits = user.credits - 1
    await users.updateOne(
      { _id: new ObjectId(decoded.userId) },
      {
        $set: { credits: newCredits, updatedAt: new Date() },
      },
    )

    // Save generated image to database
    const generatedImage: Omit<GeneratedImage, "_id"> = {
      userId: decoded.userId,
      prompt,
      imageUrl,
      creditsUsed: 1,
      createdAt: new Date(),
    }
    await images.insertOne(generatedImage)

    // Record credit transaction
    const transaction: Omit<CreditTransaction, "_id"> = {
      userId: decoded.userId,
      amount: -1,
      type: "usage",
      description: `Image generation: ${prompt.substring(0, 50)}...`,
      createdAt: new Date(),
    }
    await transactions.insertOne(transaction)

    return NextResponse.json({
      imageUrl,
      remainingCredits: newCredits,
      message: "Image generated successfully",
    })
  } catch (error) {
    console.error("Image generation error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
