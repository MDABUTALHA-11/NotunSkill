"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  Sparkles,
  BookOpen,
  Clock,
  Globe2,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  FileText,
  Download,
  MessageCircle,
} from "lucide-react";
import { BRAND, FEATURED_COURSE } from "@/data/siteData";
import { useLanguage } from "@/context/LanguageContext";
import { UI_COPY } from "@/data/translations";
import { Reveal } from "./Reveal";

interface FeaturedCourseSectionProps {
  onEnroll: (tierName?: string) => void;
}

export function FeaturedCourseSection({ onEnroll }: FeaturedCourseSectionProps) {
  const [showDetails, setShowDetails] = useState(true);
  const { lang } = useLanguage();
  const t = UI_COPY[lang].featured;

  return (
    <section id="courses" className="py-16 sm:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <Reveal className="mx-auto max-w-2xl text-center mb-12">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-semibold text-[#059669] border border-emerald-200 ${
              lang === "bn" ? "font-bn" : ""
            }`}
          >
            <Sparkles className="h-3.5 w-3.5 text-[#10B981]" />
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

        {/* Featured Course Card */}
        <Reveal delayMs={100}>
          <div className="overflow-hidden rounded-3xl border border-blue-100 bg-white shadow-xl shadow-blue-900/5">
            <div className="grid lg:grid-cols-12">
              {/* Left Overview */}
              <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between bg-gradient-to-br from-white via-sky-50/70 to-amber-50/50 text-black border-b lg:border-b-0 lg:border-r border-slate-200">
                <div>
                  <span className="inline-block rounded-full bg-amber-100 border border-amber-300 px-3 py-1 text-xs font-semibold text-black">
                    {FEATURED_COURSE.badge}
                  </span>
                  <h3 className="mt-4 text-2xl font-bold text-black sm:text-3xl lg:text-4xl">
                    {t.courseTitle}
                  </h3>
                  <p className="mt-2 text-sm font-semibold text-[#0284C7] sm:text-base">
                    {t.courseSubtitle}
                  </p>
                  <p
                    className={`mt-4 text-sm leading-relaxed text-neutral-800 sm:text-base ${
                      lang === "bn" ? "font-bn" : ""
                    }`}
                  >
                    {t.courseDesc}
                  </p>

                  <div
                    className={`mt-6 flex flex-wrap gap-3 text-xs font-medium text-black ${
                      lang === "bn" ? "font-bn" : ""
                    }`}
                  >
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5">
                      <Clock className="h-3.5 w-3.5 text-[#F59E0B]" />
                      {t.duration}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5">
                      <Globe2 className="h-3.5 w-3.5 text-[#16A34A]" />
                      {t.language}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5">
                      <BookOpen className="h-3.5 w-3.5 text-[#0284C7]" />
                      {t.level}
                    </span>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setShowDetails((prev) => !prev)}
                    className={`inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-black transition-all duration-200 hover:bg-slate-50 active:scale-95 cursor-pointer ${
                      lang === "bn" ? "font-bn" : ""
                    }`}
                  >
                    {t.viewDetails}
                    {showDetails ? (
                      <ChevronUp className="h-4 w-4 text-[#0284C7]" />
                    ) : (
                      <ChevronDown className="h-4 w-4 text-[#0284C7]" />
                    )}
                  </button>
                  <a
                    href="#pricing"
                    className={`inline-flex items-center gap-2 rounded-xl bg-[#FACC15] px-5 py-3 text-sm font-bold text-black transition-all duration-200 hover:bg-[#EAB308] active:scale-95 ${
                      lang === "bn" ? "font-bn" : ""
                    }`}
                  >
                    {t.seePricing}
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </div>

              {/* Right Features Grid */}
              <div className="lg:col-span-5 p-6 sm:p-10 bg-slate-50/70">
                <h4
                  className={`text-sm font-bold uppercase tracking-wider text-slate-500 ${
                    lang === "bn" ? "font-bn" : ""
                  }`}
                >
                  {t.whatYouLearn}
                </h4>
                <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
                  {t.features.map((feature) => (
                    <li
                      key={feature}
                      className={`flex items-center gap-3 rounded-xl border border-slate-200/70 bg-white px-3.5 py-2.5 text-sm font-medium text-[#0F172A] shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#10B981]/50 ${
                        lang === "bn" ? "font-bn" : ""
                      }`}
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#10B981]" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Expandable Course Details / Syllabus Section */}
            {showDetails && (
              <div
                id="course-details"
                className="border-t border-slate-200 bg-white p-6 sm:p-10"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                  <div>
                    <h4
                      className={`text-xl font-bold text-[#111827] ${
                        lang === "bn" ? "font-bn" : ""
                      }`}
                    >
                      {t.detailsHeading}
                    </h4>
                    <p
                      className={`text-sm text-slate-600 mt-1 ${
                        lang === "bn" ? "font-bn" : ""
                      }`}
                    >
                      {t.detailsSub}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onEnroll("Professional")}
                    className={`inline-flex items-center justify-center gap-2 rounded-xl bg-[#111827] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#1f2937] active:scale-95 cursor-pointer ${
                      lang === "bn" ? "font-bn" : ""
                    }`}
                  >
                    {t.enrollBatch}
                    <ArrowRight className="h-4 w-4 text-[#38BDF8]" />
                  </button>
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                  {t.curriculum.map((mod) => (
                    <div
                      key={mod.week}
                      className="rounded-2xl border border-slate-200 bg-slate-50/60 p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8B5CF6]/40 hover:shadow-md"
                    >
                      <span
                        className={`inline-block rounded-lg bg-[#8B5CF6]/10 px-2.5 py-1 text-xs font-bold text-[#8B5CF6] ${
                          lang === "bn" ? "font-bn" : ""
                        }`}
                      >
                        {mod.week}
                      </span>
                      <h5
                        className={`mt-2.5 text-base font-bold text-[#111827] ${
                          lang === "bn" ? "font-bn" : ""
                        }`}
                      >
                        {mod.title}
                      </h5>
                      <ul className="mt-3 space-y-2">
                        {mod.topics.map((topic) => (
                          <li
                            key={topic}
                            className={`flex items-start gap-2 text-sm text-slate-600 ${
                              lang === "bn" ? "font-bn" : ""
                            }`}
                          >
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#38BDF8]" />
                            <span>{topic}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="border-t border-slate-200 bg-slate-50/60 p-6 sm:p-10">
              <div className="mb-6">
                <h4
                  className={`text-xl font-bold text-[#111827] ${
                    lang === "bn" ? "font-bn" : ""
                  }`}
                >
                  {t.resourcesHeading}
                </h4>
                <p
                  className={`mt-1 text-sm text-slate-600 ${
                    lang === "bn" ? "font-bn" : ""
                  }`}
                >
                  {t.resourcesSub}
                </p>
              </div>

              <div className="grid gap-6 lg:grid-cols-2">
                <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
                  <h5
                    className={`mb-4 text-base font-bold text-[#111827] ${
                      lang === "bn" ? "font-bn" : ""
                    }`}
                  >
                    {t.videoHeading}
                  </h5>
                  <div className="aspect-video overflow-hidden rounded-xl bg-[#111827]">
                    <video
                      src="/videos/course-offer-enhanced.mp4"
                      controls
                      preload="metadata"
                      playsInline
                      aria-label={t.videoHeading}
                      className="h-full w-full object-contain"
                    >
                      {t.videoHeading}
                    </video>
                  </div>
                </section>

                <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                    <h5
                      className={`flex items-center gap-2 text-base font-bold text-[#111827] ${
                        lang === "bn" ? "font-bn" : ""
                      }`}
                    >
                      <FileText className="h-5 w-5 shrink-0 text-[#0284C7]" />
                      {t.planHeading}
                    </h5>
                    <a
                      href="/course/one-week-claude-gemini-ai-course-plan.pdf"
                      download
                      className={`inline-flex items-center gap-2 rounded-lg bg-[#0284C7] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#0369A1] ${
                        lang === "bn" ? "font-bn" : ""
                      }`}
                    >
                      {t.downloadPlan}
                      <Download className="h-4 w-4" />
                    </a>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-amber-200 bg-amber-50 p-4">
                    <div>
                      <span
                        className={`inline-flex rounded-full bg-amber-200 px-2.5 py-1 text-xs font-bold uppercase tracking-wide text-amber-900 ${
                          lang === "bn" ? "font-bn" : ""
                        }`}
                      >
                        {t.offerLabel}
                      </span>
                      <p
                        className={`mt-2 text-lg font-extrabold text-[#111827] ${
                          lang === "bn" ? "font-bn" : ""
                        }`}
                      >
                        {t.offerPrice}
                      </p>
                    </div>
                    <a
                      href={`https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
                        `Hi NotunSkill! I want to enroll in ${t.planHeading} (${t.offerPrice}).`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-2 rounded-lg bg-[#FACC15] px-4 py-2.5 text-sm font-bold text-[#111827] transition-colors hover:bg-[#EAB308] ${
                        lang === "bn" ? "font-bn" : ""
                      }`}
                    >
                      {t.enrollNow}
                      <MessageCircle className="h-4 w-4" />
                    </a>
                  </div>
                </section>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
