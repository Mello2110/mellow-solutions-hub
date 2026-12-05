"use client";

import React, { useState, useEffect } from "react";
import { Project } from "@/types/project";
import {
  Search,
  X,
  Terminal,
  ExternalLink,
  ChevronRight,
  Layers,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import { Language, DICTIONARY } from "@/data/i18n";

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  projects: Project[];
  onSelectProject: (project: Project) => void;
  onOpenAdmin?: () => void;
  isAdmin?: boolean;
  language?: Language;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  projects,
  onSelectProject,
  onOpenAdmin,
  isAdmin = false,
  language = "en",
}) => {
  const [query, setQuery] = useState("");
  const t = DICTIONARY[language].commandPalette;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (isOpen) {
          onClose();
        } else {
          setQuery("");
        }
      } else if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filtered = projects.filter((p) => {
    const q = query.toLowerCase();
    return (
      p.title.toLowerCase().includes(q) ||
      p.tagline.toLowerCase().includes(q) ||
      p.categoryLabel.toLowerCase().includes(q) ||
      p.techStack.some((t) => t.toLowerCase().includes(q))
    );
  });

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-[calc(4.5rem+env(safe-area-inset-top))] sm:p-6 sm:pt-20">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-md"
        onClick={onClose}
      />

      {/* Palette Panel */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label={t.placeholder}
        className="relative z-10 w-full max-w-2xl overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-zinc-900/95 via-zinc-950 to-[#07080b] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.07),0_25px_50px_-12px_rgba(0,0,0,0.85)]"
      >
        {/* Search Input Bar */}
        <div className="flex items-center border-b border-white/10 px-4 py-3.5 bg-zinc-900/70">
          <Search className="h-5 w-5 text-[#C76C6A] shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.placeholder}
            className="ml-3 w-full bg-transparent text-sm text-white placeholder-zinc-500 focus:outline-none"
          />
          <kbd className="hidden sm:inline-block rounded border border-white/10 bg-zinc-800 px-2 py-0.5 text-[10px] font-mono text-zinc-400">
            ESC
          </kbd>
          <button
            onClick={onClose}
            aria-label="Close"
            className="sm:hidden rounded-lg border border-white/10 bg-zinc-800/80 p-1.5 text-zinc-400 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-[55dvh] sm:max-h-80 overflow-y-auto p-2">
          {(() => {
            const normalized = query.trim().toLowerCase();
            const showAdminAction =
              Boolean(onOpenAdmin) &&
              (normalized === "admin" || normalized.startsWith(">"));

            if (filtered.length === 0 && !showAdminAction) {
              return (
                <div className="py-8 text-center text-xs text-zinc-400">
                  {t.noResults(query)}
                </div>
              );
            }

            return (
              <div className="space-y-1">
                {filtered.length > 0 && (
                  <>
                    <div className="px-3 py-1.5 text-[10px] font-mono tabular-nums uppercase tracking-wider text-zinc-400">
                      {t.productsCount(filtered.length)}
                    </div>
                    {filtered.map((proj) => (
                      <button
                        key={proj.id}
                        onClick={() => {
                          onSelectProject(proj);
                          onClose();
                        }}
                        className="group flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-zinc-900/80 hover:text-white"
                      >
                        <div className="flex items-center gap-3">
                          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-zinc-900 text-zinc-400 group-hover:border-[#C76C6A]/50 group-hover:text-[#C76C6A]">
                            <Terminal className="h-4 w-4" />
                          </div>
                          <div>
                            <div className="text-xs font-semibold text-white group-hover:text-white">
                              {proj.title}
                            </div>
                            <div className="text-[11px] text-zinc-400 line-clamp-1">
                              {proj.tagline}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="rounded border border-white/10 bg-white/5 px-1.5 py-0.5 text-[10px] font-mono text-zinc-400">
                            {proj.categoryLabel}
                          </span>
                          <ArrowRight className="h-3.5 w-3.5 text-zinc-500 opacity-0 group-hover:opacity-100 group-hover:text-[#C76C6A] transition-opacity" />
                        </div>
                      </button>
                    ))}
                  </>
                )}

                {showAdminAction && onOpenAdmin && (
                  <button
                    onClick={() => {
                      onClose();
                      onOpenAdmin();
                    }}
                    className="group flex w-full items-center justify-between rounded-xl border border-[#C76C6A]/30 bg-[#C76C6A]/10 px-3 py-2.5 text-left transition-colors hover:bg-[#C76C6A]/20"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#C76C6A]/40 bg-[#C76C6A]/15 text-[#C76C6A]">
                        <ShieldCheck className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-white">
                          {isAdmin
                            ? language === "de"
                              ? "Admin-Modus beenden"
                              : "Exit Admin Mode"
                            : language === "de"
                              ? "Admin-Modus aktivieren"
                              : "Unlock Admin Mode"}
                        </div>
                        <div className="text-[11px] text-zinc-400">
                          {language === "de"
                            ? "Flagship-Projekte live hinzufügen oder entfernen"
                            : "Add or remove Flagship projects live"}
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="h-3.5 w-3.5 text-[#C76C6A]" />
                  </button>
                )}
              </div>
            );
          })()}
        </div>

        {/* Footer Hint */}
        <div className="flex items-center justify-between border-t border-white/5 bg-zinc-950/90 px-4 py-2 text-[11px] text-zinc-400">
          <span>{t.footerHint}</span>
          <span className="font-mono">Mellow Solutions Hub</span>
        </div>
      </div>
    </div>
  );
};
