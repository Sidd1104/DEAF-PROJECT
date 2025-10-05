# 🧏‍♂️ Deaf Assistance – Video to Text Converter

## 🎯 Overview
**Deaf Assistance** is an AI-powered web application that helps deaf and hard-of-hearing individuals by converting video or audio files into readable **text format** automatically.  
The system uses **AssemblyAI** for transcription and **Zapier automation** to send results back to the user via email.

---

## ⚙️ Features
- 🎥 Upload or paste any **YouTube video link**
- 📧 Automatically sends the transcription result to the provided **email**
- ⚡ Integrated with **Zapier Webhooks** for seamless automation
- 🧩 Uses **AssemblyAI API** for transcription
- 🌍 Fully built with **Next.js 15**, **TypeScript**, and **React**
- ☁️ Easily deployable on **Vercel**

---

## 🧱 Tech Stack
| Technology | Purpose |
|-------------|----------|
| **Next.js 15** | Frontend framework |
| **TypeScript** | Type safety |
| **Zapier Webhook** | Automation & email delivery |
| **AssemblyAI API** | Audio/Video transcription |
| **Vercel** | Deployment platform |

---

## 🪄 How It Works
1. User enters:
   - 🎥 A video or audio URL
   - 📧 Their email address
2. The backend sends this data to **Zapier Webhook**.
3. Zapier triggers **AssemblyAI API** to transcribe the media.
4. Once transcription is complete, Zapier automatically **emails the text** back to the user.

---

## 🧰 Setup Instructions

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/Sidd1104/DEAF-PROJECT/edit/main/README.md
cd deaf-assistance
