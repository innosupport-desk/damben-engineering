# Damben Nig. Limited — Corporate Website

Premium, responsive corporate website built with **Next.js 15 (App Router) + TypeScript + Tailwind CSS + Framer Motion + Lucide Icons + React Hook Form**.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Production

```bash
npm run build
npm start
```

Deploys out of the box on Vercel, Netlify, or any Node host.

## Pages

- `/` Home (hero, about, services, why us, process, projects, testimonials, CTA, contact)
- `/about` · `/services` · `/projects` · `/gallery` · `/contact`
- `/quote` — quote request form (React Hook Form) that hands off to Email or WhatsApp with the request pre-filled

## Where to edit content

- `lib/data.ts` — services, process stages, projects, testimonials, stats, phone numbers, email, WhatsApp link
- `tailwind.config.ts` — brand colors (navy `#0B1F35`, gold `#C79A3B`)
- `components/` — all sections

## Adding real content later

- **Photos**: replace the SVG project art in `components/Projects.tsx` with `next/image` photos when site photography is available.
- **Google Map**: in `components/ContactBlocks.tsx`, swap the map placeholder for an `<iframe>` embed of your office address.
- **Quote form backend**: the form currently opens Email/WhatsApp pre-filled (no server needed). To store submissions, point `onSubmit` at an API route or a service like Formspree/Resend.

## Notes

- Fully responsive (mobile-first) with a slide-in mobile menu.
- Respects `prefers-reduced-motion`.
- SEO metadata, Open Graph and Schema.org LocalBusiness structured data included in `app/layout.tsx`.
# damben-engineering
