"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Download } from "lucide-react";
import { portfolioConfig, type LabProject } from "@/data/portfolio";
import { useTranslation } from "@/components/providers/locale-provider";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { GitHubIcon } from "@/components/brand-icons";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

function ScrollDepthStage({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });

  const rotateX = useTransform(scrollYProgress, [0, 1], [6, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.955, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [44, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [0.35, 1]);

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} style={{ perspective: "1200px" }} className={className}>
      <motion.div
        style={{
          rotateX,
          scale,
          y,
          opacity,
          transformOrigin: "center top",
          willChange: "transform, opacity",
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}

function ParallaxCinemaPlate({
  src,
  alt,
}: {
  src: string;
  alt: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const imgScale = useTransform(scrollYProgress, [0, 1], [1.09, 1.0]);
  const imgY = useTransform(scrollYProgress, [0, 1], [-18, 18]);

  return (
    <div
      ref={ref}
      className="relative aspect-[16/9] w-full overflow-hidden bg-[#07090e] lg:aspect-auto lg:h-full lg:min-h-[440px]"
    >
      <motion.div
        style={reduced ? undefined : { scale: imgScale, y: imgY }}
        className="absolute inset-0"
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority
          unoptimized
          className="object-cover object-center"
        />
      </motion.div>
    </div>
  );
}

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

  const featured = portfolioConfig.projects[0];
  const secondary = portfolioConfig.projects.slice(1);

  return (
    <section
      id="works"
      className="relative border-b border-[var(--border-hairline)] py-20 sm:py-28"
    >
      <div className="fold-container">
        <div className="mb-12 grid grid-cols-1 items-end gap-4 lg:mb-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs tabular-nums text-[var(--accent)]">
              {t.works.index} - {t.nav.works}
            </p>
            <h2 className="font-display mt-3 text-[clamp(2.25rem,5vw,4.25rem)] font-medium leading-[1.02] tracking-[-0.03em] text-[var(--text-primary)]">
              {t.works.title}
            </h2>
          </div>
          <p className="widget-hide max-w-md text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base lg:col-span-5 lg:justify-self-end lg:text-right">
            {t.works.subtitle}
          </p>
        </div>

        <div className="flex flex-col gap-8">
          {/* 01 - Featured Cinema Showcase: tiệm đêm. */}
          {featured ? (
            <ScrollDepthStage>
              <article className="stage-panel overflow-hidden rounded-md">
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  <div className="widget-hide lg:col-span-7">
                    {featured.coverImage ? (
                      <ParallaxCinemaPlate
                        src={featured.coverImage}
                        alt={featured.title[locale]}
                      />
                    ) : null}
                  </div>

                  <div className="flex flex-col justify-between gap-8 p-6 sm:p-8 lg:col-span-5 lg:border-l lg:border-[var(--border-hairline)] lg:p-10">
                    <div className="flex flex-col gap-5">
                      <div className="flex items-center justify-between gap-3 font-mono text-xs tabular-nums text-[var(--text-muted)]">
                        <span className="text-[var(--accent)]">
                          01 - {featured.category}
                        </span>
                        <span>{featured.year}</span>
                      </div>

                      <div className="flex items-center gap-3.5">
                        {featured.logoImage ? (
                          <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-md border border-[var(--border-hairline)] bg-[#07090e]">
                            <Image
                              src={featured.logoImage}
                              alt={featured.title[locale]}
                              fill
                              unoptimized
                              className="object-cover"
                            />
                          </div>
                        ) : null}
                        <h3 className="font-display text-3xl font-medium tracking-[-0.025em] text-[var(--text-primary)] sm:text-4xl">
                          {featured.title[locale]}
                        </h3>
                      </div>

                      <p className="text-base leading-relaxed text-[var(--text-primary)]">
                        {featured.tagline[locale]}
                      </p>

                      <p className="widget-hide text-sm leading-[1.7] text-[var(--text-secondary)]">
                        {featured.solution[locale]}
                      </p>

                      <p className="widget-hide border-y border-[var(--border-hairline)] py-3 font-mono text-xs text-[var(--text-secondary)]">
                        {featured.highlights[locale].join(" - ")}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div className="flex flex-wrap items-center gap-3">
                        {featured.liveUrl ? (
                          <a
                            href={featured.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={cn(
                              buttonVariants({ variant: "default", size: "default" })
                            )}
                          >
                            <span>{t.works.openYoutube}</span>
                            <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                          </a>
                        ) : null}
                        <button
                          type="button"
                          onClick={() => setActiveProject(featured)}
                          className={cn(
                            buttonVariants({ variant: "outline", size: "default" })
                          )}
                        >
                          {t.works.inspectHint}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </ScrollDepthStage>
          ) : null}

          {/* 02 & 03 - Secondary Works */}
          <div className="hinge-grid grid grid-cols-1 gap-8 lg:grid-cols-2">
            {secondary.map((project, idx) => {
              const indexLabel = String(idx + 2).padStart(2, "0");
              const bigMetric =
                project.id === "ontap-gplx"
                  ? { num: t.works.gplxStat, label: t.works.gplxStatLabel }
                  : { num: t.works.mosStat, label: t.works.mosStatLabel };

              return (
                <ScrollDepthStage key={project.id} className="h-full">
                  <article className="stage-panel flex h-full flex-col justify-between gap-8 rounded-md p-6 transition-colors duration-200 hover:border-[var(--border-strong)] sm:p-8 lg:p-10">
                    <div className="flex flex-col gap-6">
                      <div className="flex items-center justify-between gap-3 font-mono text-xs tabular-nums text-[var(--text-muted)]">
                        <span className="text-[var(--accent)]">
                          {indexLabel} - {project.category}
                        </span>
                        <span>{project.year}</span>
                      </div>

                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div className="flex items-center gap-3.5 sm:gap-4">
                          {project.logoImage ? (
                            <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-md border border-[var(--border-hairline)] bg-white p-1.5">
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
                          <h3 className="font-display text-3xl font-medium tracking-[-0.025em] text-[var(--text-primary)]">
                            {project.title[locale]}
                          </h3>
                        </div>

                        <div className="widget-hide text-right">
                          <p className="font-display text-[clamp(2.25rem,4vw,3.5rem)] font-medium leading-none tracking-[-0.04em] tabular-nums text-[var(--text-primary)]">
                            {bigMetric.num}
                          </p>
                          <p className="mt-1 font-mono text-[11px] text-[var(--text-muted)]">
                            {bigMetric.label}
                          </p>
                        </div>
                      </div>

                      <p className="text-base leading-relaxed text-[var(--text-secondary)]">
                        {project.tagline[locale]}
                      </p>

                      <div className="widget-hide flex flex-col gap-2 border-y border-[var(--border-hairline)] py-3.5">
                        <p className="font-mono text-xs tabular-nums text-[var(--text-primary)]">
                          {project.highlights[locale].join(" - ")}
                        </p>
                        <p className="font-mono text-xs text-[var(--text-muted)]">
                          {project.stack.join(" - ")}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2.5">
                        {project.downloadUrl ? (
                          <a
                            href={project.downloadUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={cn(
                              buttonVariants({ variant: "default", size: "default" })
                            )}
                          >
                            <Download className="h-4 w-4" strokeWidth={1.5} />
                            <span>{t.works.downloadExe}</span>
                          </a>
                        ) : project.liveUrl ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={cn(
                              buttonVariants({ variant: "default", size: "default" })
                            )}
                          >
                            <span>{t.works.openLive}</span>
                            <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                          </a>
                        ) : null}

                        {project.repoUrl ? (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={cn(
                              buttonVariants({ variant: "outline", size: "default" })
                            )}
                          >
                            <GitHubIcon className="h-4 w-4" />
                            <span>{t.works.sourceCode}</span>
                          </a>
                        ) : null}
                      </div>

                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="cursor-pointer font-mono text-xs text-[var(--text-secondary)] underline decoration-[var(--border-hairline)] underline-offset-4 transition-colors duration-150 hover:text-[var(--text-primary)]"
                      >
                        {t.works.inspectHint}
                      </button>
                    </div>
                  </article>
                </ScrollDepthStage>
              );
            })}
          </div>
        </div>
      </div>

      {/* Case Study Detail Modal */}
      <Dialog
        open={Boolean(activeProject)}
        onOpenChange={(open) => {
          if (!open) setActiveProject(null);
        }}
      >
        <DialogContent>
          {activeProject ? (
            <>
              <DialogHeader>
                <span className="font-mono text-xs tabular-nums text-[var(--accent)]">
                  {activeProject.category} - {activeProject.year}
                </span>
                <DialogTitle className="mt-1">
                  {activeProject.title[locale]}
                </DialogTitle>
                <DialogDescription className="mt-1">
                  {activeProject.tagline[locale]}
                </DialogDescription>
              </DialogHeader>

              <div className="mt-5 flex flex-col gap-4">
                {activeProject.coverImage ? (
                  <div className="relative aspect-[16/9] w-full overflow-hidden rounded-sm bg-[#07090e]">
                    <Image
                      src={activeProject.coverImage}
                      alt={activeProject.title[locale]}
                      fill
                      unoptimized
                      className="object-cover object-center"
                    />
                  </div>
                ) : null}

                <div className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
                  <div className="py-3.5">
                    <p className="mb-1 font-mono text-xs text-[var(--text-muted)]">
                      {t.works.problemLabel}
                    </p>
                    <p className="text-sm leading-[1.65] text-[var(--text-secondary)]">
                      {activeProject.problem[locale]}
                    </p>
                  </div>

                  <div className="py-3.5">
                    <p className="mb-1 font-mono text-xs text-[var(--accent)]">
                      {t.works.solutionLabel}
                    </p>
                    <p className="text-sm leading-[1.65] text-[var(--text-primary)]">
                      {activeProject.solution[locale]}
                    </p>
                  </div>

                  <div className="py-3.5">
                    <p className="mb-1 font-mono text-xs text-[var(--text-muted)]">
                      {t.works.impactLabel}
                    </p>
                    <p className="text-sm leading-[1.65] text-[var(--text-secondary)]">
                      {activeProject.impact[locale]}
                    </p>
                  </div>
                </div>

                <div>
                  <p className="mb-1 font-mono text-xs text-[var(--text-muted)]">
                    {t.works.stackLabel}
                  </p>
                  <p className="font-mono text-xs text-[var(--text-primary)]">
                    {activeProject.stack.join(" - ")}
                  </p>
                </div>

                {activeProject.liveUrl ||
                activeProject.downloadUrl ||
                activeProject.repoUrl ? (
                  <div className="flex flex-wrap items-center gap-2 border-t border-[var(--border-hairline)] pt-4">
                    {activeProject.downloadUrl ? (
                      <a
                        href={activeProject.downloadUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn(
                          buttonVariants({ variant: "default", size: "sm" })
                        )}
                      >
                        <Download className="h-3.5 w-3.5" strokeWidth={1.5} />
                        <span>{t.works.downloadExe}</span>
                      </a>
                    ) : null}

                    {activeProject.liveUrl ? (
                      <a
                        href={activeProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn(
                          buttonVariants({ variant: "default", size: "sm" })
                        )}
                      >
                        <span>
                          {activeProject.id === "tiem-dem"
                            ? t.works.openYoutube
                            : t.works.openLive}
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                      </a>
                    ) : null}

                    {activeProject.repoUrl ? (
                      <a
                        href={activeProject.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn(
                          buttonVariants({ variant: "outline", size: "sm" })
                        )}
                      >
                        <GitHubIcon className="h-3.5 w-3.5" />
                        <span>{t.works.sourceCode}</span>
                      </a>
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
