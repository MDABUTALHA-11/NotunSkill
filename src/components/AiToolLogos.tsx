"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { Tilt3DCard } from "./Tilt3DCard";

export function ChatGptLogo({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M22.282 9.821a5.985 5.985 0 0 0-.516-4.91 6.046 6.046 0 0 0-6.51-2.9A6.065 6.065 0 0 0 4.981 4.18a5.985 5.985 0 0 0-3.998 2.9 6.046 6.046 0 0 0 .743 7.097 5.98 5.98 0 0 0 .51 4.911 6.051 6.051 0 0 0 6.515 2.9A5.985 5.985 0 0 0 13.26 24a6.056 6.056 0 0 0 5.772-4.206 5.99 5.99 0 0 0 3.997-2.9 6.056 6.056 0 0 0-.747-7.073zM13.26 22.43a4.476 4.476 0 0 1-2.876-1.04l.141-.081 4.779-2.758a.795.795 0 0 0 .392-.681v-6.737l2.02 1.168a.071.071 0 0 1 .038.052v5.583a4.504 4.504 0 0 1-4.494 4.494zM3.6 18.304a4.47 4.47 0 0 1-.535-3.014l.142.085 4.783 2.759a.771.771 0 0 0 .78 0l5.843-3.369v2.332a.08.08 0 0 1-.033.062L9.74 19.95a4.5 4.5 0 0 1-6.14-1.646zM2.34 7.896a4.485 4.485 0 0 1 2.366-1.973V11.6a.766.766 0 0 0 .388.676l5.815 3.355-2.02 1.168a.076.076 0 0 1-.071 0l-4.83-2.786A4.504 4.504 0 0 1 2.34 7.872zm16.597 3.855l-5.833-3.387L15.119 7.2a.076.076 0 0 1 .071 0l4.83 2.791a4.494 4.494 0 0 1-.676 8.105v-5.678a.79.79 0 0 0-.407-.667zm2.01-3.023l-.141-.085-4.774-2.782a.776.776 0 0 0-.785 0L9.409 9.23V6.897a.066.066 0 0 1 .028-.061l4.83-2.787a4.5 4.5 0 0 1 6.68 4.66zm-12.64 4.135l-2.02-1.164a.08.08 0 0 1-.038-.057V6.075a4.5 4.5 0 0 1 7.375-3.453l-.142.08L8.704 5.46a.795.795 0 0 0-.393.681zm1.097-2.365l2.602-1.5 2.607 1.5v2.999l-2.597 1.5-2.607-1.5z" />
    </svg>
  );
}

export function ClaudeLogo({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 1.5c.58 0 1.07.4 1.2.97l1.3 5.56 4.7-3.27a1.23 1.23 0 0 1 1.72.3c.35.5.27 1.18-.19 1.59l-4.23 3.79 5.53 1.41c.56.14.95.65.95 1.23 0 .58-.39 1.09-.95 1.23l-5.53 1.41 4.23 3.79c.46.41.54 1.09.19 1.59a1.23 1.23 0 0 1-1.72.3l-4.7-3.27-1.3 5.56a1.23 1.23 0 0 1-2.4 0l-1.3-5.56-4.7 3.27a1.23 1.23 0 0 1-1.72-.3 1.23 1.23 0 0 1 .19-1.59l4.23-3.79-5.53-1.41A1.23 1.23 0 0 1 1 13.08c0-.58.39-1.09.95-1.23l5.53-1.41L3.25 6.65a1.23 1.23 0 0 1-.19-1.59 1.23 1.23 0 0 1 1.72-.3l4.7 3.27 1.3-5.56c.13-.57.62-.97 1.22-.97z" />
    </svg>
  );
}

export function GeminiLogo({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="geminiGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="50%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#EC4899" />
        </linearGradient>
      </defs>
      <path
        d="M12 1C12 7.075 16.925 12 23 12C16.925 12 12 16.925 12 23C12 16.925 7.075 12 1 12C7.075 12 12 7.075 12 1Z"
        fill="url(#geminiGrad)"
      />
    </svg>
  );
}

export function AiToolsStrip({ dark = false }: { dark?: boolean }) {
  const { lang } = useLanguage();

  const tools = [
    {
      name: "ChatGPT",
      tag: lang === "bn" ? "স্ক্রিপ্ট ও আইডিয়া" : "Scripts & Ideas",
      icon: ChatGptLogo,
      color: "text-[#10A37F]",
      bg: "bg-emerald-50",
      border: "hover:border-emerald-300",
      glow: "hover:shadow-emerald-500/15",
    },
    {
      name: "Claude",
      tag: lang === "bn" ? "স্টোরিটেলিং ও রিসার্চ" : "Storytelling & Depth",
      icon: ClaudeLogo,
      color: "text-[#D97757]",
      bg: "bg-orange-50",
      border: "hover:border-orange-300",
      glow: "hover:shadow-orange-500/15",
    },
    {
      name: "Gemini",
      tag: lang === "bn" ? "মাল্টিমোডাল ও ভিজ্যুয়াল" : "Multimodal & Speed",
      icon: GeminiLogo,
      color: "text-[#8B5CF6]",
      bg: "bg-purple-50",
      border: "hover:border-purple-300",
      glow: "hover:shadow-purple-500/15",
    },
  ];

  return (
    <div className="mt-8">
      <p
        className={`text-xs font-semibold uppercase tracking-wider mb-3 ${
          dark ? "text-slate-300" : "text-slate-500"
        } ${lang === "bn" ? "font-bn" : ""}`}
      >
        {lang === "bn"
          ? "যে রিয়েল AI টুলগুলো হাতে-কলমে শিখবেন"
          : "Real AI Tools You Will Master"}
      </p>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {tools.map((tool) => {
          const Icon = tool.icon;
          return (
            <Tilt3DCard key={tool.name} intensity={10} className="rounded-2xl">
              <div
                className={`group flex items-center gap-3 rounded-2xl border px-4 py-3 shadow-sm transition-all duration-300 hover:shadow-lg ${
                  dark
                    ? "border-white/15 bg-white/10 backdrop-blur-md text-white hover:bg-white/15"
                    : "border-slate-200/90 bg-white/95 text-[#0F172A]"
                } ${tool.border} ${tool.glow} active:scale-[0.98] cursor-default`}
              >
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${tool.bg} ${tool.color} transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6`}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className={`text-sm font-bold ${dark ? "text-white" : "text-[#0F172A]"}`}>
                    {tool.name}
                  </p>
                  <p
                    className={`truncate text-[11px] ${
                      dark ? "text-slate-300" : "text-slate-500"
                    } ${lang === "bn" ? "font-bn" : ""}`}
                  >
                    {tool.tag}
                  </p>
                </div>
              </div>
            </Tilt3DCard>
          );
        })}
      </div>
    </div>
  );
}
