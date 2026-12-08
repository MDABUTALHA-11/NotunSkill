"use client";

import React from "react";
import { Bot, Video, Code2, Briefcase } from "lucide-react";
import { COURSE_CATEGORIES } from "@/data/siteData";
import { useLanguage } from "@/context/LanguageContext";
import { UI_COPY } from "@/data/translations";
import { Reveal } from "./Reveal";
import { Tilt3DCard } from "./Tilt3DCard";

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
            const cardThemes = [
              { bg: "bg-blue-50", text: "text-[#2563EB]", border: "hover:border-blue-300" },
              { bg: "bg-emerald-50", text: "text-[#10B981]", border: "hover:border-emerald-300" },
              { bg: "bg-yellow-50", text: "text-[#CA8A04]", border: "hover:border-yellow-300" },
              { bg: "bg-sky-50", text: "text-[#0EA5E9]", border: "hover:border-sky-300" },
            ];
            const theme = cardThemes[idx % cardThemes.length];
            return (
              <Tilt3DCard key={item.id} intensity={7} className="rounded-2xl">
                <div
                  className={`group relative flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-200 hover:shadow-xl hover:shadow-slate-900/5 ${theme.border}`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-2xl ${theme.bg} ${theme.text} transition-transform duration-200 group-hover:scale-105`}
                      >
                        <Icon className="h-6 w-6" />
                      </div>
                      <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600">
                        {item.badge}
                      </span>
                    </div>

                    <h3 className="mt-5 text-lg font-bold text-[#0F172A]">
                      {item.title}
                    </h3>
                    <p className={`font-bn text-xs font-medium mt-0.5 ${theme.text}`}>
                      {item.subTitle}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100">
                    <a
                      href="#courses"
                      className="text-xs font-semibold text-[#0F172A] group-hover:text-[#2563EB] transition-colors"
                    >
                      {t.exploreTrack}
                    </a>
                  </div>
                </div>
              </Tilt3DCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
