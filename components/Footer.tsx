import Link from "next/link";
import Image from "next/image";
import {
  Mail,
  MapPin,
  Phone,
  Clock,
  ShieldCheck,
  Linkedin,
  Twitter,
  Facebook,
  Instagram,
  ArrowUpRight,
} from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

const socialIcons: Record<string, typeof Linkedin> = {
  LinkedIn: Linkedin,
  "X (Twitter)": Twitter,
  Facebook: Facebook,
  Instagram: Instagram,
};

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-tint text-ink">
      {/* Subtle top glow hairline */}
      <div
        aria-hidden="true"
        className="h-px w-full bg-gradient-to-r from-transparent via-sky/60 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-80 w-80 rounded-full bg-royal/10 blur-3xl"
      />

      <div className="container-page relative py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              aria-label={`${siteConfig.company.name} — Home`}
              className="inline-flex items-center rounded-2xl px-1 py-1 transition-transform duration-300 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky"
            >
              <Image
                src={siteConfig.company.logoPath}
                alt="Universal Infotech Logo"
                width={190}
                height={54}
                className="h-10 w-auto object-contain"
              />
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink/75">
              {siteConfig.company.description}
            </p>

            <div className="mt-5 inline-flex items-start gap-2.5 rounded-xl border border-royal/15 bg-white/70 px-3.5 py-2.5 text-xs text-muted">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-royal" />
              <span>{siteConfig.confidentialityNote}</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-royal">
              Quick Links
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/"
                  className="text-ink/75 transition-colors hover:text-royal"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-ink/75 transition-colors hover:text-royal"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/#why-us"
                  className="text-ink/75 transition-colors hover:text-royal"
                >
                  Why Choose Us
                </Link>
              </li>
              <li>
                <Link
                  href="/#industries"
                  className="text-ink/75 transition-colors hover:text-royal"
                >
                  Industries
                </Link>
              </li>
              <li>
                <Link
                  href="/#process"
                  className="text-ink/75 transition-colors hover:text-royal"
                >
                  Our Process
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-ink/75 transition-colors hover:text-royal"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3">
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-royal">
              Our Services
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {siteConfig.services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={service.href}
                    className="group inline-flex items-center gap-1.5 text-ink/75 transition-colors hover:text-royal"
                  >
                    <span>{service.title}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="lg:col-span-3">
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-royal">
              Get in Touch
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-ink/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-royal" />
                <span>{siteConfig.contact.address.full}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-royal" />
                <a
                  href={siteConfig.contact.phoneHref}
                  className="transition-colors hover:text-royal"
                >
                  {siteConfig.contact.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-royal" />
                <a
                  href={siteConfig.contact.emailHref}
                  className="transition-colors hover:text-royal"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-royal" />
                <span>{siteConfig.contact.businessHours}</span>
              </li>
            </ul>

            <div className="mt-5 flex items-center gap-2.5">
              {siteConfig.socials.map((social) => {
                const Icon = socialIcons[social.name] ?? Linkedin;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${siteConfig.company.name} on ${social.name}`}
                    className="flex h-9 w-9 items-center justify-center rounded-xl border border-royal/20 bg-white/70 text-royal transition-all duration-300 hover:-translate-y-0.5 hover:border-royal hover:bg-royal hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-ink/10 pt-8 text-xs text-muted sm:flex-row">
          <p>
            © {currentYear} {siteConfig.company.name}. All rights reserved.
          </p>
          <p className="text-center sm:text-right">
            Global IT &amp; Business Process Outsourcing Partner • Serving US,
            UK, UAE &amp; Australia
          </p>
        </div>
      </div>
    </footer>
  );
}
