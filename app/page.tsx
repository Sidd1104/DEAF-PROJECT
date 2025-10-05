"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Loader2 } from "lucide-react"

export default function DeafAssistPage() {
  const [videoUrl, setVideoUrl] = useState("")
  const [email, setEmail] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")
    setIsSuccess(false)

    try {
      const response = await fetch("/api/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          video_url: videoUrl,
          email: email,
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to send request")
      }

      setIsSuccess(true)
      setVideoUrl("")
      setEmail("")
    } catch (err) {
      setError("Failed to process your request. Please try again.")
      console.error("[v0] Webhook error:", err)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-[#1a0000] to-[#8B0000] -z-10" />

      {/* Animated glow effect */}
      <div className="absolute inset-0 -z-10 opacity-30">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-600 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-red-800 rounded-full blur-[120px] animate-pulse delay-1000" />
      </div>

      <div className="w-full max-w-2xl space-y-8 animate-fade-in">
        {/* Header */}
        <header className="text-center space-y-3">
          <h1 className="text-5xl md:text-6xl font-bold text-white tracking-tight text-balance">🎧 Deaf Assist</h1>
          <p className="text-xl md:text-2xl text-red-400 font-medium">Turning Sound into Text</p>
          <p className="text-gray-300 text-sm md:text-base">A bridge between video and accessibility.</p>
        </header>

        {/* Main Card */}
        <Card className="bg-black/40 backdrop-blur-xl border-red-900/50 shadow-2xl shadow-red-900/20 p-8 md:p-10 rounded-3xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Video URL Input */}
            <div className="space-y-2">
              <label htmlFor="video-url" className="text-white font-medium text-sm">
                Enter Video URL
              </label>
              <Input
                id="video-url"
                type="url"
                placeholder="https://example.com/video"
                value={videoUrl}
                onChange={(e) => setVideoUrl(e.target.value)}
                required
                className="bg-black/50 border-red-800/50 text-white placeholder:text-gray-500 focus:border-red-500 focus:ring-red-500/50 h-12 rounded-xl"
              />
            </div>

            {/* Email Input */}
            <div className="space-y-2">
              <label htmlFor="email" className="text-white font-medium text-sm">
                Enter Your Gmail Address
              </label>
              <Input
                id="email"
                type="email"
                placeholder="user@gmail.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="bg-black/50 border-red-800/50 text-white placeholder:text-gray-500 focus:border-red-500 focus:ring-red-500/50 h-12 rounded-xl"
              />
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              disabled={isLoading}
              className="w-full h-14 text-lg font-semibold bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white rounded-xl shadow-lg shadow-red-900/50 hover:shadow-xl hover:shadow-red-800/60 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
              style={{
                boxShadow: "0 8px 20px rgba(220, 38, 38, 0.4), inset 0 -2px 8px rgba(0, 0, 0, 0.3)",
              }}
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Processing...
                </>
              ) : (
                "Convert Audio to Text"
              )}
            </Button>

            {/* Success Message */}
            {isSuccess && (
              <div className="bg-green-900/30 border border-green-700/50 rounded-xl p-4 animate-fade-in">
                <p className="text-green-300 text-center font-medium">
                  ✅ Your video has been sent for processing. You'll receive the transcribed text in your Gmail inbox
                  shortly.
                </p>
              </div>
            )}

            {/* Error Message */}
            {error && (
              <div className="bg-red-900/30 border border-red-700/50 rounded-xl p-4 animate-fade-in">
                <p className="text-red-300 text-center font-medium">{error}</p>
              </div>
            )}
          </form>
        </Card>

        {/* Footer */}
        <footer className="text-center text-gray-400 text-sm">Powered by Zapier & Deaf Assist © 2025</footer>
      </div>
    </div>
  )
}
