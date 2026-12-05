"use client";

import React from "react";
import { Quote, Star } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { UI_COPY } from "@/data/translations";

export function TestimonialsSection() {
  const { lang } = useLanguage();
  const t = UI_COPY[lang].testimonials;

  return (
    <section className="py-16 sm:py-24 bg-slate-50/70">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-12">
          <span className="inline-block rounded-full bg-purple-50 px-3.5 py-1 text-xs font-semibold text-[#8B5CF6] border border-purple-100">
            {t.eyebrow}
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
            {t.title}
          </h2>
          <p className="mt-3 text-sm text-slate-600">{t.subtitle}</p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {t.items.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-amber-400">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star key={idx} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-emerald-700">
                    {item.badge}
                  </span>
                </div>

                <Quote className="mt-4 h-6 w-6 text-[#8B5CF6]/30" />
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="mt-6 border-t border-slate-100 pt-4">
                <p className="text-sm font-bold text-[#111827]">{item.name}</p>
                <p className="text-xs text-slate-500">{item.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
