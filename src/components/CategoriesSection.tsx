"use client";

import React from "react";
import { Bot, Video, Code2, Briefcase } from "lucide-react";
import { COURSE_CATEGORIES } from "@/data/siteData";
import { useLanguage } from "@/context/LanguageContext";
import { UI_COPY } from "@/data/translations";
import { Reveal } from "./Reveal";

const ICON_MAP = {
  bot: Bot,
  video: Video,
  code: Code2,
  briefcase: Briefcase,
};

export function CategoriesSection() {
  const { lang } = useLanguage();
  const t = UI_COPY[lang].categories;

  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center mb-12">
          <span className="inline-block rounded-full bg-purple-50 px-3.5 py-1 text-xs font-semibold text-[#8B5CF6] border border-purple-100">
            {t.eyebrow}
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
            {t.title}
          </h2>
          <p className="mt-3 text-base text-slate-600">{t.subtitle}</p>
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {t.items.map((item, idx) => {
            const meta = COURSE_CATEGORIES[idx];
            const Icon = ICON_MAP[meta.iconName];
            return (
              <div
                key={item.id}
                className="group relative flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#8B5CF6]/40 hover:shadow-xl hover:shadow-slate-900/5"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl ${meta.bgTint} ${meta.accentColor} transition-transform duration-200 group-hover:scale-105`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-[#111827]">
                    {item.title}
                  </h3>
                  <p className="font-bn text-xs font-medium text-[#8B5CF6] mt-0.5">
                    {item.subTitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100">
                  <a
                    href="#courses"
                    className="text-xs font-semibold text-[#111827] group-hover:text-[#8B5CF6] transition-colors"
                  >
                    {t.exploreTrack}
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
