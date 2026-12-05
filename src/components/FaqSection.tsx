"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { UI_COPY } from "@/data/translations";

export function FaqSection() {
  const { lang } = useLanguage();
  const t = UI_COPY[lang].faq;
  const [openId, setOpenId] = useState<string | null>(t.items[0].id);

  return (
    <section id="faq" className="py-16 sm:py-24 bg-white">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block rounded-full bg-sky-50 px-3.5 py-1 text-xs font-semibold text-[#0284C7] border border-sky-100">
            {t.eyebrow}
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
            {t.title}
          </h2>
          <p className="mt-3 text-base text-slate-600">{t.subtitle}</p>
        </div>

        <div className="space-y-3">
          {t.items.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className={`rounded-2xl border transition-colors ${
                  isOpen
                    ? "border-[#8B5CF6]/40 bg-purple-50/30"
                    : "border-slate-200 bg-white hover:border-slate-300"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-transform active:scale-[0.99] cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="text-sm font-bold text-[#111827] sm:text-base">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#8B5CF6] transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-sm leading-relaxed text-slate-600">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
