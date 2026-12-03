import { ClipboardList, MessageSquare, Rocket, Settings2 } from "lucide-react";
import Reveal from "./Reveal";

const steps = [
  {
    number: "01",
    icon: MessageSquare,
    title: "Consultation",
    description:
      "We map your current workflows, operational bottlenecks, volume targets, and security expectations in a focused discovery call.",
  },
  {
    number: "02",
    icon: ClipboardList,
    title: "Planning",
    description:
      "We define clear SOPs, milestone timelines, team allocation, QA checkpoints, and communication cadences tailored to your goals.",
  },
  {
    number: "03",
    icon: Settings2,
    title: "Execution",
    description:
      "Our specialists launch production work using vetted tools, structured reporting dashboards, and strict confidentiality controls.",
  },
  {
    number: "04",
    icon: Rocket,
    title: "Delivery & Support",
    description:
      "You receive verified outputs on schedule, continuous performance optimization, and responsive 24/7 ongoing account support.",
  },
];

export default function ProcessSection() {
  return (
    <section
      id="process"
      className="relative overflow-hidden bg-navy-gradient py-20 text-white lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-sky/15 blur-[110px]"
      />

      <div className="container-page relative z-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="section-badge-dark">Our Process</span>
          <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight sm:text-4xl">
            A Transparent 4-Step{" "}
            <span className="text-gradient-sky">Delivery Framework</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/75">
            From initial discovery to steady-state operations, our structured
            workflow keeps every milestone predictable and measurable.
          </p>
        </Reveal>

        <div className="relative mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {/* Desktop timeline connector */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-12 right-12 top-14 hidden h-0.5 bg-gradient-to-r from-sky/20 via-sky/60 to-sky/20 lg:block"
          />

          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <Reveal key={step.number} delay={idx * 0.08}>
                <div className="glass-dark relative flex h-full flex-col p-6 transition-all duration-300 hover:-translate-y-1 hover:border-sky/50">
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-gradient text-white shadow-glow-sm">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-heading text-2xl font-extrabold text-sky/45">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="mt-6 font-heading text-lg font-bold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/75">
                    {step.description}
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
