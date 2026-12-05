"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Project } from "@/types/project";
import {
  ExternalLink,
  CheckCircle2,
  ArrowRight,
  ChevronDown,
  Minus,
} from "lucide-react";
import { ChromeIcon, GithubIcon } from "@/components/BrandIcons";
import { ProjectIcon } from "@/components/ProjectIcon";
import { Language, DICTIONARY } from "@/data/i18n";

interface SpotlightShowcaseProps {
  featuredProjects: Project[];
  onOpenDetails: (project: Project) => void;
  onScrollToCatalog: () => void;
  language: Language;
  isAdmin?: boolean;
  onRemoveFlagship?: (project: Project) => void;
}

export const SpotlightShowcase: React.FC<SpotlightShowcaseProps> = ({
  featuredProjects,
  onOpenDetails,
  onScrollToCatalog,
  language,
  isAdmin = false,
  onRemoveFlagship,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const t = DICTIONARY[language].spotlight;

  if (!featuredProjects || featuredProjects.length === 0) return null;

  const safeIndex = Math.min(activeIndex, featuredProjects.length - 1);
  const current = featuredProjects[safeIndex] || featuredProjects[0];

  return (
    <section
      id="spotlight"
      className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 min-h-[calc(100dvh-3.5rem-env(safe-area-inset-top))] sm:min-h-[calc(100dvh-4rem-env(safe-area-inset-top))] flex flex-col justify-between gap-8 sm:gap-10 py-6 sm:py-12 scroll-mt-[calc(3.5rem+env(safe-area-inset-top))] sm:scroll-mt-[calc(4rem+env(safe-area-inset-top))]"
    >
      <div className="my-auto w-full">
        {/* Main Spotlight Card Container: Neutral zinc-charcoal gradient with top-down lighting & subtle copper warmth */}
        <div className="relative overflow-hidden rounded-3xl border border-white/[0.09] bg-gradient-to-b from-zinc-900/80 via-zinc-950/90 to-[#07080b]/95 p-5 sm:p-9 lg:p-11 backdrop-blur-xl shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08),0_24px_60px_-15px_rgba(0,0,0,0.75)]">
          {/* Subtle top-left copper ambient light connecting to Hero */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 -left-24 h-72 w-72 rounded-full bg-[#C76C6A]/[0.08] blur-[110px]"
          />

          {/* Top Bar: Category Pill & Project Switcher */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 sm:gap-4 border-b border-white/5 pb-4 sm:pb-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="flex h-2 w-2 rounded-full bg-[#C76C6A]" />
              <span className="font-mono text-xs font-semibold tracking-wider text-zinc-300 uppercase">
                {t.flagshipBadge}
              </span>
              <span className="text-zinc-600">&bull;</span>
              <span className="rounded-lg border border-white/10 bg-zinc-900/80 px-2.5 py-1 text-xs font-mono text-zinc-300">
                {DICTIONARY[language].categories[current.category] || current.categoryLabel}
              </span>
              {current.badge && (
                <span className="rounded-lg border border-[#C76C6A]/30 bg-[#C76C6A]/15 px-2.5 py-1 text-xs font-mono text-white">
                  {current.badge}
                </span>
              )}
            </div>

            {/* Project Switcher & Admin Remove Button */}
            <div className="flex max-w-full items-center gap-2">
              {featuredProjects.length > 1 && (
                <div className="flex max-w-full items-center gap-1.5 overflow-x-auto rounded-xl border border-white/10 bg-zinc-950 p-1">
                  {featuredProjects.map((proj, idx) => (
                    <button
                      key={proj.id}
                      onClick={() => setActiveIndex(idx)}
                      className={`whitespace-nowrap rounded-lg px-3 py-1 text-xs font-medium transition-all ${
                        safeIndex === idx
                          ? "border border-[#C76C6A]/50 bg-[#C76C6A]/15 text-white shadow-sm"
                          : "text-zinc-400 hover:text-zinc-200"
                      }`}
                    >
                      {proj.title}
                    </button>
                  ))}
                </div>
              )}

              {isAdmin && onRemoveFlagship && (
                <button
                  type="button"
                  onClick={() => onRemoveFlagship(current)}
                  title={
                    language === "de"
                      ? "Aus Flagship entfernen"
                      : "Remove from Flagship"
                  }
                  aria-label="Remove from Flagship"
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#C76C6A]/50 bg-[#C76C6A]/20 text-[#C76C6A] transition-all hover:bg-rose-500/25 hover:text-white"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* 2-Column Content */}
          <div className="relative z-10 mt-7 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            {/* Left Column: Narrative */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-start gap-4">
                <ProjectIcon icon={current.icon} title={current.title} size="lg" className="mt-0.5" />
                <div className="min-w-0">
                  <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
                    {current.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-300 sm:text-base">
                    {current.tagline}
                  </p>
                </div>
              </div>

              {/* Problem & Solution Editorial Columns (De-boxed) */}
              <div className="grid gap-6 sm:grid-cols-2 border-t border-white/[0.07] pt-5">
                <div>
                  <div className="flex items-center gap-1.5 font-mono text-[10px] text-[#C76C6A] uppercase tracking-wider font-semibold">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#C76C6A]" />
                    {t.problemTitle}
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-300">
                    {current.problemStatement}
                  </p>
                </div>

                <div>
                  <div className="flex items-center gap-1.5 font-mono text-[10px] text-[#869eb8] uppercase tracking-wider font-semibold">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#869eb8]" />
                    {t.solutionTitle}
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-300">
                    {current.technicalSolution}
                  </p>
                </div>
              </div>

              {/* Tech Stack Chips */}
              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                <span className="text-[11px] font-mono text-zinc-400 mr-1">
                  {t.techTitle}
                </span>
                {current.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-white/10 bg-zinc-900/75 px-2.5 py-0.5 text-xs font-mono text-zinc-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Right Column: Highlights & Actions */}
            <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-white/10 bg-gradient-to-b from-zinc-900/60 to-zinc-950/95 p-6 space-y-5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)]">
              <div>
                <div className="flex items-center justify-between border-b border-white/5 pb-3">
                  <span className="font-mono text-xs font-semibold text-zinc-200 uppercase tracking-wider">
                    {t.archTitle}
                  </span>
                  <span className="font-mono text-xs text-[#C76C6A] font-medium tabular-nums">
                    {current.stats?.version || "v1.0.0"}
                  </span>
                </div>

                <div className="mt-3.5 space-y-2.5">
                  {current.architectureHighlights.slice(0, 3).map((item, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-zinc-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C76C6A]" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                {current.stats && (
                  <div className="mt-4 grid grid-cols-2 gap-2 rounded-xl border border-white/5 bg-black/50 p-2.5 text-center">
                    {current.stats.users && (
                      <div>
                        <div className="text-[10px] text-zinc-400">{t.users}</div>
                        <div className="text-xs font-semibold text-white">
                          {current.stats.users}
                        </div>
                      </div>
                    )}
                    {current.stats.rating && (
                      <div>
                        <div className="text-[10px] text-zinc-400">{t.rating}</div>
                        <div className="text-xs font-semibold text-amber-300">
                          {current.stats.rating}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div className="space-y-2 pt-2 border-t border-white/5">
                <button
                  onClick={() => onOpenDetails(current)}
                  className="group flex w-full items-center justify-center gap-2 rounded-xl border border-[#C76C6A]/50 bg-gradient-to-r from-[#C76C6A]/20 via-zinc-900/80 to-zinc-900 px-4 py-2.5 text-xs font-semibold text-white transition-all hover:border-[#C76C6A] hover:from-[#C76C6A]/30 hover:to-zinc-800"
                >
                  <span>{t.openCaseStudy}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#C76C6A] transition-transform group-hover:translate-x-1" />
                </button>

                {current.clientSolutionId && (
                  <Link
                    href={`/solutions#${current.clientSolutionId}`}
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#C76C6A]/40 bg-[#C76C6A]/10 px-4 py-2 text-xs font-medium text-zinc-100 transition-colors hover:bg-[#C76C6A]/20"
                  >
                    <span>{DICTIONARY[language].nav.solutions}</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#C76C6A]" />
                  </Link>
                )}

                <div className="flex gap-2">
                  {current.links.chromeWebStore && (
                    <a
                      href={current.links.chromeWebStore}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-zinc-900/60 py-2 text-xs font-medium text-zinc-300 transition-colors hover:border-[#324254] hover:bg-[#1C252F]/85 hover:text-white"
                    >
                      <ChromeIcon className="h-3.5 w-3.5 text-[#869eb8]" />
                      <span>{t.chromeStore}</span>
                    </a>
                  )}
                  {current.links.demoUrl && (
                    <a
                      href={current.links.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-zinc-900/60 py-2 text-xs font-medium text-zinc-300 transition-colors hover:border-[#324254] hover:bg-[#1C252F]/85 hover:text-white"
                    >
                      <ExternalLink className="h-3.5 w-3.5 text-[#869eb8]" />
                      <span>{t.liveDemo}</span>
                    </a>
                  )}
                  {current.links.githubUrl && (
                    <a
                      href={current.links.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`GitHub Repository: ${current.title}`}
                      className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-zinc-900/60 text-zinc-400 transition-colors hover:border-white/20 hover:text-white"
                      title="GitHub Repository"
                    >
                      <GithubIcon className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Unified Single Scroll-Down Button (Identical styling to Hero) */}
      <div className="mx-auto flex shrink-0 flex-col items-center pt-2 pb-2 sm:pb-4 text-zinc-500">
        <button
          onClick={onScrollToCatalog}
          className="group flex items-center gap-2 rounded-xl border border-white/10 bg-zinc-900/60 px-5 py-2.5 text-xs font-medium text-zinc-300 shadow-sm transition-all hover:border-white/25 hover:bg-zinc-800 hover:text-white"
        >
          <span>{t.scrollPrompt}</span>
          <ChevronDown className="h-4 w-4 text-[#C76C6A] transition-transform group-hover:translate-y-0.5" />
        </button>
      </div>
    </section>
  );
};
