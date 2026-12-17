"use client";

import React, { useMemo, useState } from "react";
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
  const { theme, toggleTheme } = useTheme();
  const { locale, toggleLocale, t } = useTranslation();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const items = useMemo<CommandItem[]>(() => {
    const scrollToSection = (id: string) => {
      setOpen(false);
      if (id === "#hero") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
    };

    const navItems: CommandItem[] = [
      {
        id: "nav-hero",
        group: "nav",
        label: portfolioConfig.profile.brandWordmark,
        icon: <Home className="h-3.5 w-3.5" />,
        onSelect: () => scrollToSection("#hero"),
      },
      {
        id: "nav-works",
        group: "nav",
        label: t.nav.works,
        icon: <Layers className="h-3.5 w-3.5" />,
        onSelect: () => scrollToSection("#works"),
      },
      {
        id: "nav-about",
        group: "nav",
        label: t.nav.about,
        icon: <Compass className="h-3.5 w-3.5" />,
        onSelect: () => scrollToSection("#about"),
      },
      {
        id: "nav-connect",
        group: "nav",
        label: t.nav.connect,
        icon: <QrCode className="h-3.5 w-3.5" />,
        onSelect: () => scrollToSection("#connect"),
      },
    ];

    const projectItems: CommandItem[] = portfolioConfig.projects.map((project) => ({
      id: `project-${project.id}`,
      group: "projects",
      label: project.title[locale],
      meta: `${project.category} - ${project.year}`,
      icon: <Layers className="h-3.5 w-3.5" />,
      onSelect: () => {
        setOpen(false);
        document.getElementById("works")?.scrollIntoView({ behavior: "smooth" });
        window.dispatchEvent(
          new CustomEvent("tt:select-project", { detail: project.id })
        );
      },
    }));

    const socialItems: CommandItem[] = portfolioConfig.profile.socials.map((s) => ({
      id: `social-${s.id}`,
      group: "socials",
      label: s.name,
      meta: s.handle,
      icon: <ArrowUpRight className="h-3.5 w-3.5" />,
      onSelect: () => {
        window.open(s.url, "_blank", "noopener,noreferrer");
        setOpen(false);
      },
    }));

    const actionItems: CommandItem[] = [
      {
        id: "action-copy-email",
        group: "actions",
        label: copied ? t.command.actions.copiedEmail : t.command.actions.copyEmail,
        meta: portfolioConfig.profile.email,
        icon: copied ? (
          <Check className="h-3.5 w-3.5 text-emerald-500" />
        ) : (
          <Copy className="h-3.5 w-3.5" />
        ),
        onSelect: async () => {
          try {
            await navigator.clipboard.writeText(portfolioConfig.profile.email);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1600);
          } catch {
            // Ignore clipboard errors
          }
          setOpen(false);
        },
      },
      {
        id: "action-copy-phone",
        group: "actions",
        label: t.command.actions.copyPhone,
        meta: portfolioConfig.profile.phone,
        icon: <Copy className="h-3.5 w-3.5" />,
        onSelect: async () => {
          try {
            await navigator.clipboard.writeText(portfolioConfig.profile.phone);
          } catch {
            // Ignore clipboard errors
          }
          setOpen(false);
        },
      },
      {
        id: "action-copy-stk",
        group: "actions",
        label: copied ? t.command.actions.copiedStk : t.command.actions.copyStk,
        meta: portfolioConfig.profile.vietQr.accountNo,
        icon: copied ? (
          <Check className="h-3.5 w-3.5 text-emerald-500" />
        ) : (
          <Copy className="h-3.5 w-3.5" />
        ),
        onSelect: async () => {
          try {
            await navigator.clipboard.writeText(
              portfolioConfig.profile.vietQr.accountNo
            );
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1600);
          } catch {
            // Ignore clipboard errors
          }
          setOpen(false);
        },
      },
      {
        id: "action-theme",
        group: "actions",
        label: t.command.actions.toggleTheme,
        icon:
          theme === "dark" ? (
            <Sun className="h-3.5 w-3.5" />
          ) : (
            <Moon className="h-3.5 w-3.5" />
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
        icon: <Globe className="h-3.5 w-3.5" />,
        onSelect: () => {
          toggleLocale();
          setOpen(false);
        },
      },
    ];

    return [...navItems, ...projectItems, ...socialItems, ...actionItems];
  }, [copied, locale, setOpen, t, theme, toggleLocale, toggleTheme]);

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

  const handleOpenChange = (next: boolean) => {
    setOpen(next);
    if (!next) {
      setQuery("");
      setActiveIndex(0);
    }
  };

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
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="overflow-hidden p-0 dark:border-slate-800 dark:bg-[#0c1018]">
        <DialogHeader className="sr-only">
          <DialogTitle>{t.command.triggerLabel}</DialogTitle>
          <DialogDescription>{t.command.placeholder}</DialogDescription>
        </DialogHeader>

        <div className="flex items-center gap-2.5 border-b border-zinc-200 px-4 py-3 dark:border-slate-800">
          <Search className="h-4 w-4 shrink-0 text-zinc-400" />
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
            className="w-full bg-transparent pr-6 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none dark:text-slate-100 dark:placeholder:text-slate-500"
          />
        </div>

        <div className="max-h-[55dvh] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="px-3 py-6 text-center text-xs text-zinc-500 dark:text-slate-400">
              {t.command.empty}
            </p>
          ) : (
            groups.map((group) => {
              const groupItems = filtered.filter((item) => item.group === group);
              if (groupItems.length === 0) return null;

              return (
                <div key={group} className="mb-2 last:mb-0">
                  <p className="px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-wider text-zinc-400 dark:text-slate-500">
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
                            "flex w-full items-center justify-between gap-3 rounded-md px-2.5 py-2 text-left text-xs transition-colors cursor-pointer",
                            isActive
                              ? "bg-zinc-100 text-zinc-900 dark:bg-slate-900 dark:text-slate-100"
                              : "text-zinc-600 hover:bg-zinc-50 dark:text-slate-400 dark:hover:bg-slate-900/50"
                          )}
                        >
                          <span className="flex min-w-0 items-center gap-2.5">
                            <span className="shrink-0 text-zinc-500 dark:text-slate-400">
                              {item.icon}
                            </span>
                            <span className="truncate font-medium">{item.label}</span>
                          </span>
                          {item.meta ? (
                            <span className="shrink-0 font-mono text-[11px] text-zinc-400 dark:text-slate-500">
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
    </Dialog>
  );
}
