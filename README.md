# Prem Kumar — Interactive Neomorphic Portfolio

Personal engineering portfolio built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS v4**, **shadcn/ui (Base UI)**, and **Framer Motion**.

🔗 **Live Site:** https://premk-portfolio.vercel.app/

## Architectural Highlights

- **Accessible Hybrid Neomorphism (Soft UI):** Monochromatic `#e6ebf1` surface system using dual directional shadows paired with high-contrast slate typography (WCAG AAA), explicit keyboard focus rings, and a skip-to-content landmark.
- **WAI-ARIA Interactive Patterns:** Full keyboard navigation (`ArrowLeft`/`ArrowRight`, `Home`/`End`) on the filterable skills tablist, `aria-expanded` accordion regions for enterprise experience, and `prefers-reduced-motion` compliance across all Framer Motion animations.
- **Server-Side Contact Pipeline:** Next.js App Router API route (`/api/contact`) validated end-to-end with **Zod** + **React Hook Form**, protected by a hidden CSS honeypot field, and wired to **Gmail SMTP (Nodemailer)** with HTML sanitization.
- **Responsive Mobile-First Layout:** Fluid typography, adaptive navigation drawer, and responsive image sizing via `next/image`.

## Tech Stack

- **Framework:** Next.js 16, React 19, TypeScript
- **Styling & UI:** Tailwind CSS v4, shadcn/ui, Lucide Icons
- **Motion & Forms:** Framer Motion, React Hook Form, Zod, Sonner
- **Email Delivery:** Nodemailer (Gmail SMTP)

## Local Setup

1. Clone the repository and install dependencies:
   ```bash
   npm install
