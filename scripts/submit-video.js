#!/usr/bin/env node

/**
 * Deaf Assist - Video Submission Script
 *
 * Usage:
 *   node scripts/submit-video.js "<video-url>" "<gmail-address>"
 *
 * Example:
 *   node scripts/submit-video.js "https://youtube.com/watch?v=abc123" "user@gmail.com"
 */

import fetch from "node-fetch" // Required for Node.js < v18

const ZAPIER_WEBHOOK_URL = "https://hooks.zapier.com/hooks/catch/24843528/u9a9jdp/"

// Get command line arguments
const args = process.argv.slice(2)

if (args.length !== 2) {
  console.error("\n❌ Error: Invalid number of arguments\n")
  console.log("Usage: node scripts/submit-video.js <video-url> <gmail-address>\n")
  console.log("Example:")
  console.log('  node scripts/submit-video.js "https://youtube.com/watch?v=abc123" "user@gmail.com"\n')
  process.exit(1)
}

const [video_url, email] = args

// Validate inputs
function validateInputs(url, email) {
  const errors = []
  try {
    new URL(url)
  } catch {
    errors.push("Invalid video URL format")
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) errors.push("Invalid email format")

  return errors
}

// Main function
async function submitToZapier() {
  console.log("\n🎬 Deaf Assist - Video Submission\n")
  console.log("━".repeat(50))
  console.log(`📹 Video URL: ${video_url}`)
  console.log(`📧 Gmail: ${email}`)
  console.log("━".repeat(50))

  const validationErrors = validateInputs(video_url, email)
  if (validationErrors.length > 0) {
    console.error("\n❌ Validation Errors:")
    validationErrors.forEach((error) => console.error(`   • ${error}`))
    console.log("")
    process.exit(1)
  }

  console.log("\n⏳ Sending to Zapier webhook...\n")

  try {
    const response = await fetch(ZAPIER_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        video_url,
        email,
        timestamp: new Date().toISOString(),
      }),
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    console.log("✅ Success! Video submission sent to Zapier\n")
    console.log("📊 Response Details:")
    console.log(`   • Status: ${response.status} ${response.statusText}`)
    console.log(`   • Timestamp: ${new Date().toLocaleString()}`)
    console.log("\n✨ Your video will be processed shortly!\n")

    process.exit(0)
  } catch (error) {
    console.error("\n❌ Error sending to Zapier:")
    console.error(`   ${error.message}\n`)
    console.error("💡 Troubleshooting:")
    console.error("   • Check your internet connection")
    console.error("   • Verify the Zapier webhook URL is correct")
    console.error("   • Ensure the webhook is active in Zapier\n")
    process.exit(1)
  }
}

submitToZapier()
