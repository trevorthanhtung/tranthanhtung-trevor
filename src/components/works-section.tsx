"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Download } from "lucide-react";
import { portfolioConfig, type LabProject } from "@/data/portfolio";
import { useTranslation } from "@/components/providers/locale-provider";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TiltCard } from "@/components/tilt-card";
import { Reveal } from "@/components/motion-reveal";
import { Magnetic } from "@/components/magnetic";
import { GitHubIcon } from "@/components/brand-icons";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export function WorksSection() {
  const { locale, t } = useTranslation();
  const [activeProject, setActiveProject] = useState<LabProject | null>(null);

  useEffect(() => {
    const handleSelectFromCommand = (event: Event) => {
      const id = (event as CustomEvent<string>).detail;
      const found = portfolioConfig.projects.find((p) => p.id === id);
      if (found) {
        setActiveProject(found);
      }
    };

    window.addEventListener("tt:select-project", handleSelectFromCommand);
    return () =>
      window.removeEventListener("tt:select-project", handleSelectFromCommand);
  }, []);

  return (
    <section
      id="works"
      className="border-b border-zinc-200/80 py-16 dark:border-slate-800/70 sm:py-24"
    >
      <div className="fold-container">
        <Reveal>
          <div className="mb-10">
            <p className="font-mono text-xs uppercase tracking-wider text-zinc-500 dark:text-slate-400">
              {t.works.eyebrow}
            </p>
            <h2 className="font-display mt-2 text-2xl font-semibold tracking-tight text-zinc-900 dark:text-slate-100 sm:text-4xl">
              {t.works.title}
            </h2>
            <p className="widget-hide mt-2 max-w-prose text-sm text-zinc-600 dark:text-slate-400">
              {t.works.subtitle}
            </p>
          </div>
        </Reveal>

        <div className="hinge-grid grid grid-cols-1 gap-6 md:grid-cols-2">
          {portfolioConfig.projects.map((project, idx) => {
            const indexLabel = String(idx + 1).padStart(2, "0");
            const isBanner = Boolean(project.coverImage);

            return (
              <Reveal
                key={project.id}
                delay={Math.min(idx * 0.08, 0.24)}
                y={22}
                className={cn("h-full", project.featured && "md:col-span-2")}
              >
                <TiltCard
                  maxTilt={4}
                  onClick={() => setActiveProject(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveProject(project);
                    }
                  }}
                  className="group flex h-full cursor-pointer flex-col justify-between rounded-md border border-zinc-200 bg-white p-5 transition-colors hover:border-zinc-400 dark:border-slate-800/80 dark:bg-[#0c1018] dark:hover:border-slate-600 sm:p-6"
                >
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-400 dark:text-slate-500">
                        {indexLabel} - {project.category}
                      </span>
                      <span className="font-mono text-[11px] text-zinc-400 dark:text-slate-500">
                        {project.year}
                      </span>
                    </div>

                    {isBanner && project.coverImage ? (
                      <>
                        <div className="widget-hide relative h-48 w-full overflow-hidden rounded-sm border border-zinc-200 bg-[#06080e] dark:border-slate-800/80 sm:h-64">
                          <Image
                            src={project.coverImage}
                            alt={project.title[locale]}
                            fill
                            unoptimized
                            className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                          />
                        </div>

                        <div>
                          <h3 className="font-display text-xl font-semibold tracking-tight text-zinc-900 dark:text-slate-100 sm:text-2xl">
                            {project.title[locale]}
                          </h3>
                          <p className="widget-hide mt-1.5 max-w-2xl text-sm leading-relaxed text-zinc-600 dark:text-slate-400">
                            {project.tagline[locale]}
                          </p>
                        </div>
                      </>
                    ) : (
                      <div className="flex items-start gap-4 pt-1">
                        {project.logoImage ? (
                          <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg border border-zinc-200 bg-white p-1.5 transition-transform duration-300 group-hover:scale-105 dark:border-slate-700/80 sm:h-16 sm:w-16">
                            <div className="relative h-full w-full">
                              <Image
                                src={project.logoImage}
                                alt={project.title[locale]}
                                fill
                                unoptimized
                                className="object-contain"
                              />
                            </div>
                          </div>
                        ) : null}

                        <div className="min-w-0 flex-1">
                          <h3 className="font-display text-xl font-semibold tracking-tight text-zinc-900 dark:text-slate-100">
                            {project.title[locale]}
                          </h3>
                          <p className="widget-hide mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-slate-400 sm:text-sm">
                            {project.tagline[locale]}
                          </p>
                        </div>
                      </div>
                    )}

                    <p className="widget-hide border-y border-zinc-200/70 py-2.5 font-mono text-[11px] text-zinc-500 dark:border-slate-800/70 dark:text-slate-400">
                      {project.highlights[locale].join(" - ")}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-col gap-3">
                    <div className="widget-hide flex flex-wrap gap-1.5">
                      {project.stack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-sm bg-zinc-100 px-2 py-0.5 font-mono text-[10px] text-zinc-600 dark:bg-slate-900 dark:text-slate-400"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-1">
                      {project.downloadUrl ? (
                        <a
                          href={project.downloadUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-zinc-900 hover:underline dark:text-slate-100"
                        >
                          <Download className="h-3.5 w-3.5" />
                          <span>{t.works.downloadExe}</span>
                        </a>
                      ) : project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 font-mono text-xs font-medium text-zinc-900 hover:underline dark:text-slate-100"
                        >
                          <span>{t.works.openLive}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      ) : project.repoUrl ? (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-zinc-900 hover:underline dark:text-slate-100"
                        >
                          <GitHubIcon className="h-3.5 w-3.5" />
                          <span>{t.works.sourceCode}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      ) : (
                        <span className="font-mono text-xs text-zinc-500 dark:text-slate-400">
                          {t.works.inspectHint}
                        </span>
                      )}

                      <div className="flex items-center gap-2">
                        {(project.liveUrl || project.downloadUrl) && project.repoUrl ? (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            aria-label={`${project.title[locale]} ${t.works.sourceCode}`}
                            className="rounded-sm p-1 text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-slate-400 dark:hover:bg-slate-900 dark:hover:text-slate-100"
                          >
                            <GitHubIcon className="h-3.5 w-3.5" />
                          </a>
                        ) : null}
                        {project.liveUrl || project.downloadUrl || project.repoUrl ? (
                          <span className="font-mono text-[11px] text-zinc-400 group-hover:text-zinc-700 dark:text-slate-500 dark:group-hover:text-slate-300">
                            {t.works.inspectHint}
                          </span>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>

      <Dialog
        open={Boolean(activeProject)}
        onOpenChange={(open) => {
          if (!open) setActiveProject(null);
        }}
      >
        <DialogContent className="dark:border-slate-800 dark:bg-[#0c1018]">
          {activeProject ? (
            <>
              <DialogHeader>
                <span className="font-mono text-xs text-zinc-500 dark:text-slate-400">
                  {activeProject.category} - {activeProject.year}
                </span>
                <div className="flex items-center gap-3.5 pt-2">
                  {activeProject.logoImage ? (
                    <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-zinc-200 bg-white p-1 dark:border-slate-700/80">
                      <div className="relative h-full w-full">
                        <Image
                          src={activeProject.logoImage}
                          alt={activeProject.title[locale]}
                          fill
                          unoptimized
                          className="object-contain"
                        />
                      </div>
                    </div>
                  ) : null}
                  <div className="min-w-0">
                    <DialogTitle className="font-display text-xl">
                      {activeProject.title[locale]}
                    </DialogTitle>
                    <DialogDescription className="mt-1">
                      {activeProject.tagline[locale]}
                    </DialogDescription>
                  </div>
                </div>
              </DialogHeader>

              <div className="mt-4 flex flex-col gap-4">
                {activeProject.coverImage ? (
                  <div className="relative h-40 w-full overflow-hidden rounded-sm border border-zinc-200 bg-[#06080e] dark:border-slate-800">
                    <Image
                      src={activeProject.coverImage}
                      alt={activeProject.title[locale]}
                      fill
                      unoptimized
                      className="object-cover object-center"
                    />
                  </div>
                ) : null}

                <div>
                  <p className="mb-1 font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-slate-400">
                    {t.works.problemLabel}
                  </p>
                  <p className="text-sm leading-relaxed text-zinc-700 dark:text-slate-300">
                    {activeProject.problem[locale]}
                  </p>
                </div>

                <div>
                  <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-slate-400">
                    {t.works.stackLabel}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {activeProject.stack.map((tech) => (
                      <Badge key={tech} variant="outline" className="font-mono">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                {activeProject.liveUrl || activeProject.downloadUrl || activeProject.repoUrl ? (
                  <div className="flex flex-wrap items-center gap-2 border-t border-zinc-200 pt-4 dark:border-slate-800">
                    {activeProject.downloadUrl ? (
                      <Magnetic>
                        <a
                          href={activeProject.downloadUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Button type="button" size="sm" className="gap-1.5">
                            <Download className="h-3.5 w-3.5" />
                            <span>{t.works.downloadExe}</span>
                          </Button>
                        </a>
                      </Magnetic>
                    ) : null}

                    {activeProject.liveUrl ? (
                      <Magnetic>
                        <a
                          href={activeProject.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Button type="button" size="sm" className="gap-1.5">
                            <span>{t.works.openLive}</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </Button>
                        </a>
                      </Magnetic>
                    ) : null}

                    {activeProject.repoUrl ? (
                      <Magnetic>
                        <a
                          href={activeProject.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Button type="button" size="sm" variant="outline" className="gap-1.5">
                            <GitHubIcon className="h-3.5 w-3.5" />
                            <span>{t.works.sourceCode}</span>
                          </Button>
                        </a>
                      </Magnetic>
                    ) : null}
                  </div>
                ) : null}
              </div>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </section>
  );
}
