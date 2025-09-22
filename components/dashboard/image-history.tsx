"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Download, Calendar } from "lucide-react"

interface GeneratedImage {
  _id: string
  prompt: string
  imageUrl: string
  creditsUsed: number
  createdAt: string
}

export function ImageHistory() {
  const [images, setImages] = useState<GeneratedImage[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchHistory()
  }, [])

  const fetchHistory = async () => {
    try {
      const response = await fetch("/api/images/history", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      })
      const data = await response.json()
      setImages(data.images || [])
    } catch (error) {
      console.error("Failed to fetch history:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleDownload = (imageUrl: string, prompt: string) => {
    const link = document.createElement("a")
    link.href = imageUrl
    link.download = `${prompt.slice(0, 30)}-${Date.now()}.png`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-balance">Image History</h2>
        <p className="text-muted-foreground mt-2">View and download your previously generated images</p>
      </div>

      {images.length === 0 ? (
        <Card>
          <CardContent className="flex items-center justify-center h-64">
            <div className="text-center text-muted-foreground">
              <Calendar className="h-12 w-12 mx-auto mb-2 opacity-50" />
              <p>No images generated yet</p>
              <p className="text-sm">Start creating to see your history here</p>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((image) => (
            <Card key={image._id} className="overflow-hidden">
              <div className="aspect-square relative">
                <img
                  src={image.imageUrl || "/placeholder.svg"}
                  alt={image.prompt}
                  className="w-full h-full object-cover"
                />
                <Button
                  onClick={() => handleDownload(image.imageUrl, image.prompt)}
                  className="absolute top-2 right-2"
                  size="sm"
                >
                  <Download className="h-4 w-4" />
                </Button>
              </div>
              <CardContent className="p-4">
                <p className="text-sm text-muted-foreground mb-2 line-clamp-2">{image.prompt}</p>
                <div className="flex items-center justify-between">
                  <Badge variant="outline">
                    {image.creditsUsed} Credit{image.creditsUsed !== 1 ? "s" : ""}
                  </Badge>
                  <span className="text-xs text-muted-foreground">
                    {new Date(image.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
