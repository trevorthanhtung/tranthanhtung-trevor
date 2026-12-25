"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Download, Globe, Monitor, Puzzle, Smartphone, Tablet } from "lucide-react";
import {
  portfolioConfig,
  type InstallGuidePlatform,
  type InstallPlatformId,
  type LabProject,
} from "@/data/portfolio";
import { useTranslation } from "@/components/providers/locale-provider";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import {
  AndroidIcon,
  CrossPlatformWatermark,
  ExtensionWatermark,
  GitHubIcon,
  WindowsIcon,
  WindowsWatermark,
  YouTubeIcon,
  YouTubeWatermark,
} from "@/components/brand-icons";
import { TungPlayground } from "@/components/tung-waving-char";
import { IosInstallIllustration } from "@/components/ios-install-illustration";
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
        className="h-full"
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

  const imgScale = useTransform(scrollYProgress, [0, 1], [1.03, 1.0]);
  const imgY = useTransform(scrollYProgress, [0, 1], [-6, 6]);

  return (
    <div
      ref={ref}
      className="relative aspect-[16/9] w-full overflow-hidden bg-[#07090e] lg:aspect-auto lg:h-full lg:min-h-[440px]"
    >
      <motion.div
        style={reduced ? undefined : { scale: imgScale, y: imgY }}
        className="absolute inset-0 overflow-hidden"
      >
        <Image
          src={src}
          alt={alt}
          fill
          preload
          unoptimized
          className="object-cover object-center"
        />
      </motion.div>
    </div>
  );
}

function getDefaultInstallPlatform(
  guides?: InstallGuidePlatform[]
): InstallPlatformId | null {
  if (!guides || guides.length === 0) return null;
  if (typeof navigator !== "undefined") {
    const ua = navigator.userAgent;
    if (/Android/i.test(ua)) {
      const match = guides.find(
        (g) => g.id === "android" || g.id === "android-pc"
      );
      if (match) return match.id;
    }
    if (/iPhone|iPad|iPod/i.test(ua)) {
      const match = guides.find((g) => g.id === "ios" || g.id === "pwa");
      if (match) return match.id;
    }
  }
  return guides[0].id;
}

function getDisplayDomain(url?: string) {
  if (!url) return "";
  try {
    return new URL(url).host;
  } catch {
    return url.replace(/^https?:\/\//, "");
  }
}

function renderPlatformIcon(id: InstallPlatformId) {
  switch (id) {
    case "windows":
      return <WindowsIcon className="h-3.5 w-3.5 shrink-0" />;
    case "android":
      return <AndroidIcon className="h-3.5 w-3.5 shrink-0" />;
    case "chrome":
      return <Puzzle className="h-3.5 w-3.5 shrink-0" strokeWidth={1.6} />;
    case "ios":
      return <Smartphone className="h-3.5 w-3.5 shrink-0" strokeWidth={1.6} />;
    case "android-pc":
      return <Monitor className="h-3.5 w-3.5 shrink-0" strokeWidth={1.6} />;
    default:
      return <Globe className="h-3.5 w-3.5 shrink-0" strokeWidth={1.6} />;
  }
}

export function WorksSection() {
  const { locale, t } = useTranslation();
  const [activeProject, setActiveProject] = useState<LabProject | null>(null);
  const [modalTab, setModalTab] = useState<"overview" | "install">("overview");
  const [selectedPlatform, setSelectedPlatform] =
    useState<InstallPlatformId | null>(null);
  const featuredStageRef = useRef<HTMLElement>(null);
  const tungAnchorRef = useRef<HTMLDivElement>(null);

  const openProject = (project: LabProject) => {
    setActiveProject(project);
    setModalTab("overview");
    setSelectedPlatform(getDefaultInstallPlatform(project.installGuide));
  };

  useEffect(() => {
    const handleSelectFromCommand = (event: Event) => {
      const id = (event as CustomEvent<string>).detail;
      const found = portfolioConfig.projects.find((p) => p.id === id);
      if (found) {
        setActiveProject(found);
        setModalTab("overview");
        setSelectedPlatform(getDefaultInstallPlatform(found.installGuide));
      }
    };

    window.addEventListener("tt:select-project", handleSelectFromCommand);
    return () =>
      window.removeEventListener("tt:select-project", handleSelectFromCommand);
  }, []);

  const installGuides = activeProject?.installGuide ?? [];
  const hasInstallGuide = installGuides.length > 0;
  const activeGuide =
    installGuides.find((g) => g.id === selectedPlatform) ??
    installGuides[0] ??
    null;
  const modalActionCount = activeProject
    ? [
        activeProject.liveUrl,
        activeProject.downloadUrl,
        activeProject.androidDownloadUrl,
        activeProject.repoUrl,
      ].filter(Boolean).length
    : 0;

  const featured = portfolioConfig.projects[0];
  const secondary = portfolioConfig.projects.slice(1);

  return (
    <section
      id="works"
      className="relative overflow-x-clip border-b border-[var(--border-hairline)] py-20 sm:py-28"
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
              <article
                ref={featuredStageRef}
                className="stage-panel relative overflow-hidden rounded-md"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  <div className="widget-hide lg:col-span-7">
                    {featured.coverImage ? (
                      <ParallaxCinemaPlate
                        src={featured.coverImage}
                        alt={featured.title[locale]}
                      />
                    ) : null}
                  </div>

                  <div className="relative flex flex-col justify-between gap-12 overflow-hidden p-5 sm:gap-8 sm:p-8 lg:col-span-5 lg:gap-5 lg:border-l lg:border-[var(--border-hairline)] lg:p-10">
                    {/* Subtle rotated YouTube corner watermark */}
                    <YouTubeWatermark className="widget-hide absolute -right-5 -top-4 z-0 h-32 w-36 -rotate-12 opacity-[0.13] dark:opacity-[0.18] sm:h-36 sm:w-44" />

                    <div className="relative z-10 flex flex-col gap-5">
                      <div className="flex items-center justify-between gap-3 font-mono text-xs tabular-nums text-[var(--text-muted)]">
                        <span className="text-[var(--accent)]">
                          01 - {featured.category}
                        </span>
                        <span className="flex items-center gap-2">
                          <span
                            className="inline-flex items-center text-[var(--text-muted)]"
                            title="YouTube"
                          >
                            <YouTubeIcon className="h-3.5 w-3.5" />
                          </span>
                          <span aria-hidden="true">-</span>
                          <span>{featured.year}</span>
                        </span>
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

                      <p className="widget-hide border-y border-[var(--border-hairline)] py-3 font-mono text-xs text-[var(--text-secondary)]">
                        {featured.highlights[locale].join(" - ")}
                      </p>
                    </div>

                    <div className="relative z-10 flex items-end justify-between gap-3 pt-4 sm:gap-4 sm:pt-0">
                      <div className="flex flex-wrap items-center gap-2.5 pb-1 sm:gap-3">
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
                          onClick={() => openProject(featured)}
                          className={cn(
                            buttonVariants({ variant: "outline", size: "default" })
                          )}
                        >
                          {t.works.inspectHint}
                        </button>
                      </div>

                      <div
                        ref={tungAnchorRef}
                        aria-hidden="true"
                        className="widget-hide -mb-3 -mr-1 h-[142px] w-[108px] shrink-0 sm:-mb-5 sm:h-[196px] sm:w-[130px] lg:-mb-6 lg:h-[222px] lg:w-[144px]"
                      />
                    </div>
                  </div>
                </div>

                <TungPlayground
                  stageRef={featuredStageRef}
                  anchorRef={tungAnchorRef}
                  locale={locale}
                />
              </article>
            </ScrollDepthStage>
          ) : null}

          {/* 02, 03, 04 & 05 - Secondary Works (2x2 balanced grid on desktop) */}
          <div className="hinge-grid grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2 xl:gap-7">
            {secondary.map((project, idx) => {
              const indexLabel = String(idx + 2).padStart(2, "0");
              const isChromeExtension = project.id === "formsync";
              const isZipDownload = Boolean(project.downloadUrl?.endsWith(".zip"));
              const isWindowsDesktop = project.id === "mos-desk";
              const isMultiPlatformNative = Boolean(
                project.liveUrl && project.downloadUrl && project.androidDownloadUrl
              );
              const bigMetric =
                project.id === "formsync"
                  ? { num: t.works.formSyncStat, label: t.works.formSyncStatLabel }
                  : project.id === "ontap-gplx"
                    ? { num: t.works.gplxStat, label: t.works.gplxStatLabel }
                    : project.id === "toeic-desk"
                      ? { num: t.works.toeicStat, label: t.works.toeicStatLabel }
                      : { num: t.works.mosStat, label: t.works.mosStatLabel };

              return (
                <ScrollDepthStage key={project.id} className="h-full">
                  <article className="stage-panel relative flex h-full flex-col justify-between gap-6 overflow-hidden rounded-md p-5 transition-colors duration-200 hover:border-[var(--border-strong)] sm:p-7">
                    {/* Subtle rotated corner platform watermark */}
                    {isChromeExtension ? (
                      <ExtensionWatermark className="widget-hide absolute -right-5 -top-4 z-0 h-28 w-32 -rotate-12 opacity-[0.14] dark:opacity-[0.18] sm:h-36 sm:w-40" />
                    ) : isWindowsDesktop ? (
                      <WindowsWatermark className="widget-hide absolute -right-5 -top-5 z-0 h-28 w-28 -rotate-12 opacity-[0.14] dark:opacity-[0.18] sm:h-36 sm:w-36" />
                    ) : (
                      <CrossPlatformWatermark className="widget-hide absolute -right-5 -top-4 z-0 h-28 w-32 -rotate-12 opacity-[0.14] dark:opacity-[0.18] sm:h-36 sm:w-40" />
                    )}

                    <div className="relative z-10 flex flex-1 flex-col gap-5">
                      <div className="flex items-center justify-between gap-3 font-mono text-xs tabular-nums text-[var(--text-muted)]">
                        <span className="text-[var(--accent)]">
                          {indexLabel} - {project.category}
                        </span>
                        <span className="flex items-center gap-2">
                          {isChromeExtension ? (
                            <span
                              className="inline-flex items-center text-[var(--text-muted)]"
                              title={
                                locale === "vi"
                                  ? "Tiện ích trình duyệt Chrome / Edge / Brave / Cốc Cốc"
                                  : "Chrome / Edge / Brave / Coc Coc Extension"
                              }
                            >
                              <Puzzle className="h-3.5 w-3.5" strokeWidth={1.6} />
                            </span>
                          ) : isWindowsDesktop ? (
                            <span
                              className="inline-flex items-center text-[var(--text-muted)]"
                              title={
                                locale === "vi"
                                  ? "Ứng dụng máy tính Windows"
                                  : "Windows Desktop App"
                              }
                            >
                              <WindowsIcon className="h-3.5 w-3.5" />
                            </span>
                          ) : isMultiPlatformNative ? (
                            <span
                              className="inline-flex items-center gap-1.5 text-[var(--text-muted)]"
                              title={
                                locale === "vi"
                                  ? "Hỗ trợ Web / Android / Windows"
                                  : "Available on Web / Android / Windows"
                              }
                            >
                              <Globe className="h-3.5 w-3.5" strokeWidth={1.6} />
                              <AndroidIcon className="h-3.5 w-3.5" />
                              <WindowsIcon className="h-3 w-3" />
                            </span>
                          ) : (
                            <span
                              className="inline-flex items-center gap-1.5 text-[var(--text-muted)]"
                              title={
                                locale === "vi"
                                  ? "Đa nền tảng: Điện thoại, Máy tính bảng & Máy tính"
                                  : "Cross-platform: Mobile, Tablet & Desktop"
                              }
                            >
                              <Smartphone className="h-3.5 w-3.5" strokeWidth={1.5} />
                              <Tablet className="h-3.5 w-3.5" strokeWidth={1.5} />
                              <Monitor className="h-3.5 w-3.5" strokeWidth={1.5} />
                            </span>
                          )}
                          <span aria-hidden="true">-</span>
                          <span>{project.year}</span>
                        </span>
                      </div>

                      <div className="flex items-start justify-between gap-3">
                        <div className="flex min-w-0 items-center gap-3">
                          {project.logoImage ? (
                            <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-md border border-[var(--border-hairline)] bg-white p-1.5 sm:h-12 sm:w-12">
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
                          <h3 className="font-display truncate text-2xl font-medium tracking-[-0.025em] text-[var(--text-primary)] sm:text-[1.65rem]">
                            {project.title[locale]}
                          </h3>
                        </div>

                        <div className="widget-hide shrink-0 text-right">
                          <p className="font-display text-[clamp(1.75rem,5vw,2.5rem)] font-medium leading-none tracking-[-0.04em] tabular-nums text-[var(--text-primary)]">
                            {bigMetric.num}
                          </p>
                          <p className="mt-1 max-w-[140px] font-mono text-[10px] leading-snug text-[var(--text-muted)] sm:max-w-[185px] sm:text-[11px]">
                            {bigMetric.label}
                          </p>
                        </div>
                      </div>

                      <p className="text-[15px] leading-relaxed text-[var(--text-secondary)]">
                        {project.tagline[locale]}
                      </p>

                      <div className="widget-hide mt-auto flex flex-col gap-1.5 border-y border-[var(--border-hairline)] py-3 sm:gap-2 sm:py-3.5">
                        <p className="font-mono text-[11px] leading-relaxed tabular-nums text-[var(--text-primary)] sm:text-xs">
                          {project.highlights[locale].join(" - ")}
                        </p>
                        <p className="font-mono text-[11px] leading-relaxed text-[var(--text-muted)] sm:text-xs">
                          {project.stack.join(" - ")}
                        </p>
                      </div>
                    </div>

                    <div className="relative z-10 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-2.5">
                      {project.liveUrl && project.downloadUrl && project.androidDownloadUrl ? (
                        <>
                          <button
                            type="button"
                            onClick={() => openProject(project)}
                            className={cn(
                              buttonVariants({ variant: "default", size: "default" }),
                              "w-full sm:w-auto"
                            )}
                          >
                            <span>{t.works.inspectHint}</span>
                          </button>
                          <span className="hidden font-mono text-[11px] text-[var(--text-muted)] sm:inline-block">
                            Web / Android / Windows
                          </span>
                        </>
                      ) : (
                        <>
                          <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-2.5">
                            {project.downloadUrl ? (
                              <a
                                href={project.downloadUrl}
                                download={isZipDownload ? "FormSync.zip" : undefined}
                                target={isZipDownload ? undefined : "_blank"}
                                rel={isZipDownload ? undefined : "noopener noreferrer"}
                                className={cn(
                                  buttonVariants({ variant: "default", size: "default" }),
                                  "w-full sm:w-auto"
                                )}
                              >
                                <Download className="h-4 w-4" strokeWidth={1.5} />
                                <span>
                                  {isZipDownload ? t.works.downloadZip : t.works.downloadExe}
                                </span>
                              </a>
                            ) : project.liveUrl ? (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={cn(
                                  buttonVariants({ variant: "default", size: "default" }),
                                  "w-full sm:w-auto"
                                )}
                              >
                                <span>{t.works.openLive}</span>
                                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                              </a>
                            ) : null}

                            <div
                              className={cn(
                                project.repoUrl
                                  ? "grid grid-cols-2 gap-2.5 sm:contents"
                                  : "sm:contents"
                              )}
                            >
                              {project.repoUrl ? (
                                <a
                                  href={project.repoUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className={cn(
                                    buttonVariants({ variant: "outline", size: "default" }),
                                    "w-full sm:w-auto"
                                  )}
                                >
                                  <GitHubIcon className="h-4 w-4" />
                                  <span>{t.works.sourceCode}</span>
                                </a>
                              ) : null}

                              <button
                                type="button"
                                onClick={() => openProject(project)}
                                className={cn(
                                  buttonVariants({ variant: "outline", size: "default" }),
                                  "w-full sm:hidden"
                                )}
                              >
                                {t.works.inspectHint}
                              </button>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => openProject(project)}
                            className="hidden cursor-pointer font-mono text-xs text-[var(--text-secondary)] underline decoration-[var(--border-hairline)] underline-offset-4 transition-colors duration-150 hover:text-[var(--text-primary)] sm:inline-block"
                          >
                            {t.works.inspectHint}
                          </button>
                        </>
                      )}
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
        <DialogContent className="sm:max-w-2xl">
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

              {hasInstallGuide ? (
                <div className="mt-4 flex gap-5 border-b border-[var(--border-hairline)]">
                  <button
                    type="button"
                    onClick={() => setModalTab("overview")}
                    className={cn(
                      "-mb-px cursor-pointer border-b-2 pb-2.5 text-xs font-medium transition-colors duration-150",
                      modalTab === "overview"
                        ? "border-[var(--text-primary)] text-[var(--text-primary)]"
                        : "border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                    )}
                  >
                    {t.works.overviewTab}
                  </button>
                  <button
                    type="button"
                    onClick={() => setModalTab("install")}
                    className={cn(
                      "-mb-px cursor-pointer border-b-2 pb-2.5 text-xs font-medium transition-colors duration-150",
                      modalTab === "install"
                        ? "border-[var(--text-primary)] text-[var(--text-primary)]"
                        : "border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                    )}
                  >
                    {t.works.installTab}
                  </button>
                </div>
              ) : null}

              <div className={cn(hasInstallGuide ? "mt-4" : "mt-5", "flex flex-col gap-4")}>
                {modalTab === "install" && hasInstallGuide && activeGuide ? (
                  <div className="flex flex-col gap-4">
                    {installGuides.length > 1 ? (
                      <div
                        className={cn(
                          "grid gap-1.5 sm:flex sm:flex-wrap sm:gap-2",
                          installGuides.length === 3
                            ? "grid-cols-3"
                            : "grid-cols-2"
                        )}
                      >
                        {installGuides.map((guide) => {
                          const isActive = guide.id === activeGuide.id;
                          return (
                            <button
                              key={guide.id}
                              type="button"
                              onClick={() => setSelectedPlatform(guide.id)}
                              className={cn(
                                "inline-flex h-8 w-full cursor-pointer items-center justify-center gap-1.5 rounded-md border px-2 font-mono text-[11px] whitespace-nowrap transition-colors duration-150 sm:w-auto sm:px-2.5 sm:text-xs",
                                isActive
                                  ? "border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--text-primary)]"
                                  : "border-[var(--border-hairline)] bg-transparent text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                              )}
                            >
                              {renderPlatformIcon(guide.id)}
                              {guide.shortLabel ? (
                                <>
                                  <span className="sm:hidden">
                                    {guide.shortLabel[locale]}
                                  </span>
                                  <span className="hidden sm:inline">
                                    {guide.label[locale]}
                                  </span>
                                </>
                              ) : (
                                <span>{guide.label[locale]}</span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-primary)]">
                        {renderPlatformIcon(activeGuide.id)}
                        <span>{activeGuide.label[locale]}</span>
                      </div>
                    )}

                    {activeGuide.id === "pwa" || activeGuide.id === "ios" ? (
                      <IosInstallIllustration
                        appName={activeProject.title[locale]}
                        domain={getDisplayDomain(activeProject.liveUrl)}
                        logoImage={activeProject.logoImage}
                      />
                    ) : (
                      <ol className="flex flex-col gap-3">
                        {activeGuide.steps[locale].map((step, index) => (
                          <li
                            key={index}
                            className="flex items-start gap-3 text-sm leading-relaxed text-[var(--text-secondary)]"
                          >
                            <span className="mt-0.5 shrink-0 font-mono text-xs tabular-nums text-[var(--accent)]">
                              {String(index + 1).padStart(2, "0")}
                            </span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ol>
                    )}

                    {activeGuide.note ? (
                      <p className="border-t border-[var(--border-hairline)] pt-3 text-xs leading-relaxed text-[var(--text-muted)]">
                        <span className="font-mono text-[var(--text-secondary)]">
                          {t.works.installNoteLabel}:
                        </span>{" "}
                        {activeGuide.note[locale]}
                      </p>
                    ) : null}
                  </div>
                ) : (
                  <>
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

                    <div
                      className={cn(
                        "border-b border-[var(--border-hairline)] pb-4",
                        !hasInstallGuide && "border-t pt-4"
                      )}
                    >
                      <p className="mb-1.5 font-mono text-xs text-[var(--text-muted)]">
                        {t.works.overviewLabel}
                      </p>
                      <p className="text-sm leading-[1.7] text-[var(--text-secondary)]">
                        {activeProject.overview[locale]}
                      </p>
                    </div>

                    <div>
                      <p className="mb-1 font-mono text-xs text-[var(--text-muted)]">
                        {t.works.stackLabel}
                      </p>
                      <p className="font-mono text-xs text-[var(--text-primary)]">
                        {activeProject.stack.join(" - ")}
                      </p>
                    </div>
                  </>
                )}

                {modalActionCount > 0 ? (
                  <div className="grid grid-cols-2 gap-2 border-t border-[var(--border-hairline)] pt-4 sm:flex sm:flex-wrap sm:items-center">
                    {activeProject.liveUrl ? (
                      <a
                        href={activeProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn(
                          buttonVariants({ variant: "default", size: "sm" }),
                          "w-full gap-1.5 px-2.5 sm:w-auto sm:gap-2 sm:px-3",
                          (modalActionCount === 1 || modalActionCount === 3) &&
                            "col-span-2"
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

                    {activeProject.downloadUrl ? (
                      <a
                        href={activeProject.downloadUrl}
                        download={
                          activeProject.downloadUrl.endsWith(".zip")
                            ? "FormSync.zip"
                            : undefined
                        }
                        target={
                          activeProject.downloadUrl.endsWith(".zip")
                            ? undefined
                            : "_blank"
                        }
                        rel={
                          activeProject.downloadUrl.endsWith(".zip")
                            ? undefined
                            : "noopener noreferrer"
                        }
                        className={cn(
                          buttonVariants({
                            variant: activeProject.liveUrl ? "outline" : "default",
                            size: "sm",
                          }),
                          "w-full gap-1.5 px-2.5 sm:w-auto sm:gap-2 sm:px-3",
                          modalActionCount === 1 && "col-span-2"
                        )}
                      >
                        <Download className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} />
                        <span className="sm:hidden">
                          {activeProject.downloadUrl.endsWith(".zip")
                            ? t.works.downloadZipShort
                            : t.works.downloadExeShort}
                        </span>
                        <span className="hidden sm:inline">
                          {activeProject.downloadUrl.endsWith(".zip")
                            ? t.works.downloadZip
                            : t.works.downloadExe}
                        </span>
                      </a>
                    ) : null}

                    {activeProject.androidDownloadUrl ? (
                      <a
                        href={activeProject.androidDownloadUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn(
                          buttonVariants({ variant: "outline", size: "sm" }),
                          "w-full gap-1.5 px-2.5 sm:w-auto sm:gap-2 sm:px-3"
                        )}
                      >
                        <Download className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} />
                        <span className="sm:hidden">{t.works.downloadApkShort}</span>
                        <span className="hidden sm:inline">{t.works.downloadApk}</span>
                      </a>
                    ) : null}

                    {activeProject.repoUrl ? (
                      <a
                        href={activeProject.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn(
                          buttonVariants({ variant: "outline", size: "sm" }),
                          "w-full gap-1.5 px-2.5 sm:w-auto sm:gap-2 sm:px-3"
                        )}
                      >
                        <GitHubIcon className="h-3.5 w-3.5 shrink-0" />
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
