import type { Metadata } from "next";
import { CheckCircle2, Clock, Globe2, ShieldCheck } from "lucide-react";
import ContactSection from "@/components/ContactSection";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Universal Infotech for a free consultation or quote across Medical Billing, Digital Marketing, Web Development, Data Entry, and Telecalling.",
  openGraph: {
    title: "Contact Universal Infotech",
    description:
      "Request a custom proposal or workflow consultation with our IT and BPO specialists.",
  },
};

const expectations = [
  {
    icon: Clock,
    title: "Fast Response",
    description:
      "An account specialist reviews your inquiry and responds within one business day.",
  },
  {
    icon: Globe2,
    title: "Time-Zone Friendly",
    description:
      "Schedule discovery calls aligned to US, UK, UAE, or Australian hours.",
  },
  {
    icon: ShieldCheck,
    title: "Confidential Discovery",
    description:
      "Mutual NDAs are available right from the initial workflow assessment.",
  },
  {
    icon: CheckCircle2,
    title: "Clear Proposal",
    description:
      "Receive transparent scope, timeline, and pricing options with no obligation.",
  },
];

export default function ContactPage() {
  return (
    <>
      {/* Dark Navy Hero Banner */}
      <section className="relative overflow-hidden bg-navy-gradient pt-32 pb-16 text-white lg:pt-36 lg:pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-full bg-sky/20 blur-[110px]"
        />
        <div className="container-page relative z-10">
          <div className="max-w-3xl">
            <span className="section-badge-dark">Get in Touch</span>
            <h1 className="mt-5 font-heading text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              Let&apos;s Build &amp; Scale{" "}
              <span className="text-gradient-sky">Together</span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-white/80 sm:text-lg">
              Share your goals for medical billing, digital growth, web
              development, data operations, or telecalling. Our team will tailor
              a clear, practical plan for your business.
            </p>
          </div>
        </div>
      </section>

      {/* Main Contact Form & Details */}
      <ContactSection bgClass="bg-tint" />

      {/* What Happens Next */}
      <section className="bg-white py-16 lg:py-20">
        <div className="container-page">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="section-badge-light">What to Expect</span>
            <h2 className="mt-4 font-heading text-2xl font-bold text-ink sm:text-3xl">
              From Inquiry to Kickoff in Four Clear Steps
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {expectations.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 0.06}>
                  <div className="h-full rounded-2xl border border-royal/10 bg-tint-soft p-6">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-gradient text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 font-heading text-base font-bold text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
