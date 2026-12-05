"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, Sparkles, PlayCircle, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { UI_COPY } from "@/data/translations";
import { AiToolsStrip } from "./AiToolLogos";
import { Reveal } from "./Reveal";

interface HeroSectionProps {
  onJoinNow: () => void;
}

export function HeroSection({ onJoinNow }: HeroSectionProps) {
  const { lang } = useLanguage();
  const t = UI_COPY[lang].hero;

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-br from-white via-[#F5F3FF]/70 to-[#E0F2FE]/60 pt-12 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      {/* Subtle decorative radial glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#8B5CF6]/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-0 h-96 w-96 rounded-full bg-[#38BDF8]/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Content */}
          <Reveal className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#8B5CF6]/25 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-[#111827] shadow-sm">
              <Sparkles className="h-3.5 w-3.5 text-[#8B5CF6]" />
              <span className={lang === "bn" ? "font-bn" : ""}>{t.pill}</span>
            </div>

            <div className="space-y-3">
              <h1 className="font-bn text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl lg:text-5xl lg:leading-[1.18]">
                {t.headingPrefix}
                <span className="text-[#8B5CF6]">{t.headingHighlight}</span>
                {t.headingMid}
                <span className="bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8] bg-clip-text text-transparent">
                  {t.headingFuture}
                </span>
                {t.headingSuffix}
              </h1>
              <p
                className={`text-lg font-semibold text-slate-800 sm:text-xl ${
                  lang === "bn" ? "font-bn" : ""
                }`}
              >
                {t.subtitle}
              </p>
            </div>

            <p className="font-bn max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {t.description}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#courses"
                className={`inline-flex items-center gap-2 rounded-xl bg-[#111827] px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-slate-900/15 transition-all duration-200 hover:bg-[#1f2937] hover:-translate-y-0.5 active:scale-95 ${
                  lang === "bn" ? "font-bn" : ""
                }`}
              >
                {t.exploreBtn}
                <ArrowRight className="h-4 w-4 text-[#38BDF8]" />
              </a>
              <button
                type="button"
                onClick={onJoinNow}
                className={`inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-[#8B5CF6]/25 transition-all duration-200 hover:opacity-95 hover:-translate-y-0.5 active:scale-95 cursor-pointer ${
                  lang === "bn" ? "font-bn" : ""
                }`}
              >
                <PlayCircle className="h-4 w-4" />
                {t.joinBtn}
              </button>
            </div>

            <div
              className={`flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs font-medium text-slate-600 sm:text-sm ${
                lang === "bn" ? "font-bn" : ""
              }`}
            >
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#8B5CF6]" />
                {t.trust1}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#38BDF8]" />
                {t.trust2}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#8B5CF6]" />
                {t.trust3}
              </span>
            </div>

            {/* Real AI Tool Logos with Hover Animation */}
            <AiToolsStrip />
          </Reveal>

          {/* Right Visual Illustration */}
          <Reveal className="lg:col-span-6" delayMs={150}>
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              <div className="group relative overflow-hidden rounded-3xl border border-white/80 bg-white/80 p-3 shadow-2xl shadow-[#8B5CF6]/10 backdrop-blur-sm transition-transform duration-500 hover:scale-[1.01]">
                <Image
                  src="/images/hero-illustration.jpg"
                  alt="Bangladeshi student creating AI-powered videos and digital content on a laptop"
                  width={1200}
                  height={900}
                  priority
                  className="h-auto w-full rounded-2xl object-cover"
                />
              </div>

              {/* Floating Pill 1 */}
              <div className="animate-float-slow hidden sm:flex items-center gap-2.5 absolute -bottom-4 left-6 rounded-2xl border border-slate-100 bg-white px-4 py-2.5 shadow-lg shadow-slate-900/5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#8B5CF6]/10 text-[#8B5CF6]">
                  <Sparkles className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-bold text-[#111827]">{t.badge1Title}</p>
                  <p className={`text-[11px] text-slate-500 ${lang === "bn" ? "font-bn" : ""}`}>
                    {t.badge1Sub}
                  </p>
                </div>
              </div>

              {/* Floating Pill 2 */}
              <div className="animate-float-delayed hidden sm:flex items-center gap-2.5 absolute -top-4 right-6 rounded-2xl border border-slate-100 bg-white px-4 py-2.5 shadow-lg shadow-slate-900/5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#38BDF8] animate-pulse" />
                <div>
                  <p className={`text-xs font-bold text-[#111827] ${lang === "bn" ? "font-bn" : ""}`}>
                    {t.badge2Title}
                  </p>
                  <p className={`text-[11px] text-slate-500 ${lang === "bn" ? "font-bn" : ""}`}>
                    {t.badge2Sub}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
