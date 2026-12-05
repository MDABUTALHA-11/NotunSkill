"use client";

import React from "react";
import { Sparkles, Layers, Languages, Wallet } from "lucide-react";
import { BENEFITS } from "@/data/siteData";
import { useLanguage } from "@/context/LanguageContext";
import { UI_COPY } from "@/data/translations";

const BENEFIT_ICONS = {
  sparkles: Sparkles,
  layers: Layers,
  languages: Languages,
  wallet: Wallet,
};

export function AboutBenefitsSection() {
  const { lang } = useLanguage();
  const t = UI_COPY[lang].about;

  return (
    <section
      id="about"
      className="py-16 sm:py-24 bg-gradient-to-b from-slate-50/70 to-white"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          {/* About NotunSkill Narrative */}
          <div className="lg:col-span-5 space-y-5">
            <span className="inline-block rounded-full bg-purple-50 px-3.5 py-1 text-xs font-semibold text-[#8B5CF6] border border-purple-100">
              {t.eyebrow}
            </span>
            <h2 className="text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
              {t.titlePrefix}
              <span className="text-[#8B5CF6]">{t.titleBrand}</span>?
            </h2>
            <p className="text-base leading-relaxed text-slate-600">{t.p1}</p>
            <p className="font-bn text-sm leading-relaxed text-slate-600 bg-white rounded-2xl border border-slate-200/80 p-4 shadow-2xs">
              {t.p2}
            </p>
          </div>

          {/* Four Benefits Grid */}
          <div className="lg:col-span-7 grid gap-5 sm:grid-cols-2">
            {t.benefits.map((benefit, idx) => {
              const Icon = BENEFIT_ICONS[BENEFITS[idx].iconName];
              return (
                <div
                  key={benefit.id}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:border-[#8B5CF6]/40 hover:shadow-md"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#8B5CF6]/15 to-[#38BDF8]/15 text-[#8B5CF6]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-[#111827]">
                    {benefit.title}
                  </h3>
                  <p className="font-bn text-xs font-medium text-[#8B5CF6] mt-0.5">
                    {benefit.subTitle}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {benefit.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
