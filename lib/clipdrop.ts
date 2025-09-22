export interface ClipDropConfig {
  apiKey: string
  baseUrl: string
}

export class ClipDropAPI {
  private config: ClipDropConfig

  constructor(apiKey: string) {
    this.config = {
      apiKey,
      baseUrl: "https://clipdrop-api.co",
    }
  }

  async generateImage(prompt: string): Promise<ArrayBuffer> {
    const response = await fetch(`${this.config.baseUrl}/text-to-image/v1`, {
      method: "POST",
      headers: {
        "x-api-key": this.config.apiKey,
      },
      body: new URLSearchParams({
        prompt: prompt,
      }),
    })

    if (!response.ok) {
      const errorText = await response.text()
      throw new Error(`ClipDrop API error: ${response.status} - ${errorText}`)
    }

    return await response.arrayBuffer()
  }

  async upscaleImage(imageFile: File): Promise<ArrayBuffer> {
    const formData = new FormData()
    formData.append("image_file", imageFile)

    const response = await fetch(`${this.config.baseUrl}/image-upscaling/v1/upscale`, {
      method: "POST",
      headers: {
        "x-api-key": this.config.apiKey,
      },
      body: formData,
    })

    if (!response.ok) {
      const errorText = await response.text()
      throw new Error(`ClipDrop API error: ${response.status} - ${errorText}`)
    }

    return await response.arrayBuffer()
  }

  async removeBackground(imageFile: File): Promise<ArrayBuffer> {
    const formData = new FormData()
    formData.append("image_file", imageFile)

    const response = await fetch(`${this.config.baseUrl}/remove-background/v1`, {
      method: "POST",
      headers: {
        "x-api-key": this.config.apiKey,
      },
      body: formData,
    })

    if (!response.ok) {
      const errorText = await response.text()
      throw new Error(`ClipDrop API error: ${response.status} - ${errorText}`)
    }

    return await response.arrayBuffer()
  }
}

// Export a singleton instance
export const clipdrop = new ClipDropAPI(process.env.CLIPDROP_API_KEY!)
