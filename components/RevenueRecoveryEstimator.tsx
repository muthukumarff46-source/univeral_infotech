"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Calculator, Info } from "lucide-react";

function formatUsd(amount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

export default function RevenueRecoveryEstimator() {
  const [monthlyClaims, setMonthlyClaims] = useState<number>(1200);
  const [avgClaimValue, setAvgClaimValue] = useState<number>(165);

  const safeClaims = Math.max(0, Math.min(100000, monthlyClaims || 0));
  const safeAvgValue = Math.max(0, Math.min(25000, avgClaimValue || 0));

  const monthlyBillingVolume = safeClaims * safeAvgValue;
  // Illustrative recovery range (4% to 8% from denial reduction & AR follow-up)
  const monthlyRecoveryLow = monthlyBillingVolume * 0.04;
  const monthlyRecoveryHigh = monthlyBillingVolume * 0.08;
  const annualRecoveryLow = monthlyRecoveryLow * 12;
  const annualRecoveryHigh = monthlyRecoveryHigh * 12;

  return (
    <section
      aria-labelledby="estimator-heading"
      className="bg-white py-16 lg:py-20"
    >
      <div className="container-page">
        <div className="overflow-hidden rounded-2xl border border-royal/15 bg-navy-gradient text-white shadow-card-hover">
          <div className="grid lg:grid-cols-12">
            {/* Left Controls */}
            <div className="p-8 sm:p-10 lg:col-span-7">
              <span className="section-badge-dark">
                <Calculator className="h-3.5 w-3.5 text-sky" />
                Interactive Tool
              </span>
              <h2
                id="estimator-heading"
                className="mt-4 font-heading text-2xl font-bold tracking-tight sm:text-3xl"
              >
                Revenue Recovery Estimator
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-white/80">
                Enter your approximate monthly claim volume and average claim
                value to preview an illustrative recovery range from cleaner
                submissions, denial appeals, and consistent AR follow-up.
              </p>

              <div className="mt-8 space-y-6">
                {/* Monthly Claims Input */}
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <label
                      htmlFor="monthly-claims"
                      className="text-sm font-semibold text-sky-soft"
                    >
                      Monthly Claims Volume
                    </label>
                    <input
                      id="monthly-claims-number"
                      type="number"
                      min={50}
                      max={50000}
                      step={50}
                      aria-label="Monthly claims volume numeric input"
                      value={monthlyClaims}
                      onChange={(e) =>
                        setMonthlyClaims(Number(e.target.value) || 0)
                      }
                      className="w-28 rounded-lg border border-sky/35 bg-white/10 px-3 py-1.5 text-right font-heading text-sm font-bold text-white focus:border-sky focus:outline-none focus:ring-2 focus:ring-sky/40"
                    />
                  </div>
                  <input
                    id="monthly-claims"
                    type="range"
                    min={100}
                    max={10000}
                    step={50}
                    value={Math.min(10000, Math.max(100, safeClaims))}
                    onChange={(e) => setMonthlyClaims(Number(e.target.value))}
                    className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-lg bg-white/15 accent-sky"
                  />
                  <div className="mt-1.5 flex justify-between text-[11px] text-white/55">
                    <span>100 claims</span>
                    <span>5,000 claims</span>
                    <span>10,000+ claims</span>
                  </div>
                </div>

                {/* Average Claim Value Input */}
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <label
                      htmlFor="avg-claim-value"
                      className="text-sm font-semibold text-sky-soft"
                    >
                      Average Claim Value (USD)
                    </label>
                    <div className="relative">
                      <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-xs text-white/70">
                        $
                      </span>
                      <input
                        id="avg-claim-value-number"
                        type="number"
                        min={25}
                        max={10000}
                        step={5}
                        aria-label="Average claim value numeric input"
                        value={avgClaimValue}
                        onChange={(e) =>
                          setAvgClaimValue(Number(e.target.value) || 0)
                        }
                        className="w-28 rounded-lg border border-sky/35 bg-white/10 py-1.5 pl-6 pr-3 text-right font-heading text-sm font-bold text-white focus:border-sky focus:outline-none focus:ring-2 focus:ring-sky/40"
                      />
                    </div>
                  </div>
                  <input
                    id="avg-claim-value"
                    type="range"
                    min={50}
                    max={1000}
                    step={5}
                    value={Math.min(1000, Math.max(50, safeAvgValue))}
                    onChange={(e) => setAvgClaimValue(Number(e.target.value))}
                    className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-lg bg-white/15 accent-sky"
                  />
                  <div className="mt-1.5 flex justify-between text-[11px] text-white/55">
                    <span>$50</span>
                    <span>$500</span>
                    <span>$1,000+</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Results Panel */}
            <div className="flex flex-col justify-between border-t border-sky/20 bg-white/[0.06] p-8 backdrop-blur-md sm:p-10 lg:col-span-5 lg:border-l lg:border-t-0">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-sky-soft">
                  Estimated Billing Throughput
                </div>
                <div className="mt-1 font-heading text-2xl font-bold text-white">
                  {formatUsd(monthlyBillingVolume)} / month
                </div>

                <div className="mt-6 rounded-2xl border border-sky/30 bg-navy-deep/70 p-5">
                  <div className="text-xs font-semibold uppercase tracking-wider text-sky-soft">
                    Estimated Monthly Recovery Range
                  </div>
                  <div className="mt-2 font-heading text-2xl font-bold text-gradient-sky sm:text-3xl">
                    {formatUsd(monthlyRecoveryLow)} –{" "}
                    {formatUsd(monthlyRecoveryHigh)}
                  </div>
                  <div className="mt-4 border-t border-white/10 pt-3 text-xs text-white/80">
                    Annualized Estimate:{" "}
                    <span className="font-semibold text-white">
                      {formatUsd(annualRecoveryLow)} –{" "}
                      {formatUsd(annualRecoveryHigh)}
                    </span>
                  </div>
                </div>

                {/* Clear Non-Guarantee Disclaimer */}
                <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-sky/20 bg-white/5 p-3.5 text-xs leading-relaxed text-white/75">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-sky" />
                  <span>
                    <strong className="text-white">
                      Estimate Only — Not a Guarantee:
                    </strong>{" "}
                    This range illustrates potential 4%–8% collection
                    improvement from reduced denials and AR follow-up. Actual
                    results depend on specialty, payer mix, and documentation.
                  </span>
                </div>
              </div>

              <div className="mt-6">
                <Link
                  href="/contact"
                  className="btn-primary w-full justify-center"
                >
                  <span>Request a Free AR Assessment</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
