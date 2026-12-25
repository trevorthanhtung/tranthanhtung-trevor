"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Compass,
  Copy,
  Globe,
  Home,
  Layers,
  Moon,
  QrCode,
  Search,
  Sun,
} from "lucide-react";
import { portfolioConfig } from "@/data/portfolio";
import { useCommandPalette } from "@/components/providers/command-provider";
import { useTheme } from "@/components/providers/theme-provider";
import { useTranslation } from "@/components/providers/locale-provider";
import { cn } from "@/lib/utils";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface CommandItem {
  id: string;
  group: "nav" | "projects" | "socials" | "actions";
  label: string;
  meta?: string;
  icon: React.ReactNode;
  onSelect: () => void;
}

export function CommandPalette() {
  const { open, setOpen } = useCommandPalette();

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      {open ? <CommandPaletteBody setOpen={setOpen} /> : null}
    </Dialog>
  );
}

function CommandPaletteBody({ setOpen }: { setOpen: (open: boolean) => void }) {
  const { theme, toggleTheme } = useTheme();
  const { locale, toggleLocale, t } = useTranslation();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    if (!copiedId) return;
    const timer = window.setTimeout(() => setOpen(false), 550);
    return () => window.clearTimeout(timer);
  }, [copiedId, setOpen]);

  const items = useMemo<CommandItem[]>(() => {
    const getScrollBehavior = (): ScrollBehavior =>
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth";

    const scrollToSection = (id: string) => {
      setOpen(false);
      const behavior = getScrollBehavior();
      if (id === "#hero") {
        window.scrollTo({ top: 0, behavior });
        return;
      }
      document.querySelector(id)?.scrollIntoView({ behavior });
    };

    const copyAndFeedback = async (value: string, id: string) => {
      try {
        await navigator.clipboard.writeText(value);
        setCopiedId(id);
        return;
      } catch {
        // Ignore clipboard errors
      }
      setOpen(false);
    };

    const navItems: CommandItem[] = [
      {
        id: "nav-hero",
        group: "nav",
        label: portfolioConfig.profile.brandWordmark,
        icon: <Home className="h-4 w-4" strokeWidth={1.5} />,
        onSelect: () => scrollToSection("#hero"),
      },
      {
        id: "nav-works",
        group: "nav",
        label: t.nav.works,
        icon: <Layers className="h-4 w-4" strokeWidth={1.5} />,
        onSelect: () => scrollToSection("#works"),
      },
      {
        id: "nav-about",
        group: "nav",
        label: t.nav.about,
        icon: <Compass className="h-4 w-4" strokeWidth={1.5} />,
        onSelect: () => scrollToSection("#about"),
      },
      {
        id: "nav-connect",
        group: "nav",
        label: t.nav.connect,
        icon: <QrCode className="h-4 w-4" strokeWidth={1.5} />,
        onSelect: () => scrollToSection("#connect"),
      },
    ];

    const projectItems: CommandItem[] = portfolioConfig.projects.map((project) => ({
      id: `project-${project.id}`,
      group: "projects",
      label: project.title[locale],
      meta: `${project.category} - ${project.year}`,
      icon: <Layers className="h-4 w-4" strokeWidth={1.5} />,
      onSelect: () => {
        setOpen(false);
        document
          .getElementById("works")
          ?.scrollIntoView({ behavior: getScrollBehavior() });
        window.dispatchEvent(
          new CustomEvent("tt:select-project", { detail: project.id })
        );
      },
    }));

    const socialItems: CommandItem[] = portfolioConfig.profile.socials.map((s) => ({
      id: `social-${s.id}`,
      group: "socials",
      label: s.name[locale],
      meta: s.handle,
      icon: <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />,
      onSelect: () => {
        window.open(s.url, "_blank", "noopener,noreferrer");
        setOpen(false);
      },
    }));

    const actionItems: CommandItem[] = [
      {
        id: "action-copy-email",
        group: "actions",
        label:
          copiedId === "email"
            ? t.command.actions.copiedEmail
            : t.command.actions.copyEmail,
        meta: portfolioConfig.profile.email,
        icon:
          copiedId === "email" ? (
            <Check className="h-4 w-4 text-[var(--positive)]" strokeWidth={1.5} />
          ) : (
            <Copy className="h-4 w-4" strokeWidth={1.5} />
          ),
        onSelect: () => copyAndFeedback(portfolioConfig.profile.email, "email"),
      },
      {
        id: "action-copy-stk",
        group: "actions",
        label:
          copiedId === "stk"
            ? t.command.actions.copiedStk
            : t.command.actions.copyStk,
        meta: portfolioConfig.profile.vietQr.accountNo,
        icon:
          copiedId === "stk" ? (
            <Check className="h-4 w-4 text-[var(--positive)]" strokeWidth={1.5} />
          ) : (
            <Copy className="h-4 w-4" strokeWidth={1.5} />
          ),
        onSelect: () =>
          copyAndFeedback(portfolioConfig.profile.vietQr.accountNo, "stk"),
      },
      {
        id: "action-theme",
        group: "actions",
        label: t.command.actions.toggleTheme,
        icon:
          theme === "dark" ? (
            <Sun className="h-4 w-4" strokeWidth={1.5} />
          ) : (
            <Moon className="h-4 w-4" strokeWidth={1.5} />
          ),
        onSelect: () => {
          toggleTheme();
          setOpen(false);
        },
      },
      {
        id: "action-locale",
        group: "actions",
        label: t.command.actions.switchLocale,
        icon: <Globe className="h-4 w-4" strokeWidth={1.5} />,
        onSelect: () => {
          toggleLocale();
          setOpen(false);
        },
      },
    ];

    return [...navItems, ...projectItems, ...socialItems, ...actionItems];
  }, [copiedId, locale, setOpen, t, theme, toggleLocale, toggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        (item.meta && item.meta.toLowerCase().includes(q))
    );
  }, [items, query]);

  const safeActiveIndex =
    filtered.length === 0 ? 0 : Math.min(activeIndex, filtered.length - 1);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (filtered.length === 0) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % filtered.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
    } else if (event.key === "Enter") {
      event.preventDefault();
      filtered[safeActiveIndex]?.onSelect();
    }
  };

  const groups: Array<"nav" | "projects" | "socials" | "actions"> = [
    "nav",
    "projects",
    "socials",
    "actions",
  ];

  return (
    <DialogContent className="overflow-hidden p-0">
        <DialogHeader className="sr-only">
          <DialogTitle>{t.command.triggerLabel}</DialogTitle>
          <DialogDescription>{t.command.placeholder}</DialogDescription>
        </DialogHeader>

        <div className="flex items-center gap-3 border-b border-[var(--border-hairline)] px-4 py-3.5">
          <Search
            className="h-4 w-4 shrink-0 text-[var(--text-muted)]"
            strokeWidth={1.5}
          />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={handleKeyDown}
            placeholder={t.command.placeholder}
            className="min-w-0 w-full bg-transparent pr-10 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
          />
        </div>

        <div className="max-h-[55dvh] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="px-3 py-8 text-center text-sm text-[var(--text-muted)]">
              {t.command.empty}
            </p>
          ) : (
            groups.map((group) => {
              const groupItems = filtered.filter((item) => item.group === group);
              if (groupItems.length === 0) return null;

              return (
                <div key={group} className="mb-3 last:mb-0">
                  <p className="px-2.5 py-1.5 font-mono text-xs text-[var(--text-muted)]">
                    {t.command.groups[group]}
                  </p>
                  <div className="flex flex-col gap-0.5">
                    {groupItems.map((item) => {
                      const flatIndex = filtered.indexOf(item);
                      const isActive = flatIndex === safeActiveIndex;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onMouseEnter={() => setActiveIndex(flatIndex)}
                          onClick={item.onSelect}
                          className={cn(
                            "flex h-9 w-full cursor-pointer items-center justify-between gap-3 rounded-md px-2.5 text-left text-sm transition-colors duration-150",
                            isActive
                              ? "bg-[var(--bg-subtle)] text-[var(--text-primary)]"
                              : "text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]"
                          )}
                        >
                          <span className="flex min-w-0 items-center gap-2.5">
                            <span className="shrink-0 text-[var(--text-muted)]">
                              {item.icon}
                            </span>
                            <span className="truncate">{item.label}</span>
                          </span>
                          {item.meta ? (
                            <span className="shrink-0 font-mono text-xs text-[var(--text-muted)]">
                              {item.meta}
                            </span>
                          ) : null}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </DialogContent>
  );
}
