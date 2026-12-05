import React from "react";

interface LogoProps {
  inverted?: boolean;
}

export function Logo({ inverted = false }: LogoProps) {
  return (
    <a
      href="#home"
      className="inline-flex items-center gap-2.5 group focus:outline-none active:scale-95 transition-transform"
      aria-label="NotunSkill Home"
    >
      <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#8B5CF6] via-[#6366F1] to-[#38BDF8] shadow-md shadow-[#8B5CF6]/25 transition-all duration-300 group-hover:scale-105 group-hover:rotate-3">
        <svg
          viewBox="0 0 28 28"
          fill="none"
          className="h-6 w-6 text-white"
          aria-hidden="true"
        >
          {/* Stylized N + Spark/Play motif */}
          <path
            d="M7 20V8L15 17.5V8"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M20.5 6.5L21.6 9.4L24.5 10.5L21.6 11.6L20.5 14.5L19.4 11.6L16.5 10.5L19.4 9.4L20.5 6.5Z"
            fill="#38BDF8"
            className="transition-transform duration-300 origin-center group-hover:scale-110"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`text-xl font-bold tracking-tight ${
            inverted ? "text-white" : "text-[#111827]"
          }`}
        >
          Notun<span className="text-[#8B5CF6]">Skill</span>
        </span>
        <span
          className={`font-bn text-[11px] font-medium mt-0.5 ${
            inverted ? "text-slate-300" : "text-slate-500"
          }`}
        >
          নতুন Skill
        </span>
      </span>
    </a>
  );
}
