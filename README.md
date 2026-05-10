# Maxillian Labs — Website

Precision-crafted web design agency site. Next.js 14, Tailwind CSS, GSAP.

## Quick Start

```bash
npm install
npm run dev
# → http://localhost:3000
```

## Stack
- **Next.js 14** (App Router)
- **Tailwind CSS** — Obsidian `#0a0a0a` · Ivory `#f0f0f0` · Gold `#c9a227`
- **GSAP + ScrollTrigger** — all animations
- **Instrument Serif + DM Sans** — Google Fonts
- **TypeScript**

## Folder Structure
```
app/
├── layout.tsx                   ← SEO metadata, fonts, JSON-LD schema
├── page.tsx                     ← Home page, assembles sections
├── globals.css                  ← Cursor, marquee, shimmer, scrollbar
├── sitemap.ts                   ← /sitemap.xml
├── robots.ts                    ← /robots.txt
└── components/
    ├── layout/
    │   ├── Navbar.tsx           ← Fixed nav + mobile hamburger
    │   └── Footer.tsx
    ├── sections/
    │   ├── Hero.tsx             ← Full-screen hero, GSAP entrance, marquee
    │   ├── Services.tsx         ← 6-service grid, scroll reveal
    │   ├── Studio.tsx           ← About, mission/vision, pillars, stats
    │   ├── Process.tsx          ← 5-step process
    │   └── Contact.tsx          ← Form with project type selector
    └── ui/
        ├── Preloader.tsx        ← Logo preloader, slide-out exit
        └── Cursor.tsx           ← Custom gold cursor + lagging ring
```

## Pre-Launch Checklist
- [ ] Replace `hello@maxillianlabs.com` with real email
- [ ] Add real social links in Contact.tsx and Footer.tsx
- [ ] Add `/public/og-image.jpg` (1200×630px)
- [ ] Add `/public/favicon.ico`
- [ ] Update domain in `layout.tsx` metadataBase, `sitemap.ts`, `robots.ts`
- [ ] Connect form to email service (Resend, Formspree, etc.)

## Deploy to Vercel
```bash
npx vercel
```
