# BrightSmile Dental Care

A premium multi-page dental clinic website built with **Next.js 15 App Router**, **React 19**, **Tailwind CSS v4**, and **Framer Motion**.

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home — hero, why choose us, services preview, testimonials |
| `/about` | About the clinic |
| `/services` | Full services grid |
| `/dentists` | Team profiles |
| `/gallery` | Before/after & clinic photos |
| `/contact` | Map, hours, contact info |
| `/book-appointment` | Appointment booking form |

## Getting Started

```bash
npm install
cp .env.example .env.local   # then fill in MongoDB, email, Twilio
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Dev server stability (Windows / OneDrive)

If `localhost:3000` stops responding after a few minutes, the project folder is likely
synced by **OneDrive** (this repo path includes `OneDrive`). Sync triggers endless
file-watcher events and can exhaust Node memory until the dev process exits.

**Recommended fixes:**

1. Move the project outside OneDrive (e.g. `C:\dev\brightsmile-dental`), or pause sync for this folder.
2. Copy `.env.example` to `.env.local` and set `MONGODB_URI` so the API does not fail on every booking attempt.
3. The dev webpack config uses **polling** and ignores `.next` / `node_modules` to reduce watcher load.

## Project Structure

```
app/
  layout.tsx              # Root layout (fonts, theme)
  (site)/
    layout.tsx            # Shared navbar, footer, page transitions
    page.tsx              # Home
    about/page.tsx
    services/page.tsx
    dentists/page.tsx
    gallery/page.tsx
    contact/page.tsx
    book-appointment/page.tsx
components/
  layout/                 # Navbar, Footer, PageBanner, SiteLayout
  sections/               # Page content blocks
  ui/                     # ButtonLink, AnimateIn, RenderIcon
  icons/                  # Social SVG icons (Lucide v1 has no brands)
lib/
  data.ts                 # Content
  routes.ts               # Route constants & active link helper
  icons.ts                # Centralized Lucide icons
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run start` | Start production server |
