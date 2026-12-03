"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Menu,
  X,
  ArrowRight,
  FileHeart,
  TrendingUp,
  Code2,
  Database,
  Headset,
} from "lucide-react";
import { siteConfig, type ServiceItem } from "@/lib/siteConfig";

const serviceIcons: Record<ServiceItem["iconName"], typeof FileHeart> = {
  FileHeart,
  TrendingUp,
  Code2,
  Database,
  Headset,
};

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
    setMobileServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setServicesOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setServicesOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  const linkBaseClass = scrolled
    ? "text-ink/85 hover:text-royal"
    : "text-ink/85 hover:text-royal";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-tint bg-white/95 py-2.5 shadow-[0_8px_30px_rgba(10,31,92,0.08)] backdrop-blur-md"
          : "bg-transparent py-4"
      }`}
    >
      <div className="container-page flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link
          href="/"
          aria-label={`${siteConfig.company.name} — Home`}
          className="inline-flex shrink-0 items-center rounded-xl bg-transparent px-1 py-1 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky"
        >
          <Image
            src={siteConfig.company.logoPath}
            alt="Universal Infotech — Global IT & BPO Solutions"
            width={186}
            height={52}
            priority
            className="h-9 w-auto object-contain sm:h-10"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {siteConfig.navLinks.map((item) => {
            if (item.hasDropdown) {
              return (
                <div
                  key={item.label}
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <button
                    type="button"
                    aria-expanded={servicesOpen}
                    aria-haspopup="true"
                    onClick={() => setServicesOpen((prev) => !prev)}
                    className={`inline-flex items-center gap-1 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky ${linkBaseClass}`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${
                        servicesOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {servicesOpen && (
                    <div className="absolute left-0 top-full w-80 pt-2">
                      <div className="rounded-2xl border border-royal/10 bg-white p-2 shadow-card-hover">
                        <div className="mb-1 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted">
                          Our Core Services
                        </div>
                        {siteConfig.services.map((service) => {
                          const Icon = serviceIcons[service.iconName];
                          const isActive = pathname === service.href;
                          return (
                            <Link
                              key={service.slug}
                              href={service.href}
                              className={`flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal ${
                                isActive
                                  ? "bg-tint text-royal"
                                  : "text-ink hover:bg-tint-soft"
                              }`}
                            >
                              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-tint text-royal">
                                <Icon className="h-4 w-4" />
                              </span>
                              <span>
                                <span className="block font-heading text-sm font-semibold">
                                  {service.title}
                                </span>
                                <span className="block text-xs text-muted">
                                  {service.tagline}
                                </span>
                              </span>
                            </Link>
                          );
                        })}
                        <div className="mt-1 border-t border-tint pt-1">
                          <Link
                            href="/#services"
                            className="flex items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold text-royal transition-colors hover:bg-tint-soft"
                          >
                            <span>View All Services Overview</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            const isActive = pathname === item.href;
            return (
              <Link
                key={item.label}
                href={item.href}
                className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky ${
                  isActive
                    ? scrolled
                      ? "bg-tint text-royal"
                          : "bg-tint text-royal"
                    : linkBaseClass
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA & Mobile Toggle */}
        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="hidden sm:inline-flex items-center gap-2 rounded-xl bg-blue-gradient px-5 py-2.5 font-heading text-sm font-semibold text-white shadow-glow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-gradient-hover hover:shadow-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky focus-visible:ring-offset-2"
          >
            <span>Get a Free Quote</span>
            <ArrowRight className="h-4 w-4" />
          </Link>

          <button
            type="button"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky lg:hidden ${
              scrolled
                ? "border-royal/15 bg-tint-soft text-navy hover:bg-tint"
                : "border-royal/15 bg-white text-navy shadow-card backdrop-blur-md hover:bg-tint"
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-tint bg-white/98 px-4 pb-6 pt-4 shadow-xl backdrop-blur-md lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="container-page flex flex-col gap-1">
            {siteConfig.navLinks.map((item) => {
              if (item.hasDropdown) {
                return (
                  <div key={item.label} className="rounded-xl">
                    <button
                      type="button"
                      aria-expanded={mobileServicesOpen}
                      onClick={() => setMobileServicesOpen((prev) => !prev)}
                      className="flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left font-heading text-sm font-semibold text-ink hover:bg-tint-soft"
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-4 w-4 text-royal transition-transform ${
                          mobileServicesOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {mobileServicesOpen && (
                      <div className="ml-3 mt-1 flex flex-col gap-1 border-l-2 border-tint pl-3">
                        {siteConfig.services.map((service) => (
                          <Link
                            key={service.slug}
                            href={service.href}
                            className="rounded-lg px-3 py-2 text-sm font-medium text-muted transition-colors hover:bg-tint-soft hover:text-royal"
                          >
                            {service.title}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className="rounded-xl px-3.5 py-2.5 font-heading text-sm font-semibold text-ink transition-colors hover:bg-tint-soft hover:text-royal"
                >
                  {item.label}
                </Link>
              );
            })}

            <div className="mt-3 pt-3 border-t border-tint">
              <Link
                href="/contact"
                className="btn-primary w-full justify-center"
              >
                <span>Get a Free Quote</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
