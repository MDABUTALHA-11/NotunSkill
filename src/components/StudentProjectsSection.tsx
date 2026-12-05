"use client";

import React from "react";
import Image from "next/image";
import { Wand2, Globe, CheckCircle2 } from "lucide-react";
import { YoutubeIcon, InstagramIcon } from "./SocialIcons";
import { STUDENT_PROJECTS, type StudentProject } from "@/data/siteData";
import { useLanguage } from "@/context/LanguageContext";
import { UI_COPY } from "@/data/translations";

const CATEGORY_ICON: Record<
  StudentProject["category"],
  React.ComponentType<{ className?: string }>
> = {
  "YouTube Videos": YoutubeIcon,
  "Instagram Reels": InstagramIcon,
  "AI-Generated Content": Wand2,
  "Websites & Digital": Globe,
};

export function StudentProjectsSection() {
  const { lang } = useLanguage();
  const t = UI_COPY[lang].projects;

  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-sky-50 px-3.5 py-1 text-xs font-semibold text-[#0284C7] border border-sky-100">
              {t.eyebrow}
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
              {t.title}
            </h2>
            <p className="mt-3 text-base text-slate-600">{t.subtitle}</p>
          </div>
          <span className="inline-flex w-fit items-center gap-1.5 rounded-xl border border-purple-200 bg-purple-50 px-3.5 py-1.5 text-xs font-semibold text-[#8B5CF6]">
            <CheckCircle2 className="h-3.5 w-3.5" />
            {t.note}
          </span>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {t.items.map((item, idx) => {
            const meta = STUDENT_PROJECTS[idx];
            const Icon = CATEGORY_ICON[meta.category];
            return (
              <div
                key={item.id}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-900/5"
              >
                {/* Visual Preview Header */}
                <div className="relative flex h-44 flex-col justify-between overflow-hidden bg-slate-900 p-4 text-white">
                  <Image
                    src={meta.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-slate-950/25" />
                  <div className="relative z-10 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-950/70 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-xs border border-white/15">
                      <Icon className="h-3.5 w-3.5 text-[#38BDF8]" />
                      {item.category}
                    </span>
                  </div>
                  <div className="relative z-10">
                    <p className="text-[11px] font-medium text-slate-300">
                      {meta.studentName}
                    </p>
                    <p className="text-xs font-semibold text-[#38BDF8]">
                      {item.metricLabel}
                    </p>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5">
                  <h3 className="text-base font-bold text-[#111827]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {meta.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
