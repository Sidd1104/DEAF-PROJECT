import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { video_url, email } = body

    // Validate inputs
    if (!video_url || !email) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Forward to Zapier webhook
    const response = await fetch("https://hooks.zapier.com/hooks/catch/24857877/u9k2gte/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        video_url,
        email,
      }),
    })

    if (!response.ok) {
      throw new Error("Zapier webhook failed")
    }

    return NextResponse.json({ success: true }, { status: 200 })
  } catch (error) {
    console.error("[v0] API route error:", error)
    return NextResponse.json({ error: "Failed to process request" }, { status: 500 })
  }
}
