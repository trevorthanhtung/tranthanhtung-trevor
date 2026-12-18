"use client";

import React from "react";
import { Moon, Search, Sun } from "lucide-react";
import { portfolioConfig } from "@/data/portfolio";
import { useTheme } from "@/components/providers/theme-provider";
import { useTranslation } from "@/components/providers/locale-provider";
import { useCommandPalette } from "@/components/providers/command-provider";

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const { locale, toggleLocale, t } = useTranslation();
  const { setOpen } = useCommandPalette();

  return (
    <header className="sticky top-0 z-40 h-14 border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]/95 backdrop-blur-sm">
      <div className="fold-container flex h-full items-center justify-between gap-4">
        <a
          href="#hero"
          className="font-display text-sm font-semibold tracking-[-0.02em] text-[var(--text-primary)]"
        >
          {portfolioConfig.profile.brandWordmark}
        </a>

        <nav
          aria-label="Primary"
          className="widget-hide hidden items-center gap-7 text-sm text-[var(--text-secondary)] sm:flex"
        >
          <a
            href="#works"
            className="transition-colors duration-150 hover:text-[var(--text-primary)]"
          >
            {t.nav.works}
          </a>
          <a
            href="#about"
            className="transition-colors duration-150 hover:text-[var(--text-primary)]"
          >
            {t.nav.about}
          </a>
          <a
            href="#connect"
            className="transition-colors duration-150 hover:text-[var(--text-primary)]"
          >
            {t.nav.connect}
          </a>
        </nav>

        <div className="flex items-center gap-1 sm:gap-3">
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label={t.command.triggerLabel}
            className="widget-hide inline-flex h-9 w-9 cursor-pointer items-center justify-center text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--text-primary)] sm:hidden"
          >
            <Search className="h-4 w-4" strokeWidth={1.5} />
          </button>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label={t.command.triggerLabel}
            className="widget-hide hidden cursor-pointer items-center gap-1.5 py-1 text-xs text-[var(--text-muted)] transition-colors duration-150 hover:text-[var(--text-primary)] sm:inline-flex"
          >
            <span>{t.command.triggerLabel}</span>
            <span className="font-mono text-[11px] opacity-75">
              ({t.command.shortcutHint})
            </span>
          </button>

          <span
            aria-hidden="true"
            className="widget-hide hidden h-3.5 w-px bg-[var(--border-hairline)] sm:inline-block"
          />

          <button
            type="button"
            onClick={toggleLocale}
            aria-label={t.nav.switchLangLabel}
            className="inline-flex h-9 min-w-9 cursor-pointer items-center justify-center px-2 font-mono text-xs text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--text-primary)]"
          >
            {locale === "vi" ? "EN" : "VI"}
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={t.nav.toggleTheme}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--text-primary)]"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" strokeWidth={1.5} />
            ) : (
              <Moon className="h-4 w-4" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
