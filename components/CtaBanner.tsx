import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import Reveal from "./Reveal";

export default function CtaBanner({
  heading = "Ready to grow your business?",
  description = "Partner with Universal Infotech for reliable IT engineering, accurate medical billing, high-impact digital marketing, and dedicated BPO teams.",
  ctaLabel = "Contact Our Team",
  ctaHref = "/contact",
}: {
  heading?: string;
  description?: string;
  ctaLabel?: string;
  ctaHref?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-navy-gradient py-16 text-white lg:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-royal/30 via-sky/15 to-royal/30"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-sky/20 blur-3xl"
      />

      <div className="container-page relative z-10">
        <Reveal>
          <div className="glass-dark flex flex-col items-start justify-between gap-8 p-8 sm:p-10 lg:flex-row lg:items-center lg:p-12">
            <div className="max-w-2xl">
              <span className="section-badge-dark">
                <Sparkles className="h-3.5 w-3.5 text-sky" />
                Let&apos;s Build Together
              </span>
              <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight sm:text-4xl">
                {heading}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-white/80">
                {description}
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap gap-3">
              <Link href={ctaHref} className="btn-primary px-7 py-4 text-base">
                <span>{ctaLabel}</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
