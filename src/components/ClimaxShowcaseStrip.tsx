"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import {
  Sparkles,
  X,
  Palette,
  Film,
  Zap,
  Brush,
  Layers,
  PenTool,
  Eye,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface ClimaxSlide {
  id: string;
  src: string;
  alt: string;
  tagEn: string;
  tagBn: string;
  titleEn: string;
  titleBn: string;
  descEn: string;
  descBn: string;
}

type StyleVariantId =
  | "cinema"
  | "comic"
  | "gif"
  | "painting"
  | "cyberpunk"
  | "sketch";

interface StyleVariant {
  id: StyleVariantId;
  labelEn: string;
  labelBn: string;
  badgeEn: string;
  badgeBn: string;
  icon: React.ComponentType<{ className?: string }>;
  descEn: string;
  descBn: string;
}

const STYLE_VARIANTS: StyleVariant[] = [
  {
    id: "cinema",
    labelEn: "Cinema Original",
    labelBn: "সিনেমা অরিজিনাল",
    badgeEn: "4K Studio",
    badgeBn: "4K স্টুডিও",
    icon: Film,
    descEn: "Crisp cinematic lighting and natural studio depth.",
    descBn: "প্রাকৃতিক স্টুডিও ডেপথ ও সিনেমাটিক লাইটিং।",
  },
  {
    id: "comic",
    labelEn: "Comic Style",
    labelBn: "কমিক স্টাইল",
    badgeEn: "Halftone Ink",
    badgeBn: "হ্যালফটোন ইংক",
    icon: Zap,
    descEn: "Bold graphic-novel outlines, punchy contrast & halftone dots.",
    descBn: "বোল্ড গ্রাফিক-নভেল আউটলাইন ও হ্যালফটোন ডট ইফেক্ট।",
  },
  {
    id: "gif",
    labelEn: "Animation GIF",
    labelBn: "অ্যানিমেশন GIF",
    badgeEn: "LIVE GIF",
    badgeBn: "লাইভ GIF",
    icon: Layers,
    descEn: "Looping frame-by-frame kinetic motion ready for Reels & social.",
    descBn: "রিলস ও সোশ্যাল মিডিয়ার জন্য লুপিং মোশন GIF প্রিভিউ।",
  },
  {
    id: "painting",
    labelEn: "Digital Painting",
    labelBn: "ডিজিটাল পেইন্টিং",
    badgeEn: "Brush & Oil",
    badgeBn: "ব্রাশ আর্ট",
    icon: Brush,
    descEn: "Rich painterly brushwork with warm color-graded textures.",
    descBn: "রঙিন ব্রাশস্ট্রোক ও অয়েল-পেইন্টিং টেক্সচার।",
  },
  {
    id: "cyberpunk",
    labelEn: "Cyberpunk Neon",
    labelBn: "সাইবারপাঙ্ক নিয়ন",
    badgeEn: "Neon Glow",
    badgeBn: "নিয়ন গ্লো",
    icon: Palette,
    descEn: "High-energy violet & electric cyan futuristic grade.",
    descBn: "ভাইব্রেটিং ভায়োলেট ও সায়ান ফিউচারিস্টিক কালার।",
  },
  {
    id: "sketch",
    labelEn: "Sketch Art",
    labelBn: "স্কেচ আর্ট",
    badgeEn: "Ink & Pencil",
    badgeBn: "পেন্সিল স্কেচ",
    icon: PenTool,
    descEn: "Hand-drawn monochrome storyboard & concept art look.",
    descBn: "হাতে আঁকা স্টোরিবোর্ড ও কনসেপ্ট আর্ট লুক।",
  },
];

const INITIAL_SLIDES: ClimaxSlide[] = [
  {
    id: "climax-1",
    src: "/images/climax-1.jpg",
    alt: "Bangladeshi creator editing AI-generated video on an ultrawide studio monitor",
    tagEn: "AI Video Studio",
    tagBn: "AI ভিডিও স্টুডিও",
    titleEn: "Cinematic AI Editing",
    titleBn: "সিনেমাটিক AI এডিটিং",
    descEn: "Turn raw scripts into cinema-grade YouTube & Reels visuals.",
    descBn: "সাধারণ স্ক্রিপ্ট থেকে সিনেমা-গ্রেড YouTube ও Reels তৈরি করুন।",
  },
  {
    id: "climax-2",
    src: "/images/climax-2.jpg",
    alt: "Holographic AI neural prompt workflow floating over a sleek dark laptop",
    tagEn: "Prompt Engineering",
    tagBn: "প্রম্পট ইঞ্জিনিয়ারিং",
    titleEn: "ChatGPT, Claude & Gemini",
    titleBn: "ChatGPT, Claude ও Gemini",
    descEn: "Master multi-model AI workflows for visuals, scripts & ideas.",
    descBn: "ভিজ্যুয়াল, স্ক্রিপ্ট ও আইডিয়ার জন্য আধুনিক AI ওয়ার্কফ্লো শিখুন।",
  },
  {
    id: "climax-3",
    src: "/images/climax-3.jpg",
    alt: "Vertical smartphone and camera rig filming YouTube Shorts and Instagram Reels",
    tagEn: "Reels & Shorts",
    tagBn: "রিলস ও শর্টস",
    titleEn: "Creator Production Rig",
    titleBn: "ক্রিয়েটর প্রোডাকশন সেটআপ",
    descEn: "Shoot, light, and edit scroll-stopping vertical content.",
    descBn: "আকর্ষণীয় ভার্টিক্যাল ভিডিও শুট, লাইটিং ও এডিট শিখুন।",
  },
  {
    id: "climax-4",
    src: "/images/climax-4.jpg",
    alt: "Modern digital portfolio and growth analytics dashboard on a laptop",
    tagEn: "Growth & Analytics",
    tagBn: "গ্রোথ ও অ্যানালিটিক্স",
    titleEn: "Creator Portfolio Hub",
    titleBn: "ক্রিয়েটর পোর্টফোলিও হাব",
    descEn: "Build a standout digital presence that attracts clients.",
    descBn: "ক্লায়েন্ট ও ব্র্যান্ড আকর্ষণ করার মতো পোর্টফোলিও গড়ুন।",
  },
  {
    id: "climax-5",
    src: "/images/climax-5.jpg",
    alt: "Young Bangladeshi creators collaborating around laptops in a Dhaka studio",
    tagEn: "Batch 01 Community",
    tagBn: "ব্যাচ ০১ কমিউনিটি",
    titleEn: "Learn & Build Together",
    titleBn: "একসাথে শিখুন ও গড়ুন",
    descEn: "Grow alongside Bangladeshi creators, mentors & peers.",
    descBn: "বাংলাদেশি ক্রিয়েটর ও মেন্টরদের সাথে একসাথে এগিয়ে যান।",
  },
];

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getStyleImageClass(styleId: StyleVariantId): string {
  switch (styleId) {
    case "comic":
      return "contrast-[1.45] saturate-[1.85] brightness-[1.05]";
    case "gif":
      return "animate-gif-style";
    case "painting":
      return "saturate-[1.55] contrast-[1.15] brightness-[1.04]";
    case "cyberpunk":
      return "saturate-[1.9] contrast-[1.25] hue-rotate-[18deg]";
    case "sketch":
      return "grayscale contrast-[1.8] brightness-[1.15]";
    case "cinema":
    default:
      return "";
  }
}

function getStyleSvgFilter(styleId: StyleVariantId): string | undefined {
  switch (styleId) {
    case "painting":
      return "url(#filter-digital-painting)";
    case "comic":
      return "url(#filter-comic-ink)";
    default:
      return undefined;
  }
}

const DECK_TILTS = [
  "lg:-rotate-1",
  "lg:rotate-1",
  "lg:-rotate-1",
  "lg:rotate-1",
  "lg:-rotate-1",
];

export function ClimaxShowcaseStrip() {
  const { lang } = useLanguage();
  const [revealed, setRevealed] = useState(false);
  const [slides, setSlides] = useState<ClimaxSlide[]>(INITIAL_SLIDES);
  const [shuffleKey, setShuffleKey] = useState(0);
  const [activeSlide, setActiveSlide] = useState<ClimaxSlide | null>(null);
  const [selectedStyle, setSelectedStyle] = useState<StyleVariantId>("cinema");

  // Keep cards hidden initially; reveal randomly shuffled cards on first click anywhere on the website
  useEffect(() => {
    if (revealed) return;

    const handleSiteClick = () => {
      setSlides(shuffleArray(INITIAL_SLIDES));
      setShuffleKey((k) => k + 1);
      setRevealed(true);
    };

    document.addEventListener("click", handleSiteClick, { once: true });
    return () => {
      document.removeEventListener("click", handleSiteClick);
    };
  }, [revealed]);

  const handleCardClick = (clickedSlide: ClimaxSlide) => {
    // Move clicked card to come first
    setSlides((prev) => {
      const rest = prev.filter((s) => s.id !== clickedSlide.id);
      return [clickedSlide, ...rest];
    });
    setShuffleKey((k) => k + 1);
    setSelectedStyle("cinema");
    setActiveSlide(clickedSlide);
  };

  const activeStyleMeta =
    STYLE_VARIANTS.find((v) => v.id === selectedStyle) ?? STYLE_VARIANTS[0];

  if (!revealed) return null;

  return (
    <>
      {/* Hidden SVG artistic filters for Comic & Digital Painting styles */}
      <svg className="sr-only" aria-hidden="true">
        <defs>
          <filter id="filter-digital-painting">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.035"
              numOctaves="2"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="5"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
          <filter id="filter-comic-ink">
            <feComponentTransfer>
              <feFuncR type="discrete" tableValues="0 0.25 0.55 0.85 1" />
              <feFuncG type="discrete" tableValues="0 0.25 0.55 0.85 1" />
              <feFuncB type="discrete" tableValues="0 0.25 0.55 0.85 1" />
            </feComponentTransfer>
          </filter>
        </defs>
      </svg>

      <section
        aria-label="NotunSkill Cinema Shuffle Cards"
        className="relative overflow-hidden border-b border-slate-100 bg-white py-8 sm:py-10"
      >
        {/* Subtle brand-matched ambient glows on white */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/4 h-64 w-64 rounded-full bg-[#8B5CF6]/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 right-1/4 h-64 w-64 rounded-full bg-[#38BDF8]/10 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Pure Card Grid (no horizontal scroll) with 3D flop & hover lift */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5 sm:gap-5">
            {slides.map((slide, idx) => {
              const isFirst = idx === 0;
              const tiltClass = DECK_TILTS[idx % DECK_TILTS.length];
              return (
                <button
                  key={`${slide.id}-${shuffleKey}`}
                  type="button"
                  onClick={() => handleCardClick(slide)}
                  style={{ animationDelay: `${idx * 60}ms` }}
                  className={`shuffle-card-3d animate-card-flop group relative h-72 sm:h-80 w-full overflow-hidden rounded-3xl border bg-white p-1.5 text-left cursor-pointer hover:rotate-0 ${tiltClass} ${
                    isFirst
                      ? "border-[#8B5CF6]/50 shadow-2xl shadow-[#8B5CF6]/20 ring-2 ring-[#8B5CF6]/30"
                      : "border-slate-200/90 shadow-lg shadow-slate-900/10 hover:border-[#8B5CF6]/60 hover:shadow-xl hover:shadow-[#8B5CF6]/15"
                  }`}
                >
                  <div className="relative h-full w-full overflow-hidden rounded-[20px]">
                    <Image
                      src={slide.src}
                      alt={slide.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 260px"
                      priority={idx < 3}
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#111827]/95 via-[#111827]/40 to-transparent" />

                    {/* Top Badge */}
                    <div className="pointer-events-none absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold text-[#111827] shadow-sm backdrop-blur-xs">
                        <Sparkles className="h-3 w-3 text-[#8B5CF6]" />
                        <span className={lang === "bn" ? "font-bn" : ""}>
                          {lang === "bn" ? slide.tagBn : slide.tagEn}
                        </span>
                      </span>
                      {isFirst && (
                        <span className="rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white shadow-sm">
                          {lang === "bn" ? "প্রথম" : "First"}
                        </span>
                      )}
                    </div>

                    {/* Big Text Over Image */}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 p-4">
                      <h3
                        className={`text-base sm:text-lg font-bold text-white drop-shadow-sm ${
                          lang === "bn" ? "font-bn" : ""
                        }`}
                      >
                        {lang === "bn" ? slide.titleBn : slide.titleEn}
                      </h3>
                      <p
                        className={`mt-1 line-clamp-2 text-xs text-slate-200/95 ${
                          lang === "bn" ? "font-bn" : ""
                        }`}
                      >
                        {lang === "bn" ? slide.descBn : slide.descEn}
                      </p>
                      <div className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-[#111827] shadow-xs transition-colors group-hover:bg-[#8B5CF6] group-hover:text-white">
                        <Eye className="h-3 w-3 text-[#8B5CF6] group-hover:text-[#38BDF8]" />
                        <span className={lang === "bn" ? "font-bn" : ""}>
                          {lang === "bn" ? "স্টাইল দেখুন →" : "Open Styles →"}
                        </span>
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Multi-Style Cinema Modal */}
      {activeSlide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Cinema Style Explorer"
          onClick={() => setActiveSlide(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-slate-700/80 bg-[#0F172A] text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-800 px-5 py-4 sm:px-6">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#38BDF8]">
                  {lang === "bn" ? activeSlide.tagBn : activeSlide.tagEn}
                </span>
                <h3
                  className={`text-lg sm:text-xl font-bold text-white ${
                    lang === "bn" ? "font-bn" : ""
                  }`}
                >
                  {lang === "bn" ? activeSlide.titleBn : activeSlide.titleEn}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveSlide(null)}
                aria-label="Close style viewer"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-800 text-slate-300 transition-colors hover:bg-slate-700 hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Main Active Style Preview */}
            <div className="p-5 sm:p-6 space-y-5">
              <div className="relative h-64 sm:h-96 w-full overflow-hidden rounded-2xl border border-slate-700 bg-slate-950">
                <Image
                  src={activeSlide.src}
                  alt={`${activeSlide.titleEn} - ${activeStyleMeta.labelEn}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 900px"
                  style={{ filter: getStyleSvgFilter(selectedStyle) }}
                  className={`object-cover transition-all duration-300 ${getStyleImageClass(
                    selectedStyle
                  )}`}
                />

                {/* Comic Halftone Dot Overlay */}
                {selectedStyle === "comic" && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-30 mix-blend-overlay"
                    style={{
                      backgroundImage:
                        "radial-gradient(#000 1.2px, transparent 1.2px)",
                      backgroundSize: "6px 6px",
                    }}
                  />
                )}

                {/* Cyberpunk Neon Overlay */}
                {selectedStyle === "cyberpunk" && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#8B5CF6]/35 via-transparent to-[#38BDF8]/35 mix-blend-screen"
                  />
                )}

                {/* Style Info Overlay */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/95 via-slate-950/60 to-transparent p-4 sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#8B5CF6] px-2.5 py-0.5 text-[11px] font-bold text-white">
                        <activeStyleMeta.icon className="h-3 w-3" />
                        {lang === "bn"
                          ? activeStyleMeta.badgeBn
                          : activeStyleMeta.badgeEn}
                      </span>
                      <p
                        className={`mt-1.5 text-sm sm:text-base font-semibold text-white ${
                          lang === "bn" ? "font-bn" : ""
                        }`}
                      >
                        {lang === "bn"
                          ? activeStyleMeta.descBn
                          : activeStyleMeta.descEn}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Style Switcher Grid (Comic, Animation GIF, Digital Painting, Various Styles) */}
              <div>
                <p
                  className={`mb-2.5 text-xs font-semibold uppercase tracking-wider text-slate-400 ${
                    lang === "bn" ? "font-bn" : ""
                  }`}
                >
                  {lang === "bn"
                    ? "স্টাইল বেছে নিন"
                    : "Choose a Visual Style"}
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
                  {STYLE_VARIANTS.map((variant) => {
                    const Icon = variant.icon;
                    const isSelected = selectedStyle === variant.id;
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        onClick={() => setSelectedStyle(variant.id)}
                        className={`group flex flex-col items-start gap-2 rounded-xl border p-2.5 text-left transition-all cursor-pointer ${
                          isSelected
                            ? "border-[#38BDF8] bg-[#8B5CF6]/20 shadow-md shadow-[#8B5CF6]/20"
                            : "border-slate-800 bg-slate-900/80 hover:border-slate-600"
                        }`}
                      >
                        <div className="relative h-14 w-full overflow-hidden rounded-lg bg-slate-950">
                          <Image
                            src={activeSlide.src}
                            alt={variant.labelEn}
                            fill
                            sizes="140px"
                            style={{ filter: getStyleSvgFilter(variant.id) }}
                            className={`object-cover ${getStyleImageClass(
                              variant.id
                            )}`}
                          />
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Icon
                            className={`h-3.5 w-3.5 shrink-0 ${
                              isSelected ? "text-[#38BDF8]" : "text-[#8B5CF6]"
                            }`}
                          />
                          <span
                            className={`text-xs font-semibold text-white leading-tight ${
                              lang === "bn" ? "font-bn" : ""
                            }`}
                          >
                            {lang === "bn" ? variant.labelBn : variant.labelEn}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
