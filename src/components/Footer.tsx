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
    <footer className="border-t border-slate-200 bg-gradient-to-b from-slate-50 to-white text-black">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Logo />
            <p className="text-sm leading-relaxed text-neutral-700 max-w-sm">
              {t.desc}
            </p>
            <p className="text-xs font-semibold text-[#0284C7]">
              {BRAND.tagline}
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={BRAND.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="NotunSkill Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-black transition-colors hover:bg-[#0284C7] hover:text-white hover:border-[#0284C7]"
              >
                <FacebookIcon className="h-4 w-4" />
              </a>
              <a
                href={BRAND.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="NotunSkill YouTube"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-black transition-colors hover:bg-[#0284C7] hover:text-white hover:border-[#0284C7]"
              >
                <YoutubeIcon className="h-4 w-4" />
              </a>
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="NotunSkill Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-black transition-colors hover:bg-[#0284C7] hover:text-white hover:border-[#0284C7]"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${BRAND.email}`}
                aria-label="Email NotunSkill"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-black transition-colors hover:bg-[#0284C7] hover:text-white hover:border-[#0284C7]"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold uppercase tracking-wider text-black">
              {t.quickLinks}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-neutral-800">
              <li>
                <a href="#home" className="hover:text-[#0284C7] transition-colors">
                  {nav.home}
                </a>
              </li>
              <li>
                <a href="#courses" className="hover:text-[#0284C7] transition-colors">
                  {nav.courses}
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-[#0284C7] transition-colors">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#0284C7] transition-colors">
                  {nav.about}
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-[#0284C7] transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#0284C7] transition-colors">
                  {nav.contact}
                </a>
              </li>
            </ul>
          </div>

          {/* Course Categories */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-black">
              {t.categories}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-neutral-800">
              {cats.map((cat) => (
                <li key={cat.id}>
                  <a href="#courses" className="hover:text-[#0284C7] transition-colors">
                    {cat.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Support */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-black">
              {t.supportLegal}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-neutral-800">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenPolicy("privacy")}
                  className="hover:text-[#0284C7] transition-colors cursor-pointer"
                >
                  {t.privacy}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenPolicy("terms")}
                  className="hover:text-[#0284C7] transition-colors cursor-pointer"
                >
                  {t.terms}
                </button>
              </li>
              <li>
                <a
                  href={`https://wa.me/${BRAND.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#16A34A] font-medium transition-colors"
                >
                  {t.whatsappHelp}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-8 text-xs text-neutral-700 sm:flex-row">
          <p>{t.rights}</p>
          <p>{t.madeIn}</p>
        </div>
      </div>
    </footer>
  );
}
