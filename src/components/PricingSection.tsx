"use client";

import React from "react";
import { Check, Star, ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { UI_COPY } from "@/data/translations";
import { Reveal } from "./Reveal";

interface PricingSectionProps {
  onEnroll: (tierName: string) => void;
}

export function PricingSection({ onEnroll }: PricingSectionProps) {
  const { lang } = useLanguage();
  const t = UI_COPY[lang].pricing;

  return (
    <section
      id="pricing"
      className="py-16 sm:py-24 bg-gradient-to-b from-slate-50/80 to-white"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center mb-14">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-3.5 py-1 text-xs font-semibold text-[#0284C7] border border-sky-100 ${
              lang === "bn" ? "font-bn" : ""
            }`}
          >
            {t.eyebrow}
          </span>
          <h2
            className={`mt-3 text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl ${
              lang === "bn" ? "font-bn" : ""
            }`}
          >
            {t.title}
          </h2>
          <p className={`mt-3 text-base text-slate-600 ${lang === "bn" ? "font-bn" : ""}`}>
            {t.subtitle}
          </p>
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-3 lg:items-stretch">
          {t.tiers.map((tier, idx) => {
            const isPopular = Boolean(tier.popular);
            return (
              <Reveal key={tier.id} delayMs={idx * 100} className="flex">
                <div
                  className={`relative flex w-full flex-col justify-between rounded-3xl p-7 sm:p-8 transition-all duration-300 hover:-translate-y-1.5 ${
                    isPopular
                      ? "border-2 border-[#8B5CF6] bg-[#111827] text-white shadow-2xl shadow-[#8B5CF6]/20 lg:-translate-y-2"
                      : "border border-slate-200 bg-white text-[#111827] shadow-lg shadow-slate-900/5 hover:border-[#8B5CF6]/40"
                  }`}
                >
                  {isPopular && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8] px-4 py-1 text-xs font-bold text-white shadow-md ${
                          lang === "bn" ? "font-bn" : ""
                        }`}
                      >
                        <Star className="h-3.5 w-3.5 fill-current" />
                        {t.popular}
                      </span>
                    </div>
                  )}

                  <div>
                    <h3
                      className={`text-xl font-bold ${
                        isPopular ? "text-white" : "text-[#111827]"
                      }`}
                    >
                      {tier.name}
                    </h3>
                    <p
                      className={`mt-1 text-sm ${
                        isPopular ? "text-slate-300" : "text-slate-500"
                      } ${lang === "bn" ? "font-bn" : ""}`}
                    >
                      {tier.subtitle}
                    </p>

                    <div className="mt-6 flex items-baseline gap-3">
                      <span
                        className={`text-4xl font-extrabold tracking-tight ${
                          isPopular ? "text-white" : "text-[#111827]"
                        } ${lang === "bn" ? "font-bn" : ""}`}
                      >
                        {tier.firstBatchPrice}
                      </span>
                      <div className={`flex flex-col text-xs ${lang === "bn" ? "font-bn" : ""}`}>
                        <span
                          className={`font-semibold ${
                            isPopular ? "text-[#38BDF8]" : "text-[#8B5CF6]"
                          }`}
                        >
                          {t.firstBatch}
                        </span>
                        <span className="line-through text-slate-400">
                          {t.regular} {tier.regularPrice}
                        </span>
                      </div>
                    </div>

                    <ul className="mt-7 space-y-3.5">
                      {tier.features.map((feature) => (
                        <li
                          key={feature}
                          className={`flex items-start gap-3 text-sm ${
                            lang === "bn" ? "font-bn" : ""
                          }`}
                        >
                          <span
                            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                              isPopular
                                ? "bg-[#8B5CF6]/25 text-[#38BDF8]"
                                : "bg-purple-50 text-[#8B5CF6]"
                            }`}
                          >
                            <Check className="h-3.5 w-3.5" />
                          </span>
                          <span
                            className={isPopular ? "text-slate-200" : "text-slate-700"}
                          >
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onEnroll(tier.name)}
                    className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold transition-all duration-200 active:scale-95 cursor-pointer ${
                      isPopular
                        ? "bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8] text-white shadow-lg shadow-[#8B5CF6]/30 hover:opacity-95"
                        : "bg-[#111827] text-white hover:bg-[#1f2937]"
                    } ${lang === "bn" ? "font-bn" : ""}`}
                  >
                    {t.enrollBtn}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
