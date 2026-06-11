# KIPTECH Website

Premium marketing website for KIPTECH — a software product studio building mobile apps, web platforms, AI-powered solutions, and custom business software.

## Tech Stack

- **Next.js 15** — React framework with App Router
- **TypeScript** — Type-safe development
- **Tailwind CSS** — Utility-first styling
- **Framer Motion** — Smooth animations and micro-interactions
- **Lucide React** — Modern icon set

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/              # Next.js App Router pages & layout
├── components/
│   ├── sections/     # Page sections (Hero, Services, etc.)
│   └── ui/           # Reusable UI components
└── lib/
    └── constants.ts  # Site content & configuration
```

## Customization

Edit `src/lib/constants.ts` to update:
- Contact information (email, phone, social links)
- Product portfolio
- Services list
- FAQ content
- Testimonials

Brand colors are defined in `tailwind.config.ts`.
