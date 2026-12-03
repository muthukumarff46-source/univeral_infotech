import { ReactNode } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Code2,
  Database,
  FileHeart,
  Headset,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import type { ServiceDetailData } from "@/lib/servicesData";
import type { ServiceItem } from "@/lib/siteConfig";
import FaqAccordion from "./FaqAccordion";
import CtaBanner from "./CtaBanner";
import Reveal from "./Reveal";

const iconMap: Record<ServiceItem["iconName"], typeof FileHeart> = {
  FileHeart,
  TrendingUp,
  Code2,
  Database,
  Headset,
};

export default function ServicePageTemplate({
  data,
  extraSection,
}: {
  data: ServiceDetailData;
  extraSection?: ReactNode;
}) {
  const Icon = iconMap[data.iconName];

  return (
    <>
      {/* 1. Service Hero Banner */}
      <section className="relative overflow-hidden bg-navy-gradient pt-32 pb-20 text-white lg:pt-36 lg:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-full bg-sky/20 blur-[110px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-royal/25 blur-[110px]"
        />

        <div className="container-page relative z-10">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-2 text-xs font-medium text-white/70"
          >
            <Link href="/" className="transition-colors hover:text-sky-soft">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link
              href="/#services"
              className="transition-colors hover:text-sky-soft"
            >
              Services
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-sky-soft">{data.title}</span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-gradient text-white shadow-glow-sm">
                  <Icon className="h-6 w-6" />
                </span>
                <span className="section-badge-dark">{data.title}</span>
              </div>

              <h1 className="mt-6 font-heading text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
                {data.tagline}
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
                {data.heroDescription}
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link href="/contact" className="btn-primary">
                  <span>Request a Quote</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="#offerings" className="btn-secondary-dark">
                  <span>View Offerings</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="glass-dark p-6">
                <div className="flex items-center gap-2.5 text-sm font-semibold text-sky-soft">
                  <ShieldCheck className="h-5 w-5 text-sky" />
                  <span>Delivery Assurance</span>
                </div>
                <ul className="mt-4 space-y-3 text-sm text-white/85">
                  {data.overviewHighlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Overview */}
      <section className="bg-white py-16 lg:py-20">
        <div className="container-page">
          <Reveal className="grid items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="section-badge-light">Service Overview</span>
              <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-ink">
                {data.overviewTitle}
              </h2>
            </div>
            <div className="space-y-4 text-base leading-relaxed text-muted lg:col-span-7">
              {data.overviewParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. Detailed Offerings List */}
      <section id="offerings" className="bg-tint py-20 lg:py-24">
        <div className="container-page">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="section-badge-light">Detailed Offerings</span>
            <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              {data.offeringsTitle}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              {data.offeringsSubtitle}
            </p>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data.offerings.map((offering, idx) => (
              <Reveal key={offering.title} delay={idx * 0.05}>
                <div className="h-full rounded-2xl border border-royal/10 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-sky/40 hover:shadow-card-hover">
                  <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-tint font-heading text-sm font-bold text-royal">
                    0{idx + 1}
                  </div>
                  <h3 className="mt-4 font-heading text-lg font-bold text-ink">
                    {offering.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {offering.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Optional Interactive Tool (e.g., Revenue Recovery Estimator) */}
      {extraSection}

      {/* 4. Benefits */}
      <section
        className={`${extraSection ? "bg-tint" : "bg-white"} py-16 lg:py-20`}
      >
        <div className="container-page">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="section-badge-light">Key Benefits</span>
            <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Why Teams Choose Our{" "}
              <span className="text-gradient-blue">{data.title}</span> Practice
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {data.benefits.map((benefit, idx) => (
              <Reveal key={benefit.title} delay={idx * 0.05}>
                <div className="h-full rounded-2xl border border-royal/10 bg-white p-6 shadow-card">
                  <CheckCircle2 className="h-6 w-6 text-royal" />
                  <h3 className="mt-4 font-heading text-base font-bold text-ink">
                    {benefit.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {benefit.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Workflow */}
      <section className="bg-navy-gradient py-20 text-white lg:py-24">
        <div className="container-page">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="section-badge-dark">Service Workflow</span>
            <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight sm:text-4xl">
              How Our {data.title} Process Works
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {data.workflow.map((step, idx) => (
              <Reveal key={step.step} delay={idx * 0.07}>
                <div className="glass-dark h-full p-6">
                  <div className="font-heading text-2xl font-extrabold text-sky">
                    {step.step}
                  </div>
                  <h3 className="mt-3 font-heading text-lg font-bold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/75">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Mini FAQ */}
      <FaqAccordion
        items={data.faqs}
        title={`${data.title} — Common Questions`}
        subtitle={`Answers to key questions about our ${data.title.toLowerCase()} workflows and onboarding.`}
        bgClass="bg-white"
      />

      {/* 7. Contact CTA */}
      <CtaBanner
        heading={`Ready to optimize your ${data.title.toLowerCase()}?`}
        description="Speak with a Universal Infotech specialist to discuss scope, timelines, and custom engagement pricing."
        ctaLabel={`Get a ${data.title} Quote`}
        ctaHref="/contact"
      />
    </>
  );
}
