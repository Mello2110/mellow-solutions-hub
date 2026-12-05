"use client";

import React, { useState, useEffect } from "react";
import { X, Coffee, Check, ExternalLink } from "lucide-react";
import { Language, DICTIONARY } from "@/data/i18n";

interface SponsorModalProps {
  isOpen: boolean;
  onClose: () => void;
  language?: Language;
}

export const SponsorModal: React.FC<SponsorModalProps> = ({
  isOpen,
  onClose,
  language = "en",
}) => {
  const [copied, setCopied] = useState(false);
  const t = DICTIONARY[language].sponsor;
  const coffeeUrl = "https://buymeacoffee.com/mellowsolutions";

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(coffeeUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1rem,env(safe-area-inset-bottom))] sm:p-6">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="sponsor-modal-title"
        className="relative z-10 max-h-[88dvh] w-full max-w-lg overflow-y-auto rounded-2xl border border-white/10 bg-gradient-to-b from-zinc-900/95 via-zinc-950 to-[#07080b] p-5 sm:p-6 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.07),0_25px_50px_-12px_rgba(0,0,0,0.85)]"
      >
        {/* Header Bar */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-brand-copper/30 bg-brand-copper/15 text-brand-copper shadow-glow-copper/20">
              <Coffee className="h-5 w-5" />
            </div>
            <div>
              <h3 id="sponsor-modal-title" className="text-base font-bold text-white">
                {t.title}
              </h3>
              <p className="text-xs text-zinc-400">
                {t.subtitle}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Close"
            className="rounded-xl border border-white/10 bg-zinc-900/60 p-2 text-zinc-400 hover:border-white/20 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body Text */}
        <div className="mt-5 space-y-3.5 text-xs leading-relaxed text-zinc-300">
          <p>
            {t.p1}
          </p>
          <div className="rounded-xl border border-white/5 bg-zinc-950/60 p-3.5 text-zinc-400">
            <div className="font-mono text-[11px] text-brand-copperLight font-semibold uppercase tracking-wider mb-1">
              {t.whyTitle}
            </div>
            <ul className="list-disc pl-4 space-y-1 text-[11px]">
              {t.reasons.map((reason, idx) => (
                <li key={idx}>{reason}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Primary CTA Button: Buy Me a Coffee */}
        <div className="mt-6 flex flex-col gap-2.5">
          <a
            href={coffeeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-center gap-2 rounded-xl border border-brand-copper/50 bg-gradient-to-r from-brand-copper to-[#b85b59] px-4 py-3 text-xs font-semibold text-white shadow-glow-copper/30 transition-all hover:scale-[1.01] hover:brightness-110"
          >
            <Coffee className="h-4 w-4" />
            <span>{t.coffeeButton}</span>
            <ExternalLink className="h-3.5 w-3.5 opacity-70 group-hover:opacity-100" />
          </a>

          <button
            onClick={handleCopy}
            className="flex items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-zinc-900/60 py-2.5 text-xs text-zinc-400 transition-colors hover:border-white/20 hover:text-white"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-500" />
                <span className="text-emerald-500">{t.copied}</span>
              </>
            ) : (
              <span>{t.copyButton}</span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
