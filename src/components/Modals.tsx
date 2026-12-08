"use client";

import React, { useState } from "react";
import { X, CheckCircle2, Lock, MessageCircle, Sparkles } from "lucide-react";
import { BRAND } from "@/data/siteData";
import { useLanguage } from "@/context/LanguageContext";
import { UI_COPY } from "@/data/translations";

interface ModalBackdropProps {
  onClose: () => void;
  children: React.ReactNode;
  title: string;
}

function ModalBackdrop({ onClose, children, title }: ModalBackdropProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md max-h-[90vh] overflow-y-auto rounded-3xl border border-slate-200 bg-white p-5 sm:p-7 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition-colors hover:bg-slate-200 hover:text-[#111827] cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
        {children}
      </div>
    </div>
  );
}

interface LoginModalProps {
  open: boolean;
  onClose: () => void;
}

export function LoginModal({ open, onClose }: LoginModalProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [notice, setNotice] = useState(false);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setNotice(true);
  };

  return (
    <ModalBackdrop onClose={onClose} title="Student Login">
      <div className="space-y-4">
        <div className="flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-50 text-[#8B5CF6]">
            <Lock className="h-5 w-5" />
          </span>
          <div>
            <h3 className="text-lg font-bold text-[#111827]">Student Login</h3>
            <p className="text-xs text-slate-500">NotunSkill Learning Portal</p>
          </div>
        </div>

        {notice ? (
          <div className="rounded-2xl border border-sky-200 bg-sky-50/70 p-4 text-sm text-slate-700 space-y-2">
            <p className="font-semibold text-[#111827]">
              Student Portal Opens With Batch 01
            </p>
            <p className="text-xs leading-relaxed text-slate-600">
              In this first version, student accounts are activated upon enrollment. Contact us on WhatsApp if you already enrolled and need your batch access link.
            </p>
            <button
              type="button"
              onClick={() => {
                setNotice(false);
                onClose();
              }}
              className="mt-2 inline-flex rounded-xl bg-[#111827] px-4 py-2 text-xs font-semibold text-white cursor-pointer"
            >
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 pt-1">
            <div>
              <label className="block text-xs font-semibold text-[#111827] mb-1">
                Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="student@example.com"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#8B5CF6] focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]/20"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#111827] mb-1">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#8B5CF6] focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]/20"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-xl bg-[#111827] py-3 text-sm font-semibold text-white hover:bg-[#1f2937] cursor-pointer"
            >
              Sign In
            </button>
          </form>
        )}
      </div>
    </ModalBackdrop>
  );
}

interface EnrollModalProps {
  open: boolean;
  selectedTier: string;
  onClose: () => void;
}

export function EnrollModal({ open, selectedTier, onClose }: EnrollModalProps) {
  const { lang } = useLanguage();
  const tiers = UI_COPY[lang].pricing.tiers;
  const [tier, setTier] = useState(selectedTier || "Professional");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  if (!open) return null;

  const activeTierObj =
    tiers.find((t) => t.name === tier) ?? tiers[1];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim()) return;
    setSubmitting(true);
    setErrorMsg("");

    try {
      const res = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "enrollment",
          name: fullName,
          phone,
          email,
          packageName: activeTierObj.name,
          packagePrice: activeTierObj.firstBatchPrice,
          language: lang,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Enrollment submission failed");
      }
      setDone(true);
    } catch {
      setErrorMsg(
        lang === "bn"
          ? "দুঃখিত, সাবমিট করা যায়নি। আবার চেষ্টা করুন।"
          : "Could not save registration. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <ModalBackdrop
      onClose={() => {
        setDone(false);
        onClose();
      }}
      title="Enroll in AI Content Creator Masterclass"
    >
      {done ? (
        <div className="py-4 text-center space-y-4">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <h3 className="text-xl font-bold text-[#111827]">
            Registration Request Saved!
          </h3>
          <p className="text-sm text-slate-600">
            Thank you, <span className="font-semibold text-[#111827]">{fullName}</span>! You selected the{" "}
            <span className="font-semibold text-[#8B5CF6]">
              {activeTierObj.name} ({activeTierObj.firstBatchPrice})
            </span>{" "}
            package. Message us on WhatsApp to confirm your Batch 01 seat.
          </p>
          <div className="flex flex-col gap-2.5 pt-2">
            <a
              href={`https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
                `Hi NotunSkill! I want to enroll in ${activeTierObj.name} (${activeTierObj.firstBatchPrice}). Name: ${fullName}, Phone: ${phone}`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-700"
            >
              <MessageCircle className="h-4 w-4" />
              Confirm via WhatsApp
            </a>
            <button
              type="button"
              onClick={() => {
                setDone(false);
                onClose();
              }}
              className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              Done
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-50 text-[#8B5CF6]">
              <Sparkles className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-lg font-bold text-[#111827]">
                Join Batch 01
              </h3>
              <p className="text-xs text-slate-500">
                AI Content Creator Masterclass
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3.5 pt-1">
            <div>
              <label className="block text-xs font-semibold text-[#111827] mb-1">
                Select Package
              </label>
              <select
                value={tier}
                onChange={(e) => setTier(e.target.value)}
                className={`w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-[#111827] focus:border-[#8B5CF6] focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]/20 ${
                  lang === "bn" ? "font-bn" : ""
                }`}
              >
                {tiers.map((t) => (
                  <option key={t.id} value={t.name}>
                    {t.name} — {t.firstBatchPrice} ({UI_COPY[lang].pricing.firstBatch})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#111827] mb-1">
                Full Name
              </label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Your full name"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#8B5CF6] focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]/20"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#111827] mb-1">
                Phone / WhatsApp Number
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="017XXXXXXXX"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#8B5CF6] focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]/20"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#111827] mb-1">
                Email (Optional)
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#8B5CF6] focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]/20"
              />
            </div>

            {errorMsg && (
              <p className="text-xs font-medium text-red-600">{errorMsg}</p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className={`w-full rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] py-3 text-sm font-semibold text-white shadow-md shadow-[#8B5CF6]/25 hover:opacity-95 active:scale-[0.98] disabled:opacity-60 transition-all cursor-pointer ${
                lang === "bn" ? "font-bn" : ""
              }`}
            >
              {submitting
                ? lang === "bn"
                  ? "সাবমিট হচ্ছে..."
                  : "Submitting..."
                : lang === "bn"
                ? `সিট বুক করুন (${activeTierObj.firstBatchPrice})`
                : `Reserve My Seat (${activeTierObj.firstBatchPrice})`}
            </button>
          </form>
        </div>
      )}
    </ModalBackdrop>
  );
}

interface PolicyModalProps {
  policy: "privacy" | "terms" | null;
  onClose: () => void;
}

export function PolicyModal({ policy, onClose }: PolicyModalProps) {
  if (!policy) return null;

  const isPrivacy = policy === "privacy";

  return (
    <ModalBackdrop
      onClose={onClose}
      title={isPrivacy ? "Privacy Policy" : "Terms and Conditions"}
    >
      <div className="space-y-3">
        <h3 className="text-lg font-bold text-[#111827]">
          {isPrivacy ? "Privacy Policy" : "Terms and Conditions"}
        </h3>
        {isPrivacy ? (
          <div className="space-y-2.5 text-xs leading-relaxed text-slate-600">
            <p>
              NotunSkill respects your privacy. Information submitted through our contact or enrollment inquiry forms (such as your name, email, and WhatsApp number) is used solely to communicate course details and batch updates.
            </p>
            <p>
              We do not sell or share your personal contact information with third-party marketers.
            </p>
          </div>
        ) : (
          <div className="space-y-2.5 text-xs leading-relaxed text-slate-600">
            <p>
              Enrollment in NotunSkill courses grants personal, non-transferable access to recorded lessons, prompt libraries, and learning resources for the duration specified in your selected package.
            </p>
            <p>
              Redistributing, reselling, or publicly uploading paid course materials without permission is not permitted.
            </p>
          </div>
        )}
        <button
          type="button"
          onClick={onClose}
          className="mt-2 inline-flex rounded-xl bg-[#111827] px-4 py-2 text-xs font-semibold text-white cursor-pointer"
        >
          Close
        </button>
      </div>
    </ModalBackdrop>
  );
}
