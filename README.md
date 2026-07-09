# Poornachandra Kashi — Portfolio

Personal portfolio website for Poornachandra Kashi, Backend Engineer specializing in distributed systems and data infrastructure.

## Tech Stack

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion** (scroll animations)
- **Lucide React** (icons)

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Editing Content

All portfolio content lives in a single data file:

```
src/data/portfolio.ts
```

Update text, links, experience, projects, and skills there — no component changes needed.

### Placeholders to fill in

- `profile.resumeUrl` — link to your resume PDF
- `contactLinks` — verify LinkedIn and GitHub URLs
- `projects` — add details/links for ProdLens and Wandr when ready

## Deploy to Vercel

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) and sign in with GitHub
3. Click **Import Project** and select this repository
4. Vercel auto-detects Next.js — click **Deploy**
5. Optional: add a custom domain in Project Settings → Domains

## Project Structure

```
src/
├── app/
│   ├── globals.css      # Dark theme tokens
│   ├── layout.tsx       # Fonts, metadata
│   └── page.tsx         # Main page composition
├── components/
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── Highlights.tsx   # ClickHouse + Voice AI featured cards
│   ├── About.tsx
│   ├── Skills.tsx
│   ├── Experience.tsx
│   ├── Projects.tsx
│   ├── Education.tsx
│   ├── Footer.tsx
│   └── SectionHeading.tsx
└── data/
    └── portfolio.ts     # All content (single source of truth)
```

## License

Private — all rights reserved.
