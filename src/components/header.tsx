"use client";

import React from "react";
import Image from "next/image";
import { Moon, Search, Sun } from "lucide-react";
import { portfolioConfig } from "@/data/portfolio";
import { useTheme } from "@/components/providers/theme-provider";
import { useTranslation } from "@/components/providers/locale-provider";
import { useCommandPalette } from "@/components/providers/command-provider";
import { Button } from "@/components/ui/button";

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const { locale, toggleLocale, t } = useTranslation();
  const { setOpen } = useCommandPalette();

  return (
    <header className="sticky top-0 z-40 h-14 border-b border-zinc-200/80 bg-[#f6f7f9] dark:border-slate-800/70 dark:bg-[#06080e]">
      <div className="fold-container flex h-full items-center justify-between gap-4">
        <a
          href="#hero"
          className="flex items-center gap-2.5 font-display text-sm font-semibold tracking-tight text-zinc-900 dark:text-slate-100"
        >
          <span className="relative h-6 w-6 overflow-hidden rounded-sm border border-zinc-200 bg-[#0b0e17] dark:border-slate-800">
            <Image
              src={portfolioConfig.profile.logoPath}
              alt={portfolioConfig.profile.brandMark}
              fill
              sizes="24px"
              className="object-cover"
            />
          </span>
          <span>{portfolioConfig.profile.brandWordmark}</span>
        </a>

        <nav
          aria-label="Primary"
          className="widget-hide hidden items-center gap-7 text-xs font-medium text-zinc-600 dark:text-slate-400 sm:flex"
        >
          <a
            href="#works"
            className="transition-colors hover:text-zinc-900 dark:hover:text-slate-100"
          >
            {t.nav.works}
          </a>
          <a
            href="#about"
            className="transition-colors hover:text-zinc-900 dark:hover:text-slate-100"
          >
            {t.nav.about}
          </a>
          <a
            href="#connect"
            className="transition-colors hover:text-zinc-900 dark:hover:text-slate-100"
          >
            {t.nav.connect}
          </a>
        </nav>

        <div className="flex items-center gap-1.5">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => setOpen(true)}
            aria-label={t.command.triggerLabel}
            className="widget-hide sm:hidden"
          >
            <Search className="h-4 w-4" />
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setOpen(true)}
            aria-label={t.command.triggerLabel}
            className="widget-hide hidden h-8 gap-2 px-2.5 text-xs text-zinc-500 dark:border-slate-800 dark:text-slate-400 sm:inline-flex"
          >
            <Search className="h-3.5 w-3.5" />
            <span className="font-mono text-[11px]">{t.command.shortcutHint}</span>
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={toggleLocale}
            aria-label={t.nav.switchLangLabel}
            className="h-8 px-2.5 font-mono text-xs uppercase tracking-wider"
          >
            {locale === "vi" ? "EN" : "VI"}
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            aria-label={t.nav.toggleTheme}
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </Button>
        </div>
      </div>
    </header>
  );
}
