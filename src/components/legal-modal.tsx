"use client";

import React, { useState } from "react";
import { ArrowUp } from "lucide-react";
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

  const scrollToTop = () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <footer className="relative z-10 mt-auto border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] pt-6 pb-[calc(1.75rem+env(safe-area-inset-bottom,0px))] sm:py-8">
      <div className="fold-container flex flex-col items-center gap-4 text-center sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:text-left">
        <div className="font-mono text-xs tabular-nums text-[var(--text-muted)]">
          {portfolioConfig.profile.brandWordmark} - 2026 -{" "}
          {portfolioConfig.profile.location[locale]}
        </div>

        <p className="max-w-xs text-xs leading-relaxed text-[var(--text-muted)] sm:max-w-none">
          {t.footer.consentPrefix}{" "}
          <button
            type="button"
            onClick={() => openModal("terms")}
            className="cursor-pointer underline decoration-[var(--border-hairline)] underline-offset-4 transition-colors duration-150 hover:text-[var(--text-primary)]"
          >
            {t.footer.terms}
          </button>
          {", "}
          <button
            type="button"
            onClick={() => openModal("privacy")}
            className="cursor-pointer underline decoration-[var(--border-hairline)] underline-offset-4 transition-colors duration-150 hover:text-[var(--text-primary)]"
          >
            {t.footer.privacy}
          </button>{" "}
          {t.footer.consentAnd}{" "}
          <button
            type="button"
            onClick={() => openModal("cookie")}
            className="cursor-pointer underline decoration-[var(--border-hairline)] underline-offset-4 transition-colors duration-150 hover:text-[var(--text-primary)]"
          >
            {t.footer.cookie}
          </button>
          {t.footer.consentSuffix}
        </p>

        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-md border border-[var(--border-hairline)] px-3.5 font-mono text-xs text-[var(--text-secondary)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
        >
          <span>{t.footer.backToTop}</span>
          <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.5} />
        </button>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t.legal.dialogTitle}</DialogTitle>
            <DialogDescription className="sr-only">
              {t.legal.tabs[activeTab]}
            </DialogDescription>
          </DialogHeader>

          <div className="mt-4 flex gap-4 border-b border-[var(--border-hairline)]">
            {tabs.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "-mb-px cursor-pointer border-b-2 pb-2.5 text-xs font-medium transition-colors duration-150",
                  activeTab === tab
                    ? "border-[var(--text-primary)] text-[var(--text-primary)]"
                    : "border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                )}
              >
                {t.legal.tabs[tab]}
              </button>
            ))}
          </div>

          <ul className="mt-5 flex flex-col gap-3 text-sm leading-relaxed text-[var(--text-secondary)]">
            {t.legal.content[activeTab].map((line, index) => (
              <li key={index} className="flex gap-2.5">
                <span className="font-mono text-[var(--text-muted)]">-</span>
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </DialogContent>
      </Dialog>
    </footer>
  );
}
