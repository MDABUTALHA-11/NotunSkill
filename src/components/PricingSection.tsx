"use client";

import React from "react";
import { Check, Star, ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { UI_COPY } from "@/data/translations";
import { Reveal } from "./Reveal";
import { Tilt3DCard } from "./Tilt3DCard";

interface PricingSectionProps {
  onEnroll: (tierName: string) => void;
}

export function PricingSection({ onEnroll }: PricingSectionProps) {
  const { lang } = useLanguage();
  const t = UI_COPY[lang].pricing;

  return (
    <section
      id="pricing"
      className="py-16 sm:py-24 bg-gradient-to-b from-[#EFF6FF]/60 via-white to-[#ECFDF5]/40"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center mb-14">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full bg-[#FEF9C3] px-3.5 py-1 text-xs font-semibold text-[#0F172A] border border-yellow-300 ${
              lang === "bn" ? "font-bn" : ""
            }`}
          >
            {t.eyebrow}
          </span>
          <h2
            className={`mt-3 text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl ${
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
                <Tilt3DCard intensity={6} className="flex w-full rounded-3xl">
                  <div
                    className={`relative flex w-full flex-col justify-between rounded-3xl p-7 sm:p-8 transition-all duration-300 ${
                      isPopular
                        ? "border-2 border-[#10B981] bg-gradient-to-br from-[#0F172A] via-[#1E3A8A] to-[#065F46] text-white shadow-2xl shadow-blue-900/20"
                        : "border border-slate-200 bg-white text-[#0F172A] shadow-lg shadow-slate-900/5 hover:border-[#2563EB]/40"
                    }`}
                  >
                    {isPopular && (
                      <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full bg-[#FACC15] px-4 py-1 text-xs font-bold text-[#0F172A] shadow-md ${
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
                          isPopular ? "text-white" : "text-[#0F172A]"
                        }`}
                      >
                        {tier.name}
                      </h3>
                      <p
                        className={`mt-1 text-sm ${
                          isPopular ? "text-slate-200" : "text-slate-500"
                        } ${lang === "bn" ? "font-bn" : ""}`}
                      >
                        {tier.subtitle}
                      </p>

                      <div className="mt-6 flex items-baseline gap-3">
                        <span
                          className={`text-4xl font-extrabold tracking-tight ${
                            isPopular ? "text-[#FACC15]" : "text-[#2563EB]"
                          } ${lang === "bn" ? "font-bn" : ""}`}
                        >
                          {tier.firstBatchPrice}
                        </span>
                        <div className={`flex flex-col text-xs ${lang === "bn" ? "font-bn" : ""}`}>
                          <span
                            className={`font-semibold ${
                              isPopular ? "text-[#34D399]" : "text-[#10B981]"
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
                                  ? "bg-[#10B981]/25 text-[#34D399]"
                                  : "bg-emerald-50 text-[#10B981]"
                              }`}
                            >
                              <Check className="h-3.5 w-3.5" />
                            </span>
                            <span
                              className={isPopular ? "text-slate-100" : "text-slate-700"}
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
                          ? "bg-[#FACC15] text-[#0F172A] font-bold shadow-lg shadow-yellow-400/25 hover:bg-[#EAB308]"
                          : "bg-[#2563EB] text-white hover:bg-[#1D4ED8]"
                      } ${lang === "bn" ? "font-bn" : ""}`}
                    >
                      {t.enrollBtn}
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </Tilt3DCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
