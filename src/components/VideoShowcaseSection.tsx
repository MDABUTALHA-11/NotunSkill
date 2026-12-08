"use client";

import React from "react";
import { Film, Sparkles, ExternalLink } from "lucide-react";
import { YoutubeIcon } from "./SocialIcons";
import { useLanguage } from "@/context/LanguageContext";
import { Reveal } from "./Reveal";

interface LocalVideoItem {
  id: string;
  src: string;
  titleEn: string;
  titleBn: string;
  descEn: string;
  descBn: string;
  tagEn: string;
  tagBn: string;
}

interface YouTubeShortItem {
  id: string;
  videoId: string;
  url: string;
  titleEn: string;
  titleBn: string;
  descEn: string;
  descBn: string;
  tagEn: string;
  tagBn: string;
}

const LOCAL_VIDEOS: LocalVideoItem[] = [
  {
    id: "lut-story",
    src: "/videos/Lut_Story_Subtitled_Music_SFX.mp4",
    titleEn: "AI Storytelling, Music & SFX Edit",
    titleBn: "AI স্টোরিটেলিং, মিউজিক ও SFX এডিট",
    descEn:
      "Color-graded storytelling edit with synced subtitles, background music, and sound effects.",
    descBn:
      "সিঙ্ক করা সাবটাইটেল, ব্যাকগ্রাউন্ড মিউজিক ও সাউন্ড ইফেক্টসহ কালার-গ্রেডেড স্টোরিটেলিং ভিডিও।",
    tagEn: "Subtitles • Music • SFX",
    tagBn: "সাবটাইটেল • মিউজিক • SFX",
  },
  {
    id: "spacex-booster",
    src: "/videos/SpaceX_Booster_Catch_Subtitled.mp4",
    titleEn: "SpaceX Booster Catch — Subtitled Reel",
    titleBn: "SpaceX বুস্টার ক্যাচ — সাবটাইটেল রিল",
    descEn:
      "High-retention short-form explainer edit with dynamic captions and crisp pacing.",
    descBn:
      "ডায়নামিক ক্যাপশন এবং হাই-রিটেনশন পেসিংসহ শর্ট-ফর্ম এক্সপ্লেইনার ভিডিও এডিট।",
    tagEn: "Reels • Captions • Pacing",
    tagBn: "রিলস • ক্যাপশন • পেসিং",
  },
  {
    id: "ai-sample",
    src: "/videos/202612051002.mp4",
    titleEn: "AI Content Production Demo",
    titleBn: "AI কনটেন্ট প্রোডাকশন ডেমো",
    descEn:
      "Practical AI-assisted video creation workflow you will learn to build step-by-step.",
    descBn:
      "ধাপে ধাপে শেখার জন্য তৈরি প্র্যাকটিক্যাল AI ভিডিও প্রোডাকশন ওয়ার্কফ্লো ডেমো।",
    tagEn: "AI Video • Workflow",
    tagBn: "AI ভিডিও • ওয়ার্কফ্লো",
  },
];

const YOUTUBE_SHORTS: YouTubeShortItem[] = [
  {
    id: "yt-short-1",
    videoId: "0tQDJYjQwdQ",
    url: "https://youtube.com/shorts/0tQDJYjQwdQ",
    titleEn: "YouTube Shorts Showcase #1",
    titleBn: "YouTube Shorts শোকেস #১",
    descEn: "Short-form vertical video crafted with AI scripting & editing.",
    descBn: "AI স্ক্রিপ্টিং ও এডিটিংয়ে তৈরি শর্ট-ফর্ম ভার্টিক্যাল ভিডিও।",
    tagEn: "YouTube Shorts",
    tagBn: "YouTube Shorts",
  },
  {
    id: "yt-short-2",
    videoId: "IH-6CSlAlPc",
    url: "https://youtube.com/shorts/IH-6CSlAlPc",
    titleEn: "YouTube Shorts Showcase #2",
    titleBn: "YouTube Shorts শোকেস #২",
    descEn: "Engaging hooks, clean cuts, and mobile-first vertical framing.",
    descBn: "আকর্ষণীয় হুক, স্মুথ কাট এবং মোবাইল-ফার্স্ট ভার্টিক্যাল ফ্রেমিং।",
    tagEn: "YouTube Shorts",
    tagBn: "YouTube Shorts",
  },
  {
    id: "yt-short-3",
    videoId: "70gb3ONbfEY",
    url: "https://youtube.com/shorts/70gb3ONbfEY",
    titleEn: "YouTube Shorts Showcase #3",
    titleBn: "YouTube Shorts শোকেস #৩",
    descEn: "Story-driven short video built for high retention & reach.",
    descBn: "হাই রিটেনশন ও রিচের জন্য তৈরি স্টোরি-ড্রিভেন শর্ট ভিডিও।",
    tagEn: "YouTube Shorts",
    tagBn: "YouTube Shorts",
  },
];

export function VideoShowcaseSection() {
  const { lang } = useLanguage();

  return (
    <section
      id="videos"
      className="py-16 sm:py-24 bg-gradient-to-b from-white to-slate-50/80"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center mb-12">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-semibold text-[#16A34A] border border-emerald-200 ${
              lang === "bn" ? "font-bn" : ""
            }`}
          >
            <Film className="h-3.5 w-3.5" />
            {lang === "bn" ? "ভিডিও প্রজেক্ট শোকেস" : "Video Showcase"}
          </span>
          <h2
            className={`mt-3 text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl ${
              lang === "bn" ? "font-bn" : ""
            }`}
          >
            {lang === "bn"
              ? "ভিডিও এডিটিং ও AI প্রোডাকশন স্যাম্পল"
              : "Watch Our Video Production Samples"}
          </h2>
          <p
            className={`mt-3 text-base text-slate-600 ${
              lang === "bn" ? "font-bn" : ""
            }`}
          >
            {lang === "bn"
              ? "কোর্সে শেখা স্ক্রিপ্টরাইটিং, সাবটাইটেল, মিউজিক ও AI ভিডিও এডিটিংয়ের বাস্তব উদাহরণ দেখুন।"
              : "See real examples of subtitled storytelling, pacing, music, SFX, and YouTube Shorts."}
          </p>
        </Reveal>

        {/* Local MP4 Videos */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {LOCAL_VIDEOS.map((video, idx) => (
            <Reveal key={video.id} delayMs={idx * 100}>
              <div className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#8B5CF6]/40 hover:shadow-xl hover:shadow-slate-900/5">
                <div className="relative aspect-video w-full bg-[#111827]">
                  <video
                    src={video.src}
                    controls
                    preload="metadata"
                    playsInline
                    className="h-full w-full object-contain"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-lg bg-purple-50 px-2.5 py-1 text-[11px] font-semibold text-[#8B5CF6] ${
                        lang === "bn" ? "font-bn" : ""
                      }`}
                    >
                      <Sparkles className="h-3 w-3" />
                      {lang === "bn" ? video.tagBn : video.tagEn}
                    </span>
                    <h3
                      className={`mt-3 text-lg font-bold text-[#111827] ${
                        lang === "bn" ? "font-bn" : ""
                      }`}
                    >
                      {lang === "bn" ? video.titleBn : video.titleEn}
                    </h3>
                    <p
                      className={`mt-2 text-sm leading-relaxed text-slate-600 ${
                        lang === "bn" ? "font-bn" : ""
                      }`}
                    >
                      {lang === "bn" ? video.descBn : video.descEn}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* YouTube Shorts Row */}
        <Reveal className="mt-16 mb-8 flex flex-col items-center text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-3.5 py-1 text-xs font-semibold text-red-600 border border-red-100">
            <YoutubeIcon className="h-3.5 w-3.5" />
            YouTube Shorts
          </span>
          <h3
            className={`mt-3 text-2xl font-bold tracking-tight text-[#111827] sm:text-3xl ${
              lang === "bn" ? "font-bn" : ""
            }`}
          >
            {lang === "bn"
              ? "আমাদের YouTube Shorts কালেকশন"
              : "Featured YouTube Shorts"}
          </h3>
        </Reveal>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {YOUTUBE_SHORTS.map((short, idx) => (
            <Reveal key={short.id} delayMs={idx * 100}>
              <div className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-red-300 hover:shadow-xl hover:shadow-slate-900/5">
                <div className="relative mx-auto w-full aspect-[9/16] max-h-[380px] sm:max-h-[460px] bg-[#111827]">
                  <iframe
                    src={`https://www.youtube.com/embed/${short.videoId}`}
                    title={lang === "bn" ? short.titleBn : short.titleEn}
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="h-full w-full border-0"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-lg bg-red-50 px-2.5 py-1 text-[11px] font-semibold text-red-600">
                        <YoutubeIcon className="h-3 w-3" />
                        {lang === "bn" ? short.tagBn : short.tagEn}
                      </span>
                      <a
                        href={short.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-[#111827] transition-colors"
                      >
                        {lang === "bn" ? "YouTube-এ দেখুন" : "Open"}
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                    <h4
                      className={`mt-3 text-base font-bold text-[#111827] ${
                        lang === "bn" ? "font-bn" : ""
                      }`}
                    >
                      {lang === "bn" ? short.titleBn : short.titleEn}
                    </h4>
                    <p
                      className={`mt-1.5 text-sm leading-relaxed text-slate-600 ${
                        lang === "bn" ? "font-bn" : ""
                      }`}
                    >
                      {lang === "bn" ? short.descBn : short.descEn}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
