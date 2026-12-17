"use client";

import React from "react";
import { portfolioConfig } from "@/data/portfolio";
import { useTranslation } from "@/components/providers/locale-provider";

export function MarqueeBand() {
  const { locale } = useTranslation();

  const items = portfolioConfig.projects.map((p) => p.title[locale]);
  const segment = `${items.join(" - ")} - ${portfolioConfig.profile.brandWordmark} - `;
  const line = `${segment}${segment}${segment}`;

  return (
    <div
      aria-hidden="true"
      className="widget-hide overflow-hidden border-b border-zinc-200/80 bg-white/90 py-3 dark:border-slate-800/70 dark:bg-[#0c1018]/90"
    >
      <div className="marquee-track font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 dark:text-slate-400">
        <span className="shrink-0 pr-2">{line}</span>
        <span className="shrink-0 pr-2">{line}</span>
      </div>
    </div>
  );
}
