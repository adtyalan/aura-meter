# Project Blueprint: "Roast My Vibe" (The Aura Card) v2.0

## 1. Project Overview
Aura Meter is a high-octane, Gen Z-focused Micro-SaaS that analyzes a user's "vibe" through minimalist inputs and transforms them into a aesthetically stunning, sarcastic "Aura Card". The goal is to create a viral, shareable experience that balances humor with premium design.

*   **Primary Goal**: Viral growth via Instagram/TikTok stories.
*   **Core Aesthetic**: Y2K Retro-Futurism meets Digital Mysticism.
*   **Tone**: Sarcastic, "mean friend" energy, witty, and relatable.

## 2. User Journey (Zero Friction)
1.  **The Hook**: A visually captivating landing page with shifting gradients and a "scanning" motif.
2.  **The Inputs**: 3 high-signal fields:
    *   **🎧 Heavy Rotation**: The song/artist playing on repeat (Spotify/Apple Music link optional).
    *   **⚡ Current Reality**: A 1-phrase description of what they are doing (e.g., "rotting in bed").
    *   **🌑 Core Fear**: Their biggest, most specific insecurity (e.g., "dying with 0 likes").
3.  **The Analysis**: A 3-5 second "Quantum Vibe Check" animation with sarcastic loading text.
4.  **The Reveal**: The Aura Card fades in with smooth Framer Motion transitions.
5.  **The Action**: Single-tap "Download for Story" or "Share to X".

## 3. Product Features & Modules

### A. AI Engine (Gemini 1.5 Flash)
The AI acts as a "Vibe Architect". It doesn't just roast; it categorizes.
*   **Structured Output**: JSON format for consistency.
*   **Aura Archetype**: Assigns a persona (e.g., "The Main Character with No Plot", "Professional Overthinker").
*   **The Roast**: A 3-line critique designed to be screenshotted.
*   **Vibe Stats**: Procedurally generated scores (Aura, Delusion, Main Character Energy).

### B. The Aura Card (Visual Specs)
*   **Dimensions**: 1080x1920 (9:16 aspect ratio).
*   **Style**:
    *   **Background**: Fluid, animated mesh gradients based on AI colors.
    *   **Overlay**: Subtle 5% grain/noise for depth.
    *   **Typography**: `Space Grotesk` (Headings) and `Inter` (Body).
    *   **Glassmorphism**: Text containers with blurred backdrops and white borders at 20% opacity.

### C. Technical Stack
*   **Framework**: Next.js 14 (App Router) for speed and SEO.
*   **Styling**: Tailwind CSS + Framer Motion.
*   **AI**: Google AI SDK (Gemini 1.5 Flash).
*   **Export**: `satori` + `resvg` (Server-side image gen) or `html-to-image` (Client-side).
*   **Infrastructure**: Vercel.

## 4. Design & Branding Guidelines
*   **Micro-interactions**: Every button hover should have a "glow" or "scale" effect.
*   **Transitions**: Use "spring" physics for that snappy, premium feel.
*   **Watermarking**: Discreet "aura-meter.com" branding on every exported image.

## 5. Growth, Virality & Future Roadmap (V2)
To hit viral "hockey stick" growth among Gen Z on TikTok and IG Stories in 2026, the following upgrades are planned for incremental rollout:

*   **🎬 Video & Audio Native Export (The Format Upgrade)**
    *   Move beyond static PNGs. Use tools like `Remotion` to export the animated mesh background as a 5-second looping MP4/WebM video.
    *   **AI Voice Roast (TTS)**: Integrate an AI voice (e.g., ElevenLabs) to narrate the roast in a sarcastic Gen Z tone. The exported video will have audio, making it a ready-to-post, highly engaging TikTok format.
*   **👥 "Vibe Clash" Duo Mode (The Network Effect)**
    *   Users can generate a unique "Challenge Link" to send to their friends or partner.
    *   Once the partner fills out their data, the AI generates a "Toxic Match Card" that roasts the combination of their auras. This creates a natural loop of sharing via DMs.
*   **🎵 Seamless OAuth Integration (Zero Friction)**
    *   Replace the manual input for "Heavy Rotation" with a "Connect Spotify/Apple Music" button.
    *   The AI automatically pulls their *actual* Top Track from the last 7 days. The roast feels much more personal, accurate, and mind-blowing because the user didn't even have to type it.
*   **🎯 Gamifikasi Hinaan (The "Wrapped" Effect)**
    *   Implement an anonymized global database to provide comparative percentiles (e.g., *"You scored higher on delusion than 85% of our users from Jakarta today"*). Users love sharing highly specific, quantifiable roasts about themselves.
*   **📱 Platform Outgrowths & Premium Themes**
    *   **Premium Themes**: Unlock visual skins like "Chromium", "Glitch", or "Old Money".
    *   **AR Filters**: Build an IG/TikTok AR Lens ("What is my Aura?") and use the Web App as a deep-link funnel to the aesthetic camera filter.

## 6. Success Metrics
*   **Share Rate**: Ratio of cards shared/downloaded to cards generated.
*   **Average Session Duration**: Goal < 60 seconds (speed is king).
*   **Virality Coefficient**: New users coming from referral links or watermarks.

---
*Created by Antigravity - Engineered for Virality.*