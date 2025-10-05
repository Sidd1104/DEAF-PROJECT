import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { video_url, email } = body;

    console.log("📩 Received data:", { video_url, email });

    if (!video_url || !email) {
      console.log("❌ Missing fields");
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const zapierUrl = "https://hooks.zapier.com/hooks/catch/24843528/u9amgai/";

    const response = await fetch(zapierUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ video_url, email }),
    });

    console.log("📤 Forwarded to Zapier:", response.status);

    if (!response.ok) {
      const text = await response.text();
      console.error("Zapier Error:", text);
      throw new Error("Zapier webhook failed");
    }

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error("[API Error]:", error);
    return NextResponse.json({ error: "Failed to process request" }, { status: 500 });
  }
}
