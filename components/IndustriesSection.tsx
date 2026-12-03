import {
  Building2,
  GraduationCap,
  HeartPulse,
  Landmark,
  Rocket,
  ShoppingBag,
} from "lucide-react";
import Reveal from "./Reveal";

const industries = [
  {
    icon: HeartPulse,
    name: "Healthcare",
    description:
      "Clinics, multi-specialty practices, and diagnostic centers relying on timely claim submission, AR follow-up, and patient outreach.",
  },
  {
    icon: ShoppingBag,
    name: "Retail & E-Commerce",
    description:
      "Online stores and omnichannel retailers scaling with catalog data management, custom storefronts, and performance ads.",
  },
  {
    icon: GraduationCap,
    name: "Education & EdTech",
    description:
      "Universities, training academies, and learning platforms supported by admissions telecalling, web portals, and SEO.",
  },
  {
    icon: Building2,
    name: "Real Estate",
    description:
      "Brokerages and property developers converting inquiries through lead-qualification calling, CRM data hygiene, and web listings.",
  },
  {
    icon: Rocket,
    name: "Startups & SaaS",
    description:
      "Fast-moving founders accelerating go-to-market with agile web apps, digital acquisition campaigns, and lean support desks.",
  },
  {
    icon: Landmark,
    name: "Finance & Advisory",
    description:
      "Accounting, insurance, and advisory firms delegating structured document processing, data verification, and client scheduling.",
  },
];

export default function IndustriesSection() {
  return (
    <section id="industries" className="bg-tint py-20 lg:py-24">
      <div className="container-page">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="section-badge-light">Industries We Serve</span>
          <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Domain Experience Across{" "}
            <span className="text-gradient-blue">Six Core Verticals</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            We adapt our workflows, terminology, and reporting metrics to match
            the exact operational standards of your industry.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry, idx) => {
            const Icon = industry.icon;
            return (
              <Reveal key={industry.name} delay={idx * 0.05}>
                <div className="group h-full rounded-2xl border border-royal/10 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-sky/40 hover:shadow-card-hover">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-tint text-royal transition-colors duration-300 group-hover:bg-blue-gradient group-hover:text-white">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="font-heading text-lg font-bold text-ink">
                      {industry.name}
                    </h3>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-muted">
                    {industry.description}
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
