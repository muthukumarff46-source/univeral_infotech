"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  Clock,
  ShieldCheck,
  Users,
  Sparkles,
} from "lucide-react";
import NetworkParticles from "./NetworkParticles";
import GlobeFallback from "./GlobeFallback";

const InteractiveGlobe = dynamic(() => import("./InteractiveGlobe"), {
  ssr: false,
  loading: () => <GlobeFallback />,
});

const trustBadges = [
  { icon: Clock, label: "24/7 Support" },
  { icon: ShieldCheck, label: "Secure & Confidential" },
  { icon: Users, label: "Experienced Team" },
];

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const globeScale = useTransform(scrollYProgress, [0, 0.9], [1, 0.78]);
  const globeOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.12]);
  const globeY = useTransform(scrollYProgress, [0, 0.9], [0, 48]);

  return (
    <section
      ref={heroRef}
      className="relative flex min-h-screen items-center overflow-hidden bg-tint pt-28 pb-16 text-ink lg:pt-24 lg:pb-20"
    >
      {/* Subtle floating network-dot particles */}
      <NetworkParticles />

      {/* Ambient radial lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-24 h-96 w-96 rounded-full bg-royal/25 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/4 h-72 w-72 rounded-full bg-sky/15 blur-[110px]"
      />

      <div className="container-page relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Content Column */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-6"
          >
            <div className="section-badge-light">
              <Sparkles className="h-3.5 w-3.5 text-royal" />
              <span>Global IT &amp; BPO Delivery Hub</span>
            </div>

            <h1 className="mt-6 font-heading text-4xl font-bold leading-[1.14] tracking-tight text-ink sm:text-5xl lg:text-[3.35rem]">
              Your Trusted Global Partner for{" "}
              <span className="text-gradient-blue">
                IT &amp; Business Solutions
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              Universal Infotech empowers healthcare providers, scaling
              enterprises, and digital brands across the US, UK, UAE, and
              Australia with accurate medical billing, high-converting web
              platforms, digital marketing, data operations, and dedicated
              telecalling teams.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link href="/contact" className="btn-primary">
                <span>Get Started</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="#services" className="btn-secondary-light">
                <span>Explore Services</span>
              </Link>
            </div>

            {/* Trust Badges */}
            <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {trustBadges.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-2.5 rounded-xl border border-royal/10 bg-white px-3.5 py-2.5 shadow-card"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-tint text-royal">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="text-xs font-semibold text-ink">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right 3D Globe Column */}
          <motion.div
            style={
              prefersReducedMotion
                ? undefined
                : {
                    scale: globeScale,
                    opacity: globeOpacity,
                    y: globeY,
                  }
            }
            className="relative flex flex-col items-center justify-center lg:col-span-6"
          >
            <InteractiveGlobe />

            {/* Subtle Connected Regions Pill */}
            <div className="mt-3 inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-royal/15 bg-white px-4 py-1.5 text-[11px] font-medium text-royal shadow-card backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-sky shadow-[0_0_8px_#00A8FF]" />
              <span>Active Delivery Corridors: India → US • UK • UAE • Australia</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom smooth gradient transition */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-tint/90 to-transparent"
      />
    </section>
  );
}
