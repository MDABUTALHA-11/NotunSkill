"use client";

import React, { useState } from "react";
import { Menu, X, LogIn, ArrowRight, Languages } from "lucide-react";
import { Logo } from "./Logo";
import { useLanguage } from "@/context/LanguageContext";
import { UI_COPY } from "@/data/translations";

interface NavbarProps {
  onOpenLogin: () => void;
}

export function Navbar({ onOpenLogin }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { lang, setLang } = useLanguage();
  const t = UI_COPY[lang].nav;

  const NAV_LINKS = [
    { label: t.home, href: "#home" },
    { label: t.courses, href: "#courses" },
    { label: t.about, href: "#about" },
    { label: t.contact, href: "#contact" },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo />

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Main Navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-[#111827]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop Actions + Language Toggle */}
        <div className="hidden lg:flex items-center gap-3">
          {/* Language Switcher */}
          <div
            className="inline-flex items-center rounded-xl border border-slate-200 bg-slate-50 p-1"
            role="group"
            aria-label="Language switcher"
          >
            <Languages className="ml-1.5 mr-1 h-3.5 w-3.5 text-[#2563EB]" />
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-all cursor-pointer ${
                lang === "en"
                  ? "bg-[#2563EB] text-white shadow-2xs"
                  : "text-slate-600 hover:text-[#0F172A]"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang("bn")}
              className={`font-bn rounded-lg px-2.5 py-1 text-xs font-semibold transition-all cursor-pointer ${
                lang === "bn"
                  ? "bg-[#10B981] text-white shadow-2xs"
                  : "text-slate-600 hover:text-[#0F172A]"
              }`}
            >
              বাংলা
            </button>
          </div>

          <button
            type="button"
            onClick={onOpenLogin}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-[#0F172A] transition-colors hover:border-blue-300 hover:bg-blue-50/40 cursor-pointer"
          >
            <LogIn className="h-4 w-4 text-[#10B981]" />
            {t.login}
          </button>
          <a
            href="#courses"
            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0EA5E9] px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-blue-500/20 transition-all hover:opacity-95 hover:shadow-md active:scale-95"
          >
            {t.explore}
            <ArrowRight className="h-4 w-4 text-[#FACC15]" />
          </a>
        </div>

        {/* Mobile Actions: Language Toggle + Hamburger */}
        <div className="flex items-center gap-2 lg:hidden">
          <div
            className="inline-flex items-center rounded-xl border border-slate-200 bg-slate-50 p-0.5"
            role="group"
            aria-label="Language switcher"
          >
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`rounded-lg px-2 py-1 text-[11px] font-semibold cursor-pointer ${
                lang === "en" ? "bg-[#111827] text-white" : "text-slate-600"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang("bn")}
              className={`font-bn rounded-lg px-2 py-1 text-[11px] font-semibold cursor-pointer ${
                lang === "bn" ? "bg-[#8B5CF6] text-white" : "text-slate-600"
              }`}
            >
              বাংলা
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-xl border border-slate-200 p-2 text-[#111827] active:scale-95 transition-transform cursor-pointer"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-[#111827]"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2 border-t border-slate-100 pt-3">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenLogin();
                }}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-[#111827]"
              >
                <LogIn className="h-4 w-4 text-[#8B5CF6]" />
                {t.login}
              </button>
              <a
                href="#courses"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#111827] px-4 py-2.5 text-sm font-semibold text-white"
              >
                {t.explore}
                <ArrowRight className="h-4 w-4 text-[#38BDF8]" />
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
