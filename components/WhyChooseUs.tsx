import {
  BadgeDollarSign,
  CheckCheck,
  Headphones,
  Lock,
  UserCheck,
  Zap,
} from "lucide-react";
import Reveal from "./Reveal";

const features = [
  {
    icon: UserCheck,
    title: "Experienced Professionals",
    description:
      "Domain-trained specialists in revenue cycle workflows, full-stack development, digital growth, and multilingual customer communication.",
  },
  {
    icon: Lock,
    title: "Data Security & Confidentiality",
    description:
      "We follow strict data confidentiality practices, NDA-backed engagements, and controlled workstation access to safeguard client records.",
  },
  {
    icon: CheckCheck,
    title: "Quality Assurance",
    description:
      "Multi-stage peer reviews, automated checks, and QA sampling ensure consistently high accuracy across code, claims, and data batches.",
  },
  {
    icon: Zap,
    title: "Quick Turnaround",
    description:
      "Time-zone-aligned shifts and streamlined operational playbooks keep deliverables moving rapidly without sacrificing precision.",
  },
  {
    icon: BadgeDollarSign,
    title: "Affordable Pricing",
    description:
      "Predictable, transparent pricing models that lower operational overhead while giving you enterprise-grade execution.",
  },
  {
    icon: Headphones,
    title: "Dedicated Support",
    description:
      "Direct communication channels, proactive status updates, and 24/7 responsive support from a dedicated account coordinator.",
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="bg-white py-20 lg:py-24">
      <div className="container-page">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="section-badge-light">Why Choose Us</span>
          <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Built for{" "}
            <span className="text-gradient-blue">
              Reliability, Speed &amp; Peace of Mind
            </span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Every process at Universal Infotech is designed to remove operational
            friction and deliver dependable value week after week.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <Reveal key={feat.title} delay={idx * 0.05}>
                <div className="group h-full rounded-2xl border border-royal/10 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-sky/45 hover:shadow-card-hover">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-tint text-royal transition-colors duration-300 group-hover:bg-blue-gradient group-hover:text-white">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-heading text-lg font-bold text-ink">
                    {feat.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {feat.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
