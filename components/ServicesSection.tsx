"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  Database,
  FileHeart,
  Headset,
  TrendingUp,
} from "lucide-react";
import { siteConfig, type ServiceItem } from "@/lib/siteConfig";
import Reveal from "./Reveal";

const iconsMap: Record<ServiceItem["iconName"], typeof FileHeart> = {
  FileHeart,
  TrendingUp,
  Code2,
  Database,
  Headset,
};

function MedicalBillingPreview({ reduced }: { reduced: boolean }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const id = setInterval(() => setStep((s) => (s + 1) % 3), 1800);
    return () => clearInterval(id);
  }, [reduced]);

  return (
    <div
      aria-hidden="true"
      className="mt-5 rounded-xl border border-royal/15 bg-tint-soft p-3"
    >
      <div className="flex items-center justify-between text-[11px] font-semibold text-muted">
        <span>Claim #UI-4821</span>
        <span className="text-royal">99.2% Clean Rate</span>
      </div>
      <div className="mt-2.5 flex items-center gap-2 text-xs font-semibold">
        <span
          className={`rounded-lg px-2.5 py-1 transition-all duration-300 ${
            step === 0
              ? "bg-royal text-white shadow-sm"
              : "bg-white text-ink/70"
          }`}
        >
          Submitted
        </span>
        <ArrowRight className="h-3.5 w-3.5 text-sky" />
        <span
          className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 transition-all duration-300 ${
            step >= 1
              ? "bg-blue-gradient text-white shadow-sm"
              : "bg-white text-ink/70"
          }`}
        >
          <span>Approved</span>
          <CheckCircle2 className="h-3.5 w-3.5" />
        </span>
      </div>
    </div>
  );
}

function TelecallingPreview({ reduced }: { reduced: boolean }) {
  const heights = [42, 85, 58, 95, 64, 88, 48, 76, 52];
  return (
    <div
      aria-hidden="true"
      className="mt-5 rounded-xl border border-royal/15 bg-tint-soft p-3"
    >
      <div className="flex items-center justify-between text-[11px] font-semibold text-muted">
        <span>Live Call Quality</span>
        <span className="text-royal">24/7 Desk</span>
      </div>
      <div className="mt-2.5 flex h-9 items-end justify-between gap-1.5 px-1">
        {heights.map((h, i) => (
          <motion.span
            key={i}
            className="w-full rounded-full bg-gradient-to-t from-royal to-sky"
            initial={{ height: `${h * 0.6}%` }}
            animate={
              reduced
                ? { height: `${h * 0.75}%` }
                : {
                    height: [`${Math.max(25, h * 0.45)}%`, `${h}%`, `${Math.max(25, h * 0.5)}%`],
                  }
            }
            transition={{
              duration: 1.1 + (i % 3) * 0.25,
              repeat: Infinity,
              delay: i * 0.08,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>
    </div>
  );
}

function DigitalMarketingPreview({ reduced }: { reduced: boolean }) {
  const bars = [32, 46, 55, 70, 82, 96];
  return (
    <div
      aria-hidden="true"
      className="mt-5 rounded-xl border border-royal/15 bg-tint-soft p-3"
    >
      <div className="flex items-center justify-between text-[11px] font-semibold text-muted">
        <span>Organic &amp; Paid Reach</span>
        <span className="text-royal">+148% Growth</span>
      </div>
      <div className="mt-2.5 flex h-9 items-end gap-2">
        {bars.map((val, i) => (
          <motion.div
            key={i}
            className="flex-1 rounded-t-md bg-gradient-to-t from-royal to-sky"
            initial={{ height: `${val * 0.55}%` }}
            animate={
              reduced
                ? { height: `${val}%` }
                : { height: [`${val * 0.55}%`, `${val}%`, `${val * 0.88}%`] }
            }
            transition={{
              duration: 2.2,
              repeat: Infinity,
              delay: i * 0.14,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>
    </div>
  );
}

function WebDevPreview({ reduced }: { reduced: boolean }) {
  const fullCode = `<Site status="live" speed={99} />`;
  const [len, setLen] = useState(fullCode.length);

  useEffect(() => {
    if (reduced) {
      setLen(fullCode.length);
      return;
    }
    let idx = 8;
    const id = setInterval(() => {
      idx = idx >= fullCode.length ? 8 : idx + 1;
      setLen(idx);
    }, 110);
    return () => clearInterval(id);
  }, [reduced, fullCode.length]);

  return (
    <div
      aria-hidden="true"
      className="mt-5 rounded-xl border border-royal/15 bg-navy-deep px-3 py-3 text-white"
    >
      <div className="flex items-center gap-1.5">
        <span className="h-2 w-2 rounded-full bg-sky/50" />
        <span className="h-2 w-2 rounded-full bg-sky/75" />
        <span className="h-2 w-2 rounded-full bg-sky" />
        <span className="ml-auto text-[10px] font-medium text-sky-soft">
          Next.js
        </span>
      </div>
      <div className="mt-2 truncate font-mono text-[11px] text-sky-soft">
        {fullCode.slice(0, len)}
        {!reduced && <span className="animate-pulse text-white">|</span>}
      </div>
    </div>
  );
}

function DataEntryPreview({ reduced }: { reduced: boolean }) {
  const [filled, setFilled] = useState(3);

  useEffect(() => {
    if (reduced) {
      setFilled(3);
      return;
    }
    const id = setInterval(() => {
      setFilled((prev) => (prev >= 3 ? 1 : prev + 1));
    }, 1100);
    return () => clearInterval(id);
  }, [reduced]);

  return (
    <div
      aria-hidden="true"
      className="mt-5 rounded-xl border border-royal/15 bg-tint-soft p-3"
    >
      <div className="mb-2 flex items-center justify-between text-[11px] font-semibold text-muted">
        <span>Batch Verification</span>
        <span className="text-royal">99.9% Verified</span>
      </div>
      <div className="space-y-1.5">
        {[1, 2, 3].map((row) => (
          <div
            key={row}
            className="flex items-center justify-between rounded-md bg-white px-2.5 py-1 text-[11px]"
          >
            <span className="font-medium text-ink">Record #0{row}4</span>
            <span
              className={`h-2 w-16 rounded-full transition-all duration-300 ${
                row <= filled
                  ? "bg-gradient-to-r from-royal to-sky"
                  : "bg-tint"
              }`}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

function ServiceMicroPreview({
  slug,
  reduced,
}: {
  slug: string;
  reduced: boolean;
}) {
  switch (slug) {
    case "medical-billing":
      return <MedicalBillingPreview reduced={reduced} />;
    case "telecalling":
      return <TelecallingPreview reduced={reduced} />;
    case "digital-marketing":
      return <DigitalMarketingPreview reduced={reduced} />;
    case "web-development":
      return <WebDevPreview reduced={reduced} />;
    case "data-entry":
    default:
      return <DataEntryPreview reduced={reduced} />;
  }
}

export default function ServicesSection() {
  const prefersReducedMotion = Boolean(useReducedMotion());

  return (
    <section id="services" className="bg-white py-20 lg:py-24">
      <div className="container-page">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="section-badge-light">Our Core Capabilities</span>
          <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Specialized IT &amp; BPO Services Built to{" "}
            <span className="text-gradient-blue">Scale Your Operations</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Five focused delivery practices engineered for accuracy, measurable
            ROI, and seamless integration with your internal teams.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {siteConfig.services.map((service, idx) => {
            const Icon = iconsMap[service.iconName];
            return (
              <Reveal key={service.slug} delay={idx * 0.06}>
                <article className="group flex h-full flex-col justify-between rounded-2xl border border-royal/10 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-sky/40 hover:shadow-card-hover">
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-tint text-royal transition-all duration-300 group-hover:bg-blue-gradient group-hover:text-white group-hover:shadow-glow-sm">
                        <Icon className="h-6 w-6" />
                      </div>
                      <span className="rounded-full bg-tint px-3 py-1 text-[11px] font-semibold text-royal">
                        0{idx + 1}
                      </span>
                    </div>

                    <h3 className="mt-5 font-heading text-xl font-bold text-ink">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted">
                      {service.shortDescription}
                    </p>

                    <ServiceMicroPreview
                      slug={service.slug}
                      reduced={prefersReducedMotion}
                    />
                  </div>

                  <div className="mt-6 pt-2">
                    <Link
                      href={service.href}
                      className="inline-flex items-center gap-2 font-heading text-sm font-semibold text-royal transition-colors group-hover:text-sky focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal"
                    >
                      <span>Learn More</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            );
          })}

          {/* 6th Grid Card: Custom Multi-Service Solution */}
          <Reveal delay={0.3}>
            <div className="flex h-full flex-col justify-between rounded-2xl bg-navy-gradient p-6 text-white shadow-card">
              <div>
                <span className="section-badge-dark">Custom Engagement</span>
                <h3 className="mt-5 font-heading text-xl font-bold">
                  Need a Blended IT &amp; BPO Team?
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/80">
                  Combine web engineering, digital growth, back-office data
                  specialists, and dedicated customer outreach under one cohesive
                  account manager.
                </p>
              </div>

              <div className="mt-8">
                <Link
                  href="/contact"
                  className="btn-primary w-full justify-center"
                >
                  <span>Request Custom Proposal</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
