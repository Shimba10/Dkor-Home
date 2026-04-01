# D'KOR HOME Interiors — Website

Full Next.js website with Resend email. No backend server required.
Deploys 100% free to Vercel in under 5 minutes.

## Stack
- Next.js 14 (App Router, TypeScript, Tailwind CSS)
- Resend for email (free — 3,000/month)
- Vercel for hosting (free)

## Local Development

  cd frontend
  npm install
  cp .env.example .env.local   # fill in your values
  npm run dev

## Deploy to Vercel

1. Push frontend/ to GitHub
2. Import at vercel.com → New Project
3. Add env vars: RESEND_API_KEY and CLIENT_EMAIL
4. Deploy

## Environment Variables

  RESEND_API_KEY=re_xxxx        # from resend.com → API Keys
  CLIENT_EMAIL=info@dkorhome.com

## Update Content

All content (services, projects, team, testimonials) is in:
  src/lib/data.ts
