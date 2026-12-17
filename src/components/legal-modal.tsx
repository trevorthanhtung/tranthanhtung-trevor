"use client";

import React, { useState } from "react";
import { portfolioConfig } from "@/data/portfolio";
import { useTranslation } from "@/components/providers/locale-provider";
import { cn } from "@/lib/utils";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type LegalTab = "terms" | "privacy" | "cookie";

export function LegalFooter() {
  const { locale, t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<LegalTab>("privacy");

  const openModal = (tab: LegalTab) => {
    setActiveTab(tab);
    setOpen(true);
  };

  const tabs: LegalTab[] = ["terms", "privacy", "cookie"];

  return (
    <footer className="relative z-10 mt-auto border-t border-zinc-200/80 bg-[#f6f7f9]/95 py-8 dark:border-slate-800/70 dark:bg-[#06080e]/95">
      <div className="fold-container flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="font-mono text-xs text-zinc-500 dark:text-slate-400">
          {portfolioConfig.profile.brandWordmark} - 2026 - {portfolioConfig.profile.location[locale]}
        </div>

        <p className="text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
          {t.footer.consentPrefix}{" "}
          <button
            type="button"
            onClick={() => openModal("terms")}
            className="underline decoration-zinc-400 underline-offset-4 hover:text-zinc-900 dark:hover:text-zinc-100 cursor-pointer"
          >
            {t.footer.terms}
          </button>
          {", "}
          <button
            type="button"
            onClick={() => openModal("privacy")}
            className="underline decoration-zinc-400 underline-offset-4 hover:text-zinc-900 dark:hover:text-zinc-100 cursor-pointer"
          >
            {t.footer.privacy}
          </button>{" "}
          {t.footer.consentAnd}{" "}
          <button
            type="button"
            onClick={() => openModal("cookie")}
            className="underline decoration-zinc-400 underline-offset-4 hover:text-zinc-900 dark:hover:text-zinc-100 cursor-pointer"
          >
            {t.footer.cookie}
          </button>
          {t.footer.consentSuffix}
        </p>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t.legal.dialogTitle}</DialogTitle>
            <DialogDescription className="sr-only">
              {t.legal.tabs[activeTab]}
            </DialogDescription>
          </DialogHeader>

          <div className="mt-4 flex gap-1 rounded-md border border-zinc-200 bg-zinc-50 p-1 dark:border-zinc-800 dark:bg-zinc-900/50">
            {tabs.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "flex-1 rounded-sm px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                  activeTab === tab
                    ? "bg-white text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100"
                    : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                )}
              >
                {t.legal.tabs[tab]}
              </button>
            ))}
          </div>

          <ul className="mt-4 flex flex-col gap-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
            {t.legal.content[activeTab].map((line, index) => (
              <li key={index} className="flex gap-2">
                <span className="font-mono text-zinc-400 dark:text-zinc-600">-</span>
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </DialogContent>
      </Dialog>
    </footer>
  );
}
