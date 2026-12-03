"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import Reveal from "./Reveal";

export interface FaqItem {
  question: string;
  answer: string;
}

const homeFaqs: FaqItem[] = [
  {
    question: "How quickly can Universal Infotech onboard a new project or team?",
    answer:
      "Most BPO and digital marketing engagements launch within 5 to 7 business days after discovery and NDA sign-off. Custom web development projects kick off immediately with a sprint roadmap and architecture review.",
  },
  {
    question: "How do you protect sensitive client and healthcare data?",
    answer:
      "We follow strict data confidentiality practices across all operations, including signed NDAs, role-based system access, secure VPN/encrypted file transfer workflows, and regular internal quality and access audits.",
  },
  {
    question: "Can we hire a single dedicated specialist or scale to a full team?",
    answer:
      "Yes. You can start with a single dedicated resource or a targeted project scope, and scale seamlessly to multi-shift teams as your claim volumes, customer call traffic, or development roadmap expands.",
  },
  {
    question: "Which time zones do your teams support?",
    answer:
      "Our delivery center operates across US, UK, UAE, and Australian business hours with 24/7 support availability for ongoing operations and urgent production escalations.",
  },
  {
    question: "How does your pricing work across IT and BPO services?",
    answer:
      "We offer flexible engagement models—fixed-scope pricing for websites and web applications, monthly retainers for digital marketing, and per-FTE or volume-based plans for medical billing, data entry, and telecalling.",
  },
  {
    question: "What kind of reporting and visibility do clients receive?",
    answer:
      "Every engagement includes scheduled status reports (daily or weekly), clear KPI tracking (such as clean claim rate, conversion metrics, record accuracy, or call outcomes), and direct access to your account coordinator.",
  },
];

export default function FaqAccordion({
  items = homeFaqs,
  title = "Frequently Asked Questions",
  subtitle = "Clear answers about onboarding, data confidentiality, pricing models, and global delivery.",
  bgClass = "bg-white",
}: {
  items?: FaqItem[];
  title?: string;
  subtitle?: string;
  bgClass?: string;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className={`${bgClass} py-20 lg:py-24`}>
      <div className="container-page">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="section-badge-light">FAQ</span>
          <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">{subtitle}</p>
        </Reveal>

        <div className="mx-auto mt-12 max-w-3xl space-y-3.5">
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            const buttonId = `faq-button-${idx}`;
            return (
              <div
                key={item.question}
                className={`rounded-2xl border transition-all duration-200 ${
                  isOpen
                    ? "border-royal/30 bg-tint-soft shadow-card"
                    : "border-royal/10 bg-white hover:border-royal/25"
                }`}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-heading text-base font-semibold text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal focus-visible:ring-inset rounded-2xl"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-royal transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </h3>
                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="px-6 pb-5 text-sm leading-relaxed text-muted"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
