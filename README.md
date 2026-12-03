# Universal Infotech — Corporate IT & BPO Website

A multi-page corporate website for **Universal Infotech** built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **Lucide Icons**, and an interactive 3D WebGL globe powered by **cobe**.

## Pages Included
- `/` — Full-viewport 3D globe hero, stats count-up strip, interactive service cards with themed micro-animations, about preview, why choose us, 4-step process, industries, testimonials carousel, FAQ accordion, CTA banner, and contact form.
- `/about` — Company story, mission & vision, core values, and data confidentiality governance.
- `/contact` — Dedicated inquiry page with validation, office details, and location map card.
- `/services/medical-billing` — Claims submission, denial management, AR follow-up, payment posting, coding support, and an interactive **Revenue Recovery Estimator** (estimate only).
- `/services/digital-marketing` — SEO, social media, Google & Meta ads, content, and branding.
- `/services/web-development` — Business websites, e-commerce, web apps, and ongoing maintenance.
- `/services/data-entry` — Online/offline entry, data cleaning, document processing, and back-office support.
- `/services/telecalling` — Outbound/inbound calling, lead generation, customer support, and appointment setting.

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Open [http://localhost:3000](http://localhost:3000) in your browser.
4. Build for production:
   ```bash
   npm run build
   npm run start
   ```

## How to Edit Content

- **Company Details, Phone, Email, Address, Social Links, Stats & Nav**:
  Edit `lib/siteConfig.ts`.
- **Service Page Copy, Offerings, Benefits, Workflow & FAQs**:
  Edit `lib/servicesData.ts`.
- **Logo**:
  Replace `public/logo.png`.
- **Contact Form Email Delivery**:
  `app/api/contact/route.ts` validates incoming submissions and logs them as a placeholder. Connect your preferred email provider (such as Resend, SendGrid, or Nodemailer) inside the `POST` handler in `app/api/contact/route.ts`.
- **SEO Domain**:
  Update `metadataBase` in `app/layout.tsx` and `BASE_URL` in `app/sitemap.ts` / `app/robots.ts` to match your live domain.
