import Link from "next/link";
import { ArrowRight, CheckCircle2, Globe2, Layers, Shield } from "lucide-react";
import Reveal from "./Reveal";

const highlights = [
  "Dedicated cross-functional pods across IT and BPO workflows",
  "Transparent daily reporting, clear SLAs, and single-point account leads",
  "Strict data confidentiality practices and NDA-protected operations",
  "Flexible engagement models tailored for startups and growing enterprises",
];

export default function AboutPreview() {
  return (
    <section id="about-preview" className="bg-tint py-20 lg:py-24">
      <div className="container-page">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Visual Illustration Card */}
          <Reveal className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border border-royal/15 bg-navy-gradient p-8 text-white shadow-card-hover sm:p-10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-sky/20 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-royal/30 blur-3xl"
              />

              <div className="relative space-y-5">
                <div className="flex items-center justify-between">
                  <span className="section-badge-dark">Global Operations</span>
                  <span className="text-xs font-semibold text-sky-soft">
                    Since 2016
                  </span>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="glass-dark p-4">
                    <Globe2 className="h-6 w-6 text-sky" />
                    <div className="mt-3 font-heading text-lg font-bold">
                      4+ Continents
                    </div>
                    <p className="mt-1 text-xs text-white/75">
                      Serving clients across the US, UK, UAE, and Australia.
                    </p>
                  </div>
                  <div className="glass-dark p-4">
                    <Layers className="h-6 w-6 text-sky" />
                    <div className="mt-3 font-heading text-lg font-bold">
                      IT + BPO Synergy
                    </div>
                    <p className="mt-1 text-xs text-white/75">
                      Engineering and back-office teams working under one roof.
                    </p>
                  </div>
                </div>

                <div className="glass-dark flex items-center gap-4 p-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-gradient text-white">
                    <Shield className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-heading text-sm font-semibold">
                      Confidentiality-First Delivery
                    </div>
                    <p className="mt-0.5 text-xs text-white/75">
                      Role-based access, encrypted transfers, and disciplined
                      quality audits on every deliverable.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Company Story */}
          <Reveal delay={0.1} className="lg:col-span-6">
            <span className="section-badge-light">About Universal Infotech</span>
            <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Technology Precision Meets{" "}
              <span className="text-gradient-blue">
                Dependable Business Operations
              </span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Founded to bridge the gap between high-caliber engineering and
              disciplined business process outsourcing, Universal Infotech acts
              as an extension of your organization. Whether we are accelerating
              medical claim cycles, launching a modern web platform, or running
              multi-channel customer outreach, we focus on clarity, consistency,
              and measurable outcomes.
            </p>

            <ul className="mt-6 space-y-3">
              {highlights.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-ink">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-royal" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <Link href="/about" className="btn-primary">
                <span>Read More About Us</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
