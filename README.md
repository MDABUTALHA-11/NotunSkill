# NotunSkill (নতুন Skill)

**Learn New Skills. Create New Possibilities.**

NotunSkill is a modern, bilingual (Bangla & English) online learning platform built for Bangladeshi students, beginners, freelancers, and content creators.

## Features

- **Bilingual Toggle (`EN` / `বাংলা`)**: Instant switching between English and Bangla across all sections, including Bangla numerals (`৳৯৯৯`, `৳১,৯৯৯`, `৳২,৯৯৯`).
- **Featured Masterclass & Curriculum**: *AI Content Creator Masterclass* (`YouTube + Instagram + ChatGPT + Claude + Gemini`) with an expandable 4-module syllabus.
- **Pricing Tiers**: *Basic*, *Professional* (Most Popular), and *Mentorship* packages with First Batch pricing.
- **Interactive UI & Animations**: Scroll-reveal fade animations, floating badges, real AI tool logos (ChatGPT, Claude, Gemini) with hover effects, and click-press feedback.
- **Google Sheets Lead Collection**: Contact form and Enrollment modal submit to `/api/submit`, which forwards leads to Google Sheets via `GOOGLE_SHEETS_WEBHOOK_URL` (see [GOOGLE_SHEETS_SETUP.md](./GOOGLE_SHEETS_SETUP.md)).

## Tech Stack

- **Framework**: Next.js 16 (App Router, TypeScript)
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React + custom SVG brand logos
- **Fonts**: Google Sans, Roboto, Inter, Mina, and Hind Siliguri

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure environment variables (optional for local UI testing, required for Google Sheets):
   - Copy `.env.example` to `.env.local` and set `GOOGLE_SHEETS_WEBHOOK_URL`.
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

- `npm run dev` — Start development server
- `npm run build` — Build production bundle
- `npm run lint` — Run ESLint checks
