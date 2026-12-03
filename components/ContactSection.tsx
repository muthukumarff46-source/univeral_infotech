import { Clock, Mail, MapPin, Navigation, Phone } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";
import ContactForm from "./ContactForm";
import Reveal from "./Reveal";

export default function ContactSection({
  bgClass = "bg-tint",
  defaultService,
}: {
  bgClass?: string;
  defaultService?: string;
}) {
  return (
    <section id="contact" className={`${bgClass} py-20 lg:py-24`}>
      <div className="container-page">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="section-badge-light">Contact Us</span>
          <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Start a Conversation With{" "}
            <span className="text-gradient-blue">Universal Infotech</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Reach out for a free quote, workflow assessment, or dedicated team
            consultation.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          {/* Contact Form */}
          <Reveal className="lg:col-span-7">
            <ContactForm defaultService={defaultService} />
          </Reveal>

          {/* Info Block + Map Placeholder */}
          <Reveal delay={0.1} className="flex flex-col gap-6 lg:col-span-5">
            <div className="rounded-2xl border border-royal/10 bg-white p-6 shadow-card sm:p-8">
              <h3 className="font-heading text-xl font-bold text-ink">
                Direct Contact Details
              </h3>
              <ul className="mt-5 space-y-4 text-sm">
                <li className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-tint text-royal">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="font-heading font-semibold text-ink">
                      Headquarters
                    </div>
                    <div className="mt-0.5 text-muted">
                      {siteConfig.contact.address.full}
                    </div>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-tint text-royal">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="font-heading font-semibold text-ink">
                      Phone
                    </div>
                    <a
                      href={siteConfig.contact.phoneHref}
                      className="mt-0.5 block font-medium text-royal hover:underline"
                    >
                      {siteConfig.contact.phone}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-tint text-royal">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="font-heading font-semibold text-ink">
                      Email
                    </div>
                    <a
                      href={siteConfig.contact.emailHref}
                      className="mt-0.5 block font-medium text-royal hover:underline"
                    >
                      {siteConfig.contact.email}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-tint text-royal">
                    <Clock className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="font-heading font-semibold text-ink">
                      Operating Hours
                    </div>
                    <div className="mt-0.5 text-muted">
                      {siteConfig.contact.businessHours}
                    </div>
                  </div>
                </li>
              </ul>
            </div>

            {/* Interactive Styled Map Placeholder */}
            <div className="relative flex-1 overflow-hidden rounded-2xl border border-royal/15 bg-navy-gradient p-6 text-white shadow-card">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, #00A8FF 1px, transparent 1px), linear-gradient(to bottom, #00A8FF 1px, transparent 1px)",
                  backgroundSize: "28px 28px",
                }}
              />
              <div className="relative z-10 flex h-full min-h-[190px] flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="section-badge-dark">Office Location</span>
                  <Navigation className="h-4 w-4 text-sky" />
                </div>

                <div className="my-4 flex items-center gap-3">
                  <span className="relative flex h-4 w-4">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky opacity-75" />
                    <span className="relative inline-flex h-4 w-4 rounded-full bg-sky shadow-[0_0_12px_#00A8FF]" />
                  </span>
                  <div>
                    <div className="font-heading text-base font-bold">
                      {siteConfig.company.name} — Delivery Center
                    </div>
                    <div className="text-xs text-white/75">
                      {siteConfig.contact.address.city},{" "}
                      {siteConfig.contact.address.country} • Serving Global
                      Clients Remotely
                    </div>
                  </div>
                </div>

                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(
                    siteConfig.contact.address.full
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-fit items-center gap-2 rounded-xl border border-sky/35 bg-white/10 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/20"
                >
                  <MapPin className="h-3.5 w-3.5 text-sky" />
                  <span>Open Location in Maps</span>
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
