# EduNova AI

A dark, responsive AI learning assistant built with Next.js, Supabase Auth/Postgres, Gemini, and OpenAI.

## 1. Requirements
- Node.js 20.9 or newer
- A Supabase project
- At least one model API key (Gemini or OpenAI)

## 2. Install
Open a terminal in this folder and run:

```bash
npm install
```

## 3. Configure Supabase
1. In Supabase, open SQL Editor -> New query.
2. Copy all of `supabase/schema.sql` into the editor and click Run.
3. In Project Settings -> API, copy the Project URL and the Publishable key.
4. Copy `.env.example` to a new file named `.env.local` and fill in the Supabase values.

## 4. Configure AI
Add one or both provider keys to `.env.local`:
- `GEMINI_API_KEY` from Google AI Studio
- `OPENAI_API_KEY` from the OpenAI developer platform

Keep AI keys server-side. Never prefix them with `NEXT_PUBLIC_`, commit `.env.local`, or share secret keys in chat. API providers may require billing and impose rate limits. A free website does not mean unlimited AI usage.

## 5. Run locally
```bash
npm run dev
```
Open http://localhost:3000.

## 6. Deploy
Push the project to a private GitHub repository and import it into Vercel. Add the same environment variables in Vercel -> Project -> Settings -> Environment Variables, then redeploy. Use the free `*.vercel.app` address initially.

## Included
- Email/password signup and login through Supabase Auth
- Per-user conversation and message storage with Row Level Security
- Server-side Gemini and OpenAI routes
- Responsive dark chat UI and study prompt starters

## Notes
This is a deployable starter application, not a claim that external accounts or API billing are already configured. Add keys, run the SQL, and test before inviting users. For a public launch, add email verification, abuse/rate limiting, privacy/terms pages, monitoring, and age-appropriate moderation.
