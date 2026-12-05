"use client";

import React from "react";
import { Mail } from "lucide-react";
import { FacebookIcon, YoutubeIcon, InstagramIcon } from "./SocialIcons";
import { BRAND } from "@/data/siteData";
import { Logo } from "./Logo";
import { useLanguage } from "@/context/LanguageContext";
import { UI_COPY } from "@/data/translations";

interface FooterProps {
  onOpenPolicy: (policy: "privacy" | "terms") => void;
}

export function Footer({ onOpenPolicy }: FooterProps) {
  const { lang } = useLanguage();
  const t = UI_COPY[lang].footer;
  const nav = UI_COPY[lang].nav;
  const cats = UI_COPY[lang].categories.items;

  return (
    <footer className="bg-[#111827] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Logo inverted />
            <p className="text-sm leading-relaxed text-slate-400 max-w-sm">
              {t.desc}
            </p>
            <p className="text-xs font-semibold text-[#38BDF8]">
              {BRAND.tagline}
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={BRAND.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="NotunSkill Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-slate-200 transition-colors hover:bg-[#8B5CF6] hover:text-white"
              >
                <FacebookIcon className="h-4 w-4" />
              </a>
              <a
                href={BRAND.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="NotunSkill YouTube"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-slate-200 transition-colors hover:bg-[#8B5CF6] hover:text-white"
              >
                <YoutubeIcon className="h-4 w-4" />
              </a>
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="NotunSkill Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-slate-200 transition-colors hover:bg-[#8B5CF6] hover:text-white"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${BRAND.email}`}
                aria-label="Email NotunSkill"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-slate-200 transition-colors hover:bg-[#8B5CF6] hover:text-white"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              {t.quickLinks}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#home" className="hover:text-white transition-colors">
                  {nav.home}
                </a>
              </li>
              <li>
                <a href="#courses" className="hover:text-white transition-colors">
                  {nav.courses}
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-white transition-colors">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  {nav.about}
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  {nav.contact}
                </a>
              </li>
            </ul>
          </div>

          {/* Course Categories */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              {t.categories}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {cats.map((cat) => (
                <li key={cat.id}>
                  <a href="#courses" className="hover:text-white transition-colors">
                    {cat.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Support */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              {t.supportLegal}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenPolicy("privacy")}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {t.privacy}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenPolicy("terms")}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {t.terms}
                </button>
              </li>
              <li>
                <a
                  href={`https://wa.me/${BRAND.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#38BDF8] transition-colors"
                >
                  {t.whatsappHelp}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-8 text-xs text-slate-400 sm:flex-row">
          <p>{t.rights}</p>
          <p>{t.madeIn}</p>
        </div>
      </div>
    </footer>
  );
}
