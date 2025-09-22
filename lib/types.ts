export interface User {
  _id?: string
  email: string
  password: string
  credits: number
  createdAt: Date
  updatedAt: Date
}

export interface GeneratedImage {
  _id?: string
  userId: string
  prompt: string
  imageUrl: string
  creditsUsed: number
  createdAt: Date
}

export interface CreditTransaction {
  _id?: string
  userId: string
  amount: number
  type: "purchase" | "usage"
  description: string
  createdAt: Date
}
