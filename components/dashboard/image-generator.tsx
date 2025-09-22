"use client"

import { useState } from "react"
import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Loader2, Wand2, Download, RefreshCw } from "lucide-react"

export function ImageGenerator() {
  const [prompt, setPrompt] = useState("")
  const [generatedImage, setGeneratedImage] = useState<string | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const [error, setError] = useState("")
  const { user, updateCredits } = useAuth()

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      setError("Please enter a prompt")
      return
    }

    if (!user || user.credits < 1) {
      setError("Insufficient credits. Please purchase more credits to continue.")
      return
    }

    setIsGenerating(true)
    setError("")

    try {
      const response = await fetch("/api/generate-image", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({ prompt }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "Failed to generate image")
      }

      setGeneratedImage(data.imageUrl)
      updateCredits(data.remainingCredits)
    } catch (error: any) {
      setError(error.message)
    } finally {
      setIsGenerating(false)
    }
  }

  const handleDownload = () => {
    if (generatedImage) {
      const link = document.createElement("a")
      link.href = generatedImage
      link.download = `ai-generated-${Date.now()}.png`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    }
  }

  const handleNewGeneration = () => {
    setGeneratedImage(null)
    setError("")
  }

  const promptSuggestions = [
    "A majestic dragon flying over a medieval castle at sunset",
    "A futuristic city with flying cars and neon lights",
    "A peaceful forest with a crystal clear lake and mountains",
    "A steampunk robot in a Victorian-era workshop",
    "An astronaut exploring an alien planet with purple skies",
  ]

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-balance">Generate AI Images</h2>
        <p className="text-muted-foreground mt-2">Transform your ideas into stunning visuals with AI</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Wand2 className="h-5 w-5" />
              Image Prompt
            </CardTitle>
            <CardDescription>Describe the image you want to generate in detail</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {error && (
              <Alert variant="destructive">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <Textarea
              placeholder="A beautiful sunset over mountains with a lake in the foreground..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              rows={4}
              className="resize-none"
            />

            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Try these suggestions:</p>
              <div className="flex flex-wrap gap-2">
                {promptSuggestions.map((suggestion, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    size="sm"
                    onClick={() => setPrompt(suggestion)}
                    className="text-xs"
                  >
                    {suggestion.substring(0, 30)}...
                  </Button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between">
              <Badge variant="outline">Cost: 1 Credit</Badge>
              <div className="flex gap-2">
                {generatedImage && (
                  <Button onClick={handleNewGeneration} variant="outline" size="sm">
                    <RefreshCw className="h-4 w-4 mr-2" />
                    New
                  </Button>
                )}
                <Button
                  onClick={handleGenerate}
                  disabled={isGenerating || !user || user.credits < 1}
                  className="flex items-center gap-2"
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Wand2 className="h-4 w-4" />
                      Generate Image
                    </>
                  )}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Generated Image</CardTitle>
            <CardDescription>Your AI-generated image will appear here</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="aspect-square bg-muted rounded-lg flex items-center justify-center relative overflow-hidden">
              {isGenerating ? (
                <div className="text-center">
                  <Loader2 className="h-12 w-12 mx-auto mb-4 animate-spin text-primary" />
                  <p className="text-muted-foreground">Generating your image...</p>
                  <p className="text-sm text-muted-foreground mt-1">This may take a few moments</p>
                </div>
              ) : generatedImage ? (
                <div className="relative w-full h-full">
                  <img
                    src={generatedImage || "/placeholder.svg"}
                    alt="Generated AI image"
                    className="w-full h-full object-cover rounded-lg"
                  />
                  <Button onClick={handleDownload} className="absolute top-2 right-2" size="sm">
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              ) : (
                <div className="text-center text-muted-foreground">
                  <Wand2 className="h-12 w-12 mx-auto mb-2 opacity-50" />
                  <p>Generated image will appear here</p>
                  <p className="text-sm mt-1">Enter a prompt and click generate</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
