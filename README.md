# AttendEase — Smart Student Attendance Tracker

A responsive React + Vite attendance manager backed by Supabase. It includes email authentication, private per-user records, subject management, attendance sessions, calendar, reports/CSV export, prediction tools, and preferences.

## Requirements
- Node.js 18.18+ (or a current LTS release) and npm
- A Supabase account/project

## Run locally
```bash
npm install
cp .env.example .env
# Fill VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env
npm run dev
```
Open the local URL printed by Vite (usually http://localhost:5173).

## Supabase setup
1. Create a project at https://supabase.com/dashboard.
2. In **Project Settings → API**, copy the Project URL and anon/public key into `.env`.
3. Open **SQL Editor**, paste and run `supabase/schema.sql`.
4. In **Authentication → URL Configuration**, add your local URL and your deployed URL to the allowed redirect URLs.
5. Email confirmation may be enabled in Supabase Auth. If enabled, users must confirm their email before signing in.

## Build and deploy
```bash
npm run build
npm run preview
```
Deploy the generated `dist/` directory to Vercel, Netlify, Cloudflare Pages, or any static host. Configure the same two `VITE_` environment variables in the hosting dashboard. Set the SPA fallback/rewrite to `/index.html` so React Router routes work on refresh.

## Data model and security
`profiles`, `subjects`, and `attendance` are protected by Row Level Security. The authenticated user can only access rows whose `user_id` (or profile `id`) matches `auth.uid()`. The attendance unique key is `(subject_id, attendance_date, session_number)`. Cancelled sessions are stored for history but excluded from conducted-class totals.

## Notes
- Attendance percentage is attended / conducted × 100; cancelled sessions are excluded.
- “Classes to attend” is the minimum number of consecutive present sessions needed to meet the subject requirement.
- “Classes safe to miss” assumes all future sessions are missed and reports the maximum integer that preserves the threshold.
- This app does not create sample subjects or attendance records. Start by adding your own subjects.
