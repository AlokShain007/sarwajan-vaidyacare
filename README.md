# Sarwajan VaidyaCare Health Private Limited

Independent healthcare platform for **SARWAJAN VAIDYACARE HEALTH PRIVATE LIMITED** (`CIN: U86900BR2026PTC089367`), incorporating the **वैद्य 24** identity for 24×7 Emergency Coordination & Elderly Care in Patna, Bihar.

## Technology Stack (Free-Tier Ready)
- **Framework:** Next.js 15 (App Router), React 19, TypeScript
- **Styling:** Tailwind CSS (Healthcare Green `#0F6B4E`, White `#FFFFFF`, Teal `#0D9488`, Soft Neutral `#F7FAF9`)
- **Database & ORM:** Prisma ORM + PostgreSQL (Neon or Supabase free tier)
- **Local Dev Fallback:** Automatically stores data in `data/local-dev-db.json` when `DATABASE_URL` is not configured
- **Payments:** Razorpay-ready adapter (`src/lib/razorpay.ts`), disabled until merchant KYC & API keys are set

## Local Setup

```bash
npm install
cp .env.example .env.local
npm run db:generate
npm run dev
```

Open `http://localhost:3000`.

## Free-Tier Production Deployment (GitHub + Neon/Supabase + Vercel)

1. **PostgreSQL (Free Tier):** Create a free database on [Neon](https://neon.tech) or [Supabase](https://supabase.com) and copy the connection string.
2. **Push Code to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial Sarwajan VaidyaCare platform"
   git push -u origin main
   ```
3. **Configure Vercel:** Import the GitHub repository in Vercel (Hobby free tier) and set environment variables from `.env.example`:
   - `DATABASE_URL`
   - `AUTH_SECRET` (generate with `openssl rand -hex 32`)
   - `ADMIN_EMAIL` and `ADMIN_PASSWORD`
   - `NEXT_PUBLIC_SITE_URL`
   - Keep `NEXT_PUBLIC_RAZORPAY_ENABLED="false"` until merchant KYC completes.
4. **Push Schema & Seed Database:**
   ```bash
   npx prisma db push
   npm run db:seed
   ```

## Documentation
- [Phase 2: Service Catalogue & Pricing](docs/PHASE_2_SERVICE_CATALOGUE_AND_PRICING.md)
- [Phase 3: IP & Legal Compliance Review](docs/PHASE_3_IP_AND_COMPLIANCE_REVIEW.md)

