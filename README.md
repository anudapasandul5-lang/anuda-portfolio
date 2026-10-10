# anuda.uk

Portfolio and lead-capture site for Anuda Pasandul, IT project manager and web developer.

**Stack:** Next.js 16, React 19, Tailwind CSS 4.

## Run locally

```bash
npm install
cp .env.example .env.local   # set NEXT_PUBLIC_SITE_URL and the Resend keys
npm run dev                  # http://localhost:3000
```

Other scripts: `npm run build`, `npm run start`, `npm run lint`.
Set `NEXT_PUBLIC_SITE_URL` before a production build. Without it, canonical URLs fall back to `http://localhost:3000`.
