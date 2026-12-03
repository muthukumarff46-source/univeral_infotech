import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  Globe2,
  Lock,
  ShieldCheck,
  Target,
  Users,
} from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";
import StatsStrip from "@/components/StatsStrip";
import CtaBanner from "@/components/CtaBanner";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Universal Infotech—our mission, global IT & BPO delivery model, data confidentiality practices, and commitment to client success.",
  openGraph: {
    title: "About Universal Infotech",
    description:
      "Your trusted global partner for medical billing, digital marketing, web development, data entry, and telecalling.",
  },
};

const values = [
  {
    icon: ShieldCheck,
    title: "Strict Data Confidentiality",
    description:
      "We follow strict data confidentiality practices across every client account, backed by NDAs, role-based access, and secure operational protocols.",
  },
  {
    icon: CheckCircle2,
    title: "Accountability & Precision",
    description:
      "From clean claim scrubbing to production deployments, multi-stage peer reviews keep deliverables consistent and audit-ready.",
  },
  {
    icon: Users,
    title: "People-First Partnership",
    description:
      "We invest in long-term domain training so our teams collaborate seamlessly with your internal staff across time zones.",
  },
  {
    icon: Globe2,
    title: "Global Agility",
    description:
      "Supporting healthcare clinics, e-commerce brands, and growing companies across the US, UK, UAE, Australia, and India.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Dark Navy Hero Banner */}
      <section className="relative overflow-hidden bg-navy-gradient pt-32 pb-20 text-white lg:pt-36 lg:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-12 h-80 w-80 rounded-full bg-sky/20 blur-[110px]"
        />
        <div className="container-page relative z-10">
          <div className="max-w-3xl">
            <span className="section-badge-dark">About Universal Infotech</span>
            <h1 className="mt-5 font-heading text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              Connecting Global Businesses With{" "}
              <span className="text-gradient-sky">
                Dependable IT &amp; BPO Talent
              </span>
            </h1>
            <p className="mt-5 text-base leading-relaxed text-white/80 sm:text-lg">
              Since {siteConfig.company.foundedYear}, Universal Infotech has
              helped clinics, startups, and established enterprises streamline
              back-office operations, accelerate revenue cycles, and launch
              modern digital experiences.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/contact" className="btn-primary">
                <span>Partner With Us</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/#services" className="btn-secondary-dark">
                <span>Explore Services</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <StatsStrip />

      {/* Our Story, Mission & Vision */}
      <section className="bg-white py-20 lg:py-24">
        <div className="container-page">
          <div className="grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <span className="section-badge-light">Our Story</span>
              <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                One Unified Partner for Technology &amp; Operations
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted">
                Many organizations struggle with fragmented vendors—one agency
                for web development, another for digital marketing, and separate
                contractors for billing, data cleaning, or customer calling.
              </p>
              <p className="mt-4 text-base leading-relaxed text-muted">
                Universal Infotech brings these complementary capabilities
                together under disciplined project leadership. Our teams work as
                an integrated extension of yours, delivering transparent daily
                visibility, dependable turnaround times, and practical cost
                efficiency.
              </p>
            </Reveal>

            <div className="grid gap-6 sm:grid-cols-2 lg:col-span-6">
              <Reveal delay={0.08}>
                <div className="h-full rounded-2xl border border-royal/10 bg-tint-soft p-6 shadow-card">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-gradient text-white">
                    <Target className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-heading text-xl font-bold text-ink">
                    Our Mission
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    To empower businesses worldwide with accurate, secure, and
                    scalable IT and outsourcing solutions that free leadership to
                    focus on strategic growth.
                  </p>
                </div>
              </Reveal>

              <Reveal delay={0.14}>
                <div className="h-full rounded-2xl border border-royal/10 bg-tint-soft p-6 shadow-card">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-gradient text-white">
                    <Eye className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-heading text-xl font-bold text-ink">
                    Our Vision
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    To be the most trusted long-term operational and digital
                    delivery partner for growth-oriented healthcare and
                    commercial organizations globally.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-tint py-20 lg:py-24">
        <div className="container-page">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="section-badge-light">Our Core Values</span>
            <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Principles That Guide{" "}
              <span className="text-gradient-blue">Every Engagement</span>
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((val, idx) => {
              const Icon = val.icon;
              return (
                <Reveal key={val.title} delay={idx * 0.06}>
                  <div className="h-full rounded-2xl border border-royal/10 bg-white p-6 shadow-card">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-tint text-royal">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 font-heading text-lg font-bold text-ink">
                      {val.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {val.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Confidentiality & Governance Band */}
      <section className="bg-white py-16 lg:py-20">
        <div className="container-page">
          <Reveal>
            <div className="rounded-2xl border border-royal/15 bg-navy-gradient p-8 text-white shadow-card-hover sm:p-10">
              <div className="grid items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-8">
                  <div className="inline-flex items-center gap-2 text-sm font-semibold text-sky-soft">
                    <Lock className="h-4 w-4 text-sky" />
                    <span>Confidentiality &amp; Operational Governance</span>
                  </div>
                  <h2 className="mt-3 font-heading text-2xl font-bold sm:text-3xl">
                    Built Around Client Trust &amp; Discretion
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-base">
                    {siteConfig.confidentialityNote} Every team member signs
                    binding confidentiality agreements, operates within scoped
                    permissions, and follows documented escalation protocols.
                  </p>
                </div>
                <div className="lg:col-span-4 lg:text-right">
                  <Link href="/contact" className="btn-primary">
                    <span>Schedule a Consultation</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
