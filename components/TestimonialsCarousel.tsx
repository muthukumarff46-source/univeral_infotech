"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import Reveal from "./Reveal";

const testimonials = [
  {
    quote:
      "Partnering with Universal Infotech reduced our pending medical claims backlog within the first sixty days. Their denial follow-up team is thorough, responsive, and handles our patient billing data with complete confidentiality.",
    name: "Dr. Sarah Mitchell",
    role: "Operations Director, Harborview Health Clinic (US)",
    service: "Medical Billing",
    initials: "SM",
  },
  {
    quote:
      "They rebuilt our B2B commerce site on Next.js and took over our Google and LinkedIn acquisition campaigns. Page load speeds improved dramatically and qualified inbound demo requests doubled in one quarter.",
    name: "James Thornton",
    role: "Co-Founder, Northbridge Supply Co. (UK)",
    service: "Web Development & Digital Marketing",
    initials: "JT",
  },
  {
    quote:
      "From cleaning 45,000 legacy property records to running daily outbound appointment setting, Universal Infotech operates with the discipline of an in-house team at a fraction of the overhead.",
    name: "Amina Al-Mansoor",
    role: "Head of Operations, Crescent Realty Group (UAE)",
    service: "Data Entry & Telecalling",
    initials: "AA",
  },
];

export default function TestimonialsCarousel() {
  const [active, setActive] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const prev = () =>
    setActive((curr) => (curr - 1 + testimonials.length) % testimonials.length);
  const next = () => setActive((curr) => (curr + 1) % testimonials.length);

  const current = testimonials[active];

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-navy-gradient py-20 text-white lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-12 h-80 w-80 rounded-full bg-sky/15 blur-[110px]"
      />

      <div className="container-page relative z-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="section-badge-dark">Client Testimonials</span>
          <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight sm:text-4xl">
            Trusted by{" "}
            <span className="text-gradient-sky">Growing Global Teams</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/75">
            See how healthcare leaders, digital brands, and operations directors
            partner with Universal Infotech.
          </p>
        </Reveal>

        <div className="mx-auto mt-12 max-w-4xl">
          <div
            className="glass-dark relative overflow-hidden p-8 sm:p-10 lg:p-12"
            aria-roledescription="carousel"
            aria-label="Client testimonials"
          >
            <Quote
              aria-hidden="true"
              className="absolute right-8 top-8 h-12 w-12 text-sky/15"
            />

            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={
                  prefersReducedMotion ? false : { opacity: 0, y: 12 }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -12 }}
                transition={{ duration: 0.28 }}
              >
                <div className="flex items-center gap-1 text-sky">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-sky text-sky"
                      aria-hidden="true"
                    />
                  ))}
                  <span className="ml-2 text-xs font-semibold uppercase tracking-wider text-sky-soft">
                    {current.service}
                  </span>
                </div>

                <blockquote className="mt-6 text-lg leading-relaxed text-white/95 sm:text-xl">
                  &ldquo;{current.quote}&rdquo;
                </blockquote>

                <div className="mt-8 flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-gradient font-heading text-sm font-bold text-white shadow-glow-sm">
                    {current.initials}
                  </div>
                  <div>
                    <div className="font-heading text-base font-bold text-white">
                      {current.name}
                    </div>
                    <div className="text-sm text-white/70">{current.role}</div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Controls */}
            <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-6">
              <div className="flex items-center gap-2" role="tablist" aria-label="Select testimonial">
                {testimonials.map((t, idx) => (
                  <button
                    key={t.name}
                    type="button"
                    role="tab"
                    aria-selected={idx === active}
                    aria-label={`View testimonial from ${t.name}`}
                    onClick={() => setActive(idx)}
                    className={`h-2.5 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky ${
                      idx === active
                        ? "w-8 bg-sky"
                        : "w-2.5 bg-white/30 hover:bg-white/55"
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous testimonial"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky/25 bg-white/5 text-white transition-colors hover:border-sky hover:bg-royal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next testimonial"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky/25 bg-white/5 text-white transition-colors hover:border-sky hover:bg-royal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
