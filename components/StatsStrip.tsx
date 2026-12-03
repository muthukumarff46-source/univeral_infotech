"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { Award, Briefcase, Smile, Users } from "lucide-react";
import { siteConfig, type StatItem } from "@/lib/siteConfig";

const statIcons = [Smile, Briefcase, Users, Award];

function CountUpNumber({
  target,
  suffix,
  trigger,
  reducedMotion,
}: {
  target: number;
  suffix: string;
  trigger: boolean;
  reducedMotion: boolean;
}) {
  const [display, setDisplay] = useState(reducedMotion ? target : 0);

  useEffect(() => {
    if (reducedMotion) {
      setDisplay(target);
      return;
    }
    if (!trigger) return;

    let frame = 0;
    const duration = 1200;
    const start = performance.now();

    const step = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(target * eased));
      if (progress < 1) {
        frame = requestAnimationFrame(step);
      }
    };

    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [target, trigger, reducedMotion]);

  return (
    <span>
      {display.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function StatsStrip() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });
  const prefersReducedMotion = Boolean(useReducedMotion());

  return (
    <section
      aria-label="Company statistics"
      className="relative bg-navy-deep py-12 text-white"
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky/40 to-transparent"
      />
      <div ref={ref} className="container-page">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {siteConfig.stats.map((stat: StatItem, idx: number) => {
            const Icon = statIcons[idx % statIcons.length];
            return (
              <div
                key={stat.label}
                className="glass-dark flex items-center gap-4 p-5 transition-transform duration-300 hover:-translate-y-1 hover:border-sky/45"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-gradient text-white shadow-glow-sm">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-heading text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    <CountUpNumber
                      target={stat.value}
                      suffix={stat.suffix}
                      trigger={inView}
                      reducedMotion={prefersReducedMotion}
                    />
                  </div>
                  <div className="text-sm font-semibold text-sky-soft">
                    {stat.label}
                  </div>
                  <div className="text-xs text-white/65">{stat.sublabel}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
