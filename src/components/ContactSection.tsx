"use client";

import React, { useState } from "react";
import { Mail, MessageCircle, Send, CheckCircle2, MapPin } from "lucide-react";
import { FacebookIcon } from "./SocialIcons";
import { BRAND } from "@/data/siteData";
import { useLanguage } from "@/context/LanguageContext";
import { UI_COPY } from "@/data/translations";
import { Reveal } from "./Reveal";

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const { lang } = useLanguage();
  const t = UI_COPY[lang].contact;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitting(true);
    setErrorMsg("");

    try {
      const res = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "contact",
          name,
          contact: email,
          message,
          language: lang,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Submission failed");
      }
      setSubmitted(true);
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setErrorMsg(
        lang === "bn"
          ? "দুঃখিত, মেসেজ পাঠানো যায়নি। অনুগ্রহ করে আবার চেষ্টা করুন বা WhatsApp-এ মেসেজ করুন।"
          : "Could not send message. Please try again or message us on WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-16 sm:py-24 bg-gradient-to-b from-slate-50/80 to-white"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Info & Direct Channels */}
          <Reveal className="lg:col-span-5 space-y-6">
            <div>
              <span
                className={`inline-block rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-semibold text-[#16A34A] border border-emerald-200 ${
                  lang === "bn" ? "font-bn" : ""
                }`}
              >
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
            </div>

            <div className="space-y-4">
              {/* Email */}
              <a
                href={`mailto:${BRAND.email}`}
                className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8B5CF6]/40 active:scale-[0.99]"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-[#8B5CF6]">
                  <Mail className="h-5 w-5" />
                </span>
                <div>
                  <p className={`text-xs font-semibold uppercase tracking-wide text-slate-400 ${lang === "bn" ? "font-bn" : ""}`}>
                    {t.emailLabel}
                  </p>
                  <p className="text-sm font-bold text-[#111827]">{BRAND.email}</p>
                </div>
              </a>

              {/* WhatsApp (Number hidden from UI, routes directly to 01742761220) */}
              <a
                href={`https://wa.me/${BRAND.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-4 rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-50 active:scale-[0.99]"
              >
                <div className="flex items-center gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500 text-white">
                    <MessageCircle className="h-5 w-5" />
                  </span>
                  <div>
                    <p className={`text-xs font-semibold uppercase tracking-wide text-emerald-700 ${lang === "bn" ? "font-bn" : ""}`}>
                      {t.whatsappLabel}
                    </p>
                    <p className={`text-sm font-bold text-[#111827] ${lang === "bn" ? "font-bn" : ""}`}>
                      {t.whatsappValue}
                    </p>
                  </div>
                </div>
                <span className={`rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white ${lang === "bn" ? "font-bn" : ""}`}>
                  {t.whatsappBtn}
                </span>
              </a>

              {/* Facebook */}
              <a
                href={BRAND.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#38BDF8]/60 active:scale-[0.99]"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-[#0284C7]">
                  <FacebookIcon className="h-5 w-5" />
                </span>
                <div>
                  <p className={`text-xs font-semibold uppercase tracking-wide text-slate-400 ${lang === "bn" ? "font-bn" : ""}`}>
                    {t.fbLabel}
                  </p>
                  <p className="text-sm font-bold text-[#111827]">
                    fb.com/notunskill
                  </p>
                </div>
              </a>

              <div className={`flex items-center gap-2 text-xs text-slate-500 pt-1 ${lang === "bn" ? "font-bn" : ""}`}>
                <MapPin className="h-4 w-4 text-[#8B5CF6]" />
                <span>
                  {BRAND.location} • {t.location}
                </span>
              </div>
            </div>
          </Reveal>

          {/* Right Contact Form */}
          <Reveal className="lg:col-span-7" delayMs={120}>
            <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-lg shadow-slate-900/5">
              {submitted ? (
                <div className="py-10 text-center space-y-4">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className={`text-xl font-bold text-[#111827] ${lang === "bn" ? "font-bn" : ""}`}>
                    {t.sentTitle}
                  </h3>
                  <p className={`mx-auto max-w-md text-sm text-slate-600 ${lang === "bn" ? "font-bn" : ""}`}>
                    {t.sentDesc}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className={`inline-flex items-center rounded-xl bg-[#111827] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1f2937] active:scale-95 transition-transform cursor-pointer ${
                      lang === "bn" ? "font-bn" : ""
                    }`}
                  >
                    {t.sendAnother}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className={`block text-sm font-semibold text-[#111827] mb-1.5 ${
                          lang === "bn" ? "font-bn" : ""
                        }`}
                      >
                        {t.nameLabel}
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={t.namePlaceholder}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-base sm:text-sm text-[#111827] placeholder:text-slate-400 focus:border-[#8B5CF6] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]/20"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className={`block text-sm font-semibold text-[#111827] mb-1.5 ${
                          lang === "bn" ? "font-bn" : ""
                        }`}
                      >
                        {t.contactLabel}
                      </label>
                      <input
                        id="contact-email"
                        type="text"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={t.contactPlaceholder}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-base sm:text-sm text-[#111827] placeholder:text-slate-400 focus:border-[#8B5CF6] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className={`block text-sm font-semibold text-[#111827] mb-1.5 ${
                        lang === "bn" ? "font-bn" : ""
                      }`}
                    >
                      {t.msgLabel}
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={t.msgPlaceholder}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-[#111827] placeholder:text-slate-400 focus:border-[#8B5CF6] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]/20"
                    />
                  </div>

                  {errorMsg && (
                    <p className="text-xs font-medium text-red-600">{errorMsg}</p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className={`inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0284C7] to-[#16A34A] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:opacity-95 active:scale-[0.98] disabled:opacity-60 cursor-pointer ${
                      lang === "bn" ? "font-bn" : ""
                    }`}
                  >
                    <Send className="h-4 w-4 text-[#FACC15]" />
                    {submitting
                      ? lang === "bn"
                        ? "পাঠানো হচ্ছে..."
                        : "Sending..."
                      : t.sendBtn}
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
