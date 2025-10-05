# Deaf Assist - Video to Text Platform

A platform that helps process videos for accessibility by forwarding video URLs to a Zapier webhook for transcription and processing.

## Terminal Usage

Submit videos directly from your terminal using the command-line script:

### Installation

No installation required! Just ensure you have Node.js 18+ installed.

### Usage

\`\`\`bash
node scripts/submit-video.js <video-url> <gmail-address>
\`\`\`

### Examples

\`\`\`bash
# Submit a YouTube video
node scripts/submit-video.js "https://youtube.com/watch?v=abc123" "user@gmail.com"

# Submit a Vimeo video
node scripts/submit-video.js "https://vimeo.com/123456789" "contact@example.com"

# Submit any video URL
node scripts/submit-video.js "https://example.com/video.mp4" "admin@gmail.com"
\`\`\`

### What It Does

1. **Validates** your video URL and email address
2. **Sends** the data to the Zapier webhook
3. **Confirms** successful submission with detailed feedback
4. **Provides** helpful error messages if something goes wrong

### Output Example

\`\`\`
🎬 Deaf Assist - Video Submission

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📹 Video URL: https://youtube.com/watch?v=abc123
📧 Gmail: user@gmail.com
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

⏳ Sending to Zapier webhook...

✅ Success! Video submission sent to Zapier

📊 Response Details:
   • Status: 200 OK
   • Timestamp: 1/5/2025, 10:30:45 AM

✨ Your video will be processed shortly!
\`\`\`

## Web Interface

The project also includes a web interface at the root URL with a beautiful dark red gradient theme for submitting videos through a browser.

## Technical Details

- **Framework**: Next.js 15 with App Router
- **Styling**: Tailwind CSS v4
- **Webhook**: Zapier integration
- **Node Version**: 18+ (for native fetch support)

## Project Structure

\`\`\`
deaf-assist/
├── app/
│   ├── api/submit/route.ts    # API route for web form
│   ├── page.tsx                # Web interface
│   └── layout.tsx              # Root layout
├── scripts/
│   └── submit-video.js         # Terminal submission script
└── README.md                   # This file
