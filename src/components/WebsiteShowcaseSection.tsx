"use client";

import React from "react";
import { Globe, ExternalLink, Sparkles } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { Reveal } from "./Reveal";
import { Tilt3DCard } from "./Tilt3DCard";

interface WebsiteItem {
  id: string;
  url: string;
  displayUrl: string;
  titleEn: string;
  titleBn: string;
  descEn: string;
  descBn: string;
  tagEn: string;
  tagBn: string;
}

const WEBSITES: WebsiteItem[] = [
  {
    id: "site-blog",
    url: "https://mdabutalha-11.github.io/Blog/",
    displayUrl: "mdabutalha-11.github.io/Blog",
    titleEn: "Modern Blog Website",
    titleBn: "আধুনিক ব্লগ ওয়েবসাইট",
    descEn:
      "Clean, responsive blog layout with structured articles and modern reading experience.",
    descBn:
      "পরিচ্ছন্ন ও রেসপন্সিভ ব্লগ ডিজাইন, সাজানো আর্টিকেল ও সহজ রিডিং এক্সপেরিয়েন্স।",
    tagEn: "Blog • Web Design",
    tagBn: "ব্লগ • ওয়েব ডিজাইন",
  },
  {
    id: "site-qr",
    url: "https://mdabutalha-11.github.io/QR/",
    displayUrl: "mdabutalha-11.github.io/QR",
    titleEn: "QR Code Generator Tool",
    titleBn: "QR কোড জেনারেটর টুল",
    descEn:
      "Interactive web utility to generate and download custom QR codes instantly.",
    descBn:
      "তাৎক্ষণিকভাবে কাস্টম QR কোড তৈরি ও ডাউনলোড করার ইন্টারঅ্যাক্টিভ ওয়েব টুল।",
    tagEn: "Web App • Utility",
    tagBn: "ওয়েব অ্যাপ • টুল",
  },
  {
    id: "site-edu",
    url: "https://mdabutalha-11.github.io/Educationa-site/",
    displayUrl: "mdabutalha-11.github.io/Educationa-site",
    titleEn: "Educational Platform Site",
    titleBn: "এডুকেশনাল ওয়েবসাইট",
    descEn:
      "Responsive educational landing page designed for students, courses, and learning resources.",
    descBn:
      "শিক্ষার্থী, কোর্স এবং লার্নিং রিসোর্সের জন্য তৈরি রেসপন্সিভ এডুকেশনাল ওয়েবসাইট।",
    tagEn: "EdTech • Landing Page",
    tagBn: "এডটেক • ল্যান্ডিং পেজ",
  },
];

export function WebsiteShowcaseSection() {
  const { lang } = useLanguage();

  return (
    <section id="websites" className="py-16 sm:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center mb-12">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-3.5 py-1 text-xs font-semibold text-[#0284C7] border border-sky-100 ${
              lang === "bn" ? "font-bn" : ""
            }`}
          >
            <Globe className="h-3.5 w-3.5" />
            {lang === "bn" ? "লাইভ ওয়েবসাইট শোকেস" : "Website Projects"}
          </span>
          <h2
            className={`mt-3 text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl ${
              lang === "bn" ? "font-bn" : ""
            }`}
          >
            {lang === "bn"
              ? "আমাদের তৈরি লাইভ ওয়েবসাইটসমূহ"
              : "Live Websites Built With Modern Skills"}
          </h2>
          <p
            className={`mt-3 text-base text-slate-600 ${
              lang === "bn" ? "font-bn" : ""
            }`}
          >
            {lang === "bn"
              ? "ব্লগ, QR কোড টুল এবং এডুকেশনাল ওয়েবসাইটের লাইভ প্রিভিউ দেখুন ও ভিজিট করুন।"
              : "Explore live, responsive web projects—from a modern blog and QR generator to an educational platform."}
          </p>
        </Reveal>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {WEBSITES.map((site, idx) => (
            <Reveal key={site.id} delayMs={idx * 100}>
              <Tilt3DCard intensity={6} className="h-full rounded-3xl">
                <div className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:border-[#2563EB]/50 hover:shadow-xl hover:shadow-blue-900/10">
                {/* Browser Frame Header */}
                <div className="flex items-center gap-2 border-b border-slate-200 bg-slate-50 px-4 py-2.5">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  </div>
                  <div className="ml-2 flex-1 truncate rounded-md bg-white px-2.5 py-1 text-[11px] font-medium text-slate-500 border border-slate-200/80">
                    {site.displayUrl}
                  </div>
                </div>

                {/* Live Website Preview */}
                <div className="relative h-48 sm:h-56 w-full overflow-hidden bg-slate-100">
                  <iframe
                    src={site.url}
                    title={lang === "bn" ? site.titleBn : site.titleEn}
                    loading="lazy"
                    className="h-[200%] w-[200%] origin-top-left scale-50 border-0 pointer-events-none"
                  />
                  <a
                    href={site.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={lang === "bn" ? site.titleBn : site.titleEn}
                    className="absolute inset-0 bg-slate-900/0 transition-colors duration-200 group-hover:bg-slate-900/10"
                  />
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-lg bg-sky-50 px-2.5 py-1 text-[11px] font-semibold text-[#0284C7] ${
                        lang === "bn" ? "font-bn" : ""
                      }`}
                    >
                      <Sparkles className="h-3 w-3" />
                      {lang === "bn" ? site.tagBn : site.tagEn}
                    </span>
                    <h3
                      className={`mt-3 text-lg font-bold text-[#111827] ${
                        lang === "bn" ? "font-bn" : ""
                      }`}
                    >
                      {lang === "bn" ? site.titleBn : site.titleEn}
                    </h3>
                    <p
                      className={`mt-2 text-sm leading-relaxed text-slate-600 ${
                        lang === "bn" ? "font-bn" : ""
                      }`}
                    >
                      {lang === "bn" ? site.descBn : site.descEn}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100">
                    <a
                      href={site.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#1D4ED8] active:scale-95 ${
                        lang === "bn" ? "font-bn" : ""
                      }`}
                    >
                      {lang === "bn" ? "লাইভ সাইট দেখুন" : "Visit Live Site"}
                      <ExternalLink className="h-4 w-4 text-[#FACC15]" />
                    </a>
                  </div>
                </div>
              </div>
              </Tilt3DCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
