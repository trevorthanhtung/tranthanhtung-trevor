"use client";

import React, { useSyncExternalStore } from "react";
import Image from "next/image";
import { portfolioConfig } from "@/data/portfolio";
import { useTranslation } from "@/components/providers/locale-provider";
import { Badge } from "@/components/ui/badge";
import { TiltCard } from "@/components/tilt-card";
import { Reveal } from "@/components/motion-reveal";

let currentClock = "--:--:--";
const clockListeners = new Set<() => void>();
let clockTimer: number | null = null;

function formatVnTime(): string {
  try {
    return new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Ho_Chi_Minh",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    }).format(new Date());
  } catch {
    return "--:--:--";
  }
}

function subscribeClock(listener: () => void) {
  clockListeners.add(listener);
  if (typeof window !== "undefined" && clockTimer === null) {
    currentClock = formatVnTime();
    clockTimer = window.setInterval(() => {
      currentClock = formatVnTime();
      clockListeners.forEach((fn) => fn());
    }, 1000);
  }
  return () => {
    clockListeners.delete(listener);
    if (clockListeners.size === 0 && clockTimer !== null) {
      window.clearInterval(clockTimer);
      clockTimer = null;
    }
  };
}

function getClockSnapshot(): string {
  if (typeof window !== "undefined" && currentClock === "--:--:--") {
    currentClock = formatVnTime();
  }
  return currentClock;
}

function getClockServerSnapshot(): string {
  return "--:--:--";
}

export function IdentitySection() {
  const { locale, t } = useTranslation();
  const vnTime = useSyncExternalStore(
    subscribeClock,
    getClockSnapshot,
    getClockServerSnapshot
  );

  const { education, certifications } = portfolioConfig.profile;
  const certLine = certifications.map((c) => c.name).join(" - ");

  return (
    <section
      id="about"
      className="widget-hide border-b border-zinc-200/80 py-16 dark:border-slate-800/70 sm:py-24"
    >
      <div className="fold-container">
        <div className="hinge-grid grid grid-cols-1 items-center gap-10 md:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] md:gap-14">
          {/* 3D Studio Portrait Frame */}
          <Reveal y={24} className="mx-auto w-full max-w-xs sm:max-w-sm md:mx-0 md:max-w-none">
            <TiltCard
              maxTilt={6}
              className="group relative overflow-hidden rounded-md border border-zinc-200 bg-white p-3 dark:border-slate-800/80 dark:bg-[#0c1018]"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm bg-zinc-100 dark:bg-slate-900">
                <Image
                  src={portfolioConfig.profile.portraitPath}
                  alt={portfolioConfig.profile.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 420px"
                  className="object-cover object-top grayscale-[18%] transition-all duration-500 group-hover:scale-[1.03] group-hover:grayscale-0"
                />
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-zinc-200/80 pt-3 font-mono text-[11px] text-zinc-500 dark:border-slate-800/80 dark:text-slate-400">
                <span className="text-zinc-900 dark:text-slate-100">
                  {portfolioConfig.profile.name}
                </span>
                <span className="tabular-nums">
                  {t.identity.localTimeLabel} {vnTime} - {t.identity.captionRole}
                </span>
              </div>
            </TiltCard>
          </Reveal>

          {/* Clean Streamlined Bio + Unified 3-Row Spec List */}
          <div className="flex flex-col gap-8">
            <Reveal delay={0.08}>
              <p className="font-mono text-xs uppercase tracking-wider text-zinc-500 dark:text-slate-400">
                {t.identity.eyebrow}
              </p>
              <h2 className="font-display mt-2 text-2xl font-semibold tracking-tight text-zinc-900 dark:text-slate-100 sm:text-4xl">
                {t.identity.title}
              </h2>
              <p className="mt-4 max-w-prose text-sm leading-relaxed text-zinc-600 dark:text-slate-300 sm:text-base">
                {portfolioConfig.profile.aboutStory[locale]}
              </p>
            </Reveal>

            <Reveal delay={0.14}>
              <dl className="divide-y divide-zinc-200 border-y border-zinc-200 dark:divide-slate-800 dark:border-slate-800">
                <div className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                  <dt className="shrink-0 font-mono text-xs uppercase tracking-wider text-zinc-400 dark:text-slate-500">
                    {t.identity.educationTitle}
                  </dt>
                  <dd className="text-sm font-medium text-zinc-900 dark:text-slate-100 sm:text-right">
                    {education.school} - {education.major[locale]}{" "}
                    <span className="font-mono text-xs font-normal text-zinc-500 dark:text-slate-400">
                      ({education.period[locale]})
                    </span>
                  </dd>
                </div>

                <div className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                  <dt className="shrink-0 font-mono text-xs uppercase tracking-wider text-zinc-400 dark:text-slate-500">
                    {t.identity.certificationsTitle}
                  </dt>
                  <dd className="font-mono text-xs font-medium text-zinc-900 dark:text-slate-100 sm:text-right sm:text-sm">
                    {certLine}
                  </dd>
                </div>

                <div className="flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                  <dt className="shrink-0 font-mono text-xs uppercase tracking-wider text-zinc-400 dark:text-slate-500">
                    {t.identity.stackTitle}
                  </dt>
                  <dd className="flex flex-wrap gap-1.5 sm:justify-end">
                    {portfolioConfig.toolkit.map((tool) => (
                      <Badge key={tool} variant="secondary" className="font-mono">
                        {tool}
                      </Badge>
                    ))}
                  </dd>
                </div>
              </dl>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
