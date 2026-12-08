import React from "react";
import Image from "next/image";

interface LogoProps {
  inverted?: boolean;
}

export function Logo({ inverted = false }: LogoProps) {
  return (
    <a
      href="#home"
      className="inline-flex items-center gap-3 group focus:outline-none active:scale-95 transition-transform"
      aria-label="NotunSkill Home"
    >
      <span className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-700/60 bg-[#161B22] shadow-md shadow-sky-500/15 transition-all duration-300 group-hover:scale-105 group-hover:rotate-2">
        <Image
          src="/images/notunskill-ns-logo.jpg"
          alt="NotunSkill NS Logo"
          width={48}
          height={48}
          priority
          className="h-full w-full object-cover scale-150"
        />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`text-xl font-extrabold tracking-tight ${
            inverted ? "text-white" : "text-[#0F172A]"
          }`}
        >
          Notun
          <span className="bg-gradient-to-r from-[#0EA5E9] via-[#8B5CF6] to-[#F97316] bg-clip-text text-transparent">
            Skill
          </span>
        </span>
        <span
          className={`font-bn text-[11px] font-semibold mt-0.5 ${
            inverted ? "text-[#FACC15]" : "text-[#0284C7]"
          }`}
        >
          নতুন Skill
        </span>
      </span>
    </a>
  );
}
