"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Project } from "@/types/project";
import {
  X,
  ExternalLink,
  CheckCircle2,
  Play,
  Maximize2,
  Coffee,
  Image as ImageIcon,
  ArrowUpRight,
} from "lucide-react";
import { ChromeIcon, GithubIcon } from "@/components/BrandIcons";
import { ProjectIcon } from "@/components/ProjectIcon";
import { Language, DICTIONARY } from "@/data/i18n";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  onOpenSponsor?: () => void;
  language: Language;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onOpenSponsor,
  language,
}) => {
  const [activeTab, setActiveTab] = useState<"overview" | "sandbox" | "screenshots">("overview");
  const [selectedShot, setSelectedShot] = useState(0);
  const t = DICTIONARY[language].modal;
  const tCat = DICTIONARY[language].categories;

  useEffect(() => {
    setActiveTab("overview");
    setSelectedShot(0);
  }, [project?.id]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 pt-[max(0.75rem,env(safe-area-inset-top))] pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:p-6 lg:p-8">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Modal Dialog Box */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        className="relative z-10 flex max-h-[88dvh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-zinc-900/95 via-zinc-950 to-[#07080b] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.07),0_25px_50px_-12px_rgba(0,0,0,0.85)]"
      >
        {/* Header */}
        <div className="flex items-start justify-between border-b border-white/10 bg-zinc-900/70 p-5 sm:p-6 backdrop-blur-xl">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md border border-white/10 bg-white/5 px-2.5 py-0.5 text-xs font-mono tracking-wide text-zinc-300 uppercase">
                {tCat[project.category] || project.categoryLabel}
              </span>
              {project.badge && (
                <span className="rounded-md border border-brand-copper/30 bg-brand-copper/10 px-2.5 py-0.5 text-xs font-medium text-brand-copperLight">
                  {project.badge}
                </span>
              )}
              <span className="flex items-center gap-1.5 rounded-md border border-[#324254] bg-[#1C252F]/85 px-2 py-0.5 text-xs text-[#a5b9cf]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#869eb8]" />
                {project.statusLabel || t.statusLive}
              </span>
            </div>

            <div className="mt-3 flex items-start gap-3.5">
              <ProjectIcon icon={project.icon} title={project.title} size="md" className="mt-0.5" />
              <div className="min-w-0">
                <h2 id="project-modal-title" className="text-xl font-bold text-white sm:text-2xl">
                  {project.title}
                </h2>
                <p className="mt-1 text-xs text-zinc-400 sm:text-sm">
                  {project.tagline}
                </p>
              </div>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label={t.close}
            className="rounded-xl border border-white/10 bg-zinc-900/60 p-2 text-zinc-400 hover:border-white/20 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation Tabs (Overview vs Live Sandbox vs Screenshots) */}
        {(project.sandboxPreview?.enabled || (project.screenshots && project.screenshots.length > 0)) && (
          <div className="flex border-b border-white/10 bg-zinc-950/40 px-6 overflow-x-auto">
            <button
              onClick={() => setActiveTab("overview")}
              className={`whitespace-nowrap border-b-2 py-2.5 px-3 text-xs font-medium transition-colors ${
                activeTab === "overview"
                  ? "border-brand-copper text-brand-copperLight"
                  : "border-transparent text-zinc-400 hover:text-zinc-200"
              }`}
            >
              {t.tabOverview}
            </button>
            {project.sandboxPreview?.enabled && (
              <button
                onClick={() => setActiveTab("sandbox")}
                className={`whitespace-nowrap flex items-center gap-1.5 border-b-2 py-2.5 px-3 text-xs font-medium transition-colors ${
                  activeTab === "sandbox"
                    ? "border-brand-copper text-brand-copperLight"
                    : "border-transparent text-zinc-400 hover:text-zinc-200"
                }`}
              >
                <Play className="h-3 w-3 text-[#869eb8]" />
                <span>{t.tabSandbox}</span>
              </button>
            )}
            {project.screenshots && project.screenshots.length > 0 && (
              <button
                onClick={() => setActiveTab("screenshots")}
                className={`whitespace-nowrap flex items-center gap-1.5 border-b-2 py-2.5 px-3 text-xs font-medium transition-colors ${
                  activeTab === "screenshots"
                    ? "border-brand-copper text-brand-copperLight"
                    : "border-transparent text-zinc-400 hover:text-zinc-200"
                }`}
              >
                <ImageIcon className="h-3 w-3 text-[#C76C6A]" />
                <span>{t.tabScreenshots} ({project.screenshots.length})</span>
              </button>
            )}
          </div>
        )}

        {/* Content Body */}
        <div className="overflow-y-auto p-5 sm:p-6 space-y-6">
          {activeTab === "overview" ? (
            <>
              {/* Chrome Web Store Highlight Banner */}
              {project.links.chromeWebStore && (
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3.5 rounded-xl border border-white/10 bg-gradient-to-r from-zinc-900/90 via-zinc-900/70 to-zinc-950/80 p-4 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-zinc-900 text-zinc-200">
                      <ChromeIcon className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-white">
                        {language === "de" ? "Google Chrome Web Store" : "Google Chrome Web Store"}
                      </div>
                      <div className="text-[11px] text-zinc-400">
                        {language === "de"
                          ? "Offiziell im Chrome Web Store verfügbar & verifiziert"
                          : "Officially published & verified on the Chrome Web Store"}
                      </div>
                    </div>
                  </div>
                  <a
                    href={project.links.chromeWebStore}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 rounded-lg border border-[#C76C6A]/50 bg-[#C76C6A] px-4 py-2 text-xs font-semibold text-white transition-all hover:brightness-110 whitespace-nowrap"
                  >
                    <span>{language === "de" ? "Im Web Store öffnen" : "Open in Web Store"}</span>
                    <ExternalLink className="h-3.5 w-3.5 text-white" />
                  </a>
                </div>
              )}

              {/* Problem Statement */}
              <div className="border-l border-[#C76C6A]/50 pl-4 py-1">
                <div className="text-xs font-mono uppercase tracking-wider text-[#C76C6A] font-semibold">
                  {t.problemTitle}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                  {project.problemStatement}
                </p>
              </div>

              {/* Technical Solution */}
              <div className="border-l border-[#324254] pl-4 py-1">
                <div className="text-xs font-mono uppercase tracking-wider text-[#869eb8] font-semibold">
                  {t.solutionTitle}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                  {project.technicalSolution}
                </p>
              </div>

              {/* Architecture Highlights */}
              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400 font-semibold">
                  {t.archTitle}
                </h4>
                <div className="mt-3 grid gap-2.5">
                  {project.architectureHighlights.map((highlight, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-2.5 rounded-lg border border-white/5 bg-zinc-900/40 p-2.5 text-xs text-zinc-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C76C6A]" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Stack */}
              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400 font-semibold">
                  {t.techTitle}
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/10 bg-zinc-900/80 px-2.5 py-1 text-xs font-mono text-zinc-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Support Callout inside the Case Study */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 rounded-xl border border-brand-copper/30 bg-brand-copper/10 p-4 text-xs">
                <div className="flex items-center gap-2.5 text-zinc-300">
                  <Coffee className="h-4 w-4 text-brand-copper shrink-0" />
                  <span>{t.supportPrompt}</span>
                </div>
                <a
                  href="https://buymeacoffee.com/mellowsolutions"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-brand-copper/50 bg-brand-copper px-3 py-1.5 text-xs font-semibold text-white whitespace-nowrap shadow-glow-copper/20 hover:brightness-110"
                >
                  {t.supportBtn}
                </a>
              </div>
            </>
          ) : activeTab === "sandbox" ? (
            /* Live Sandbox Preview Tab */
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs text-zinc-400">
                <span>{t.sandboxTitle}</span>
                {project.sandboxPreview?.embedUrl && (
                  <a
                    href={project.sandboxPreview.embedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-[#C76C6A] hover:underline"
                  >
                    <span>{t.openInNewTab}</span>
                    <Maximize2 className="h-3 w-3" />
                  </a>
                )}
              </div>
              <div className="relative h-[55dvh] sm:h-[450px] w-full overflow-hidden rounded-xl border border-white/10 bg-zinc-950">
                {project.sandboxPreview?.embedUrl ? (
                  <iframe
                    src={project.sandboxPreview.embedUrl}
                    title={project.title}
                    className="h-full w-full border-0"
                    sandbox="allow-scripts allow-same-origin allow-forms"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-xs text-zinc-500">
                    {t.noEmbedUrl}
                  </div>
                )}
              </div>
            </div>
          ) : (
            /* Screenshots Gallery Tab */
            <div className="space-y-3">
              {(() => {
                const shots = project.screenshots || [];
                const activeSrc = shots[selectedShot] || shots[0];
                if (!activeSrc) return null;

                return (
                  <>
                    <div className="flex items-center justify-between text-xs text-zinc-400">
                      <span className="font-mono tabular-nums">
                        {selectedShot + 1} / {shots.length}
                      </span>
                      <a
                        href={activeSrc}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#C76C6A] hover:underline"
                      >
                        <span>{t.openInNewTab}</span>
                        <Maximize2 className="h-3 w-3" />
                      </a>
                    </div>

                    <div className="flex min-h-[260px] max-h-[420px] w-full items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#07080b] p-3">
                      <img
                        src={activeSrc}
                        alt={`${project.title} Screenshot ${selectedShot + 1}`}
                        className="max-h-[390px] w-auto max-w-full rounded-lg object-contain"
                      />
                    </div>

                    {shots.length > 1 && (
                      <div className="flex items-center gap-2 overflow-x-auto pt-1">
                        {shots.map((src, idx) => (
                          <button
                            key={idx}
                            onClick={() => setSelectedShot(idx)}
                            className={`relative h-14 w-24 shrink-0 overflow-hidden rounded-lg border bg-[#07080b] transition-all ${
                              selectedShot === idx
                                ? "border-[#C76C6A] ring-1 ring-[#C76C6A]/50"
                                : "border-white/10 opacity-60 hover:opacity-100"
                            }`}
                          >
                            <img
                              src={src}
                              alt={`${project.title} Thumbnail ${idx + 1}`}
                              className="h-full w-full object-cover"
                            />
                          </button>
                        ))}
                      </div>
                    )}
                  </>
                );
              })()}
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-zinc-900/70 p-4 sm:p-6 backdrop-blur-xl">
          <div className="flex flex-wrap gap-2">
            {project.links.chromeWebStore && (
              <a
                href={project.links.chromeWebStore}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 rounded-xl border border-white/10 bg-zinc-900/80 px-3.5 py-2 text-xs font-medium text-white transition-all hover:border-[#324254] hover:bg-[#1C252F]/85"
              >
                <ChromeIcon className="h-4 w-4 text-[#869eb8]" />
                <span>{t.chromeStore}</span>
              </a>
            )}

            {project.links.demoUrl && (
              <a
                href={project.links.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 rounded-xl border border-white/10 bg-zinc-900/80 px-3.5 py-2 text-xs font-medium text-white transition-all hover:border-[#324254] hover:bg-[#1C252F]/85"
              >
                <ExternalLink className="h-4 w-4 text-[#869eb8]" />
                <span>{t.liveDemo}</span>
              </a>
            )}

            {project.links.githubUrl && (
              <a
                href={project.links.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 rounded-xl border border-white/10 bg-zinc-900/80 px-3.5 py-2 text-xs font-medium text-zinc-300 transition-all hover:border-white/20 hover:text-white"
              >
                <GithubIcon className="h-4 w-4" />
                <span>{t.sourceCode}</span>
              </a>
            )}
          </div>

          <div className="flex items-center gap-2">
            <Link
              href={`/projects/${project.id}`}
              className="flex items-center gap-1.5 rounded-xl border border-white/10 bg-zinc-900/60 px-3.5 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-[#C76C6A]/50 hover:text-white"
            >
              <span>{t.openDirectPage}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <button
              onClick={onClose}
              className="rounded-xl border border-white/10 bg-zinc-900/60 px-4 py-2 text-xs text-zinc-300 hover:bg-zinc-800 hover:text-white"
            >
              {t.close}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
