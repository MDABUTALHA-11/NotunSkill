"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, Sparkles, PlayCircle, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { UI_COPY } from "@/data/translations";
import { AiToolsStrip } from "./AiToolLogos";
import { Reveal } from "./Reveal";
import { Tilt3DCard } from "./Tilt3DCard";

interface HeroSectionProps {
  onJoinNow: () => void;
}

export function HeroSection({ onJoinNow }: HeroSectionProps) {
  const { lang } = useLanguage();
  const t = UI_COPY[lang].hero;

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-ns-flow pt-8 pb-14 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28 text-white"
    >
      {/* Flowing nebula image backdrop blended softly */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35 mix-blend-screen"
      >
        <Image
          src="/images/hero-flow-bg.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* Animated aurora flow glows */}
      <div
        aria-hidden="true"
        className="animate-aurora-flow pointer-events-none absolute -top-28 -left-24 h-96 w-96 rounded-full bg-[#0EA5E9]/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="animate-aurora-flow pointer-events-none absolute top-1/3 right-1/4 h-80 w-80 rounded-full bg-[#C026D3]/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="animate-aurora-flow pointer-events-none absolute -bottom-24 right-0 h-96 w-96 rounded-full bg-[#F97316]/25 blur-3xl"
      />

      {/* Smooth bottom transition wave into white page sections */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white via-white/40 to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Content */}
          <Reveal className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-[#FEF08A] backdrop-blur-md shadow-sm">
              <Sparkles className="h-3.5 w-3.5 text-[#FACC15]" />
              <span className={lang === "bn" ? "font-bn" : ""}>{t.pill}</span>
            </div>

            <div className="space-y-3">
              <h1 className="font-bn text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-[1.18]">
                {t.headingPrefix}
                <span className="text-[#38BDF8]">{t.headingHighlight}</span>
                {t.headingMid}
                <span className="bg-gradient-to-r from-[#38BDF8] via-[#C084FC] to-[#FACC15] bg-clip-text text-transparent">
                  {t.headingFuture}
                </span>
                {t.headingSuffix}
              </h1>
              <p
                className={`text-lg font-semibold text-slate-100 sm:text-xl ${
                  lang === "bn" ? "font-bn" : ""
                }`}
              >
                {t.subtitle}
              </p>
            </div>

            <p className="font-bn max-w-xl text-base leading-relaxed text-slate-200/90 sm:text-lg">
              {t.description}
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-2">
              <a
                href="#courses"
                className={`inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0EA5E9] to-[#7C3AED] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-sky-500/25 transition-all duration-200 hover:opacity-95 hover:-translate-y-0.5 active:scale-95 ${
                  lang === "bn" ? "font-bn" : ""
                }`}
              >
                {t.exploreBtn}
                <ArrowRight className="h-4 w-4 text-[#FACC15]" />
              </a>
              <button
                type="button"
                onClick={onJoinNow}
                className={`inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#F97316] to-[#FACC15] px-6 py-3.5 text-sm font-bold text-[#0F172A] shadow-lg shadow-orange-500/25 transition-all duration-200 hover:opacity-95 hover:-translate-y-0.5 active:scale-95 cursor-pointer ${
                  lang === "bn" ? "font-bn" : ""
                }`}
              >
                <PlayCircle className="h-4 w-4 text-[#0F172A]" />
                {t.joinBtn}
              </button>
            </div>

            <div
              className={`flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs font-medium text-slate-200 sm:text-sm ${
                lang === "bn" ? "font-bn" : ""
              }`}
            >
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#38BDF8]" />
                {t.trust1}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#C084FC]" />
                {t.trust2}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#FACC15]" />
                {t.trust3}
              </span>
            </div>

            {/* Real AI Tool Logos with 3D Hover Animation */}
            <AiToolsStrip dark />
          </Reveal>

          {/* Right 3D Visual Illustration */}
          <Reveal className="lg:col-span-6" delayMs={150}>
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              <Tilt3DCard intensity={7} className="rounded-3xl">
                <div className="relative overflow-hidden rounded-3xl border border-white/20 bg-white/10 p-3 shadow-2xl shadow-black/40 backdrop-blur-md">
                  <Image
                    src="/images/hero-illustration.jpg"
                    alt="Bangladeshi student creating AI-powered videos and digital content on a laptop"
                    width={1200}
                    height={900}
                    priority
                    className="h-auto w-full rounded-2xl object-cover"
                  />
                </div>
              </Tilt3DCard>

              {/* Floating Pill 1 */}
              <div className="animate-float-slow hidden sm:flex items-center gap-2.5 absolute -bottom-4 left-6 z-30 rounded-2xl border border-white/20 bg-[#0F172A]/90 px-4 py-2.5 shadow-xl shadow-black/30 backdrop-blur-md">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0EA5E9]/20 text-[#38BDF8]">
                  <Sparkles className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-bold text-white">{t.badge1Title}</p>
                  <p className={`text-[11px] text-slate-300 ${lang === "bn" ? "font-bn" : ""}`}>
                    {t.badge1Sub}
                  </p>
                </div>
              </div>

              {/* Floating Pill 2 */}
              <div className="animate-float-delayed hidden sm:flex items-center gap-2.5 absolute -top-4 right-6 z-30 rounded-2xl border border-[#FACC15]/40 bg-[#0F172A]/90 px-4 py-2.5 shadow-xl shadow-black/30 backdrop-blur-md">
                <span className="h-2.5 w-2.5 rounded-full bg-[#FACC15] animate-pulse" />
                <div>
                  <p className={`text-xs font-bold text-white ${lang === "bn" ? "font-bn" : ""}`}>
                    {t.badge2Title}
                  </p>
                  <p className={`text-[11px] font-semibold text-[#FACC15] ${lang === "bn" ? "font-bn" : ""}`}>
                    {t.badge2Sub}
                  </p>
                </div>
              </div>

              {/* Compact Mobile Badge */}
              <div className="mt-3 flex sm:hidden items-center justify-between rounded-2xl border border-white/15 bg-[#0F172A]/85 px-4 py-2.5 backdrop-blur-md">
                <span className={`text-xs font-bold text-white ${lang === "bn" ? "font-bn" : ""}`}>
                  {t.badge2Title}
                </span>
                <span className={`text-xs font-bold text-[#FACC15] ${lang === "bn" ? "font-bn" : ""}`}>
                  {t.badge2Sub}
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
