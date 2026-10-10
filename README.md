# anuda.uk

Portfolio and lead-capture site for Anuda Pasandul, IT project manager and web developer.

**Stack:** Next.js 16, React 19, Tailwind CSS 4.

## Run locally

```bash
npm install
cp .env.example .env.local   # set NEXT_PUBLIC_SITE_URL
npm run dev                  # http://localhost:3000
```

Other scripts: `npm run build`, `npm run start`, `npm run lint`.

A production build fails on purpose when `NEXT_PUBLIC_SITE_URL` is missing, so canonical URLs never point at localhost.
