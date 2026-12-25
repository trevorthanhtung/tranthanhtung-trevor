"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useTranslation } from "@/components/providers/locale-provider";
import { cn } from "@/lib/utils";

type IosEra = "ios26" | "ios18";

interface IosInstallIllustrationProps {
  appName: string;
  domain: string;
  logoImage?: string;
}

function StatusBar({ light = false }: { light?: boolean }) {
  const ink = light
    ? "text-white"
    : "text-zinc-900 dark:text-zinc-100";

  return (
    <div
      className={cn(
        "relative z-20 flex h-[22px] shrink-0 items-center justify-between px-3 pt-0.5 select-none",
        ink
      )}
    >
      <span className="text-[8px] font-semibold tracking-tight tabular-nums">
        9:41
      </span>
      {/* Dynamic Island */}
      <div className="h-[10px] w-[42px] rounded-full bg-zinc-950 ring-1 ring-white/10" />
      {/* Signal + Wi-Fi + Battery */}
      <div className="flex items-center gap-1">
        <svg viewBox="0 0 14 10" className="h-[7px] w-[10px]" fill="currentColor" aria-hidden="true">
          <rect x="0.5" y="6.5" width="2.2" height="3" rx="0.6" />
          <rect x="4" y="4.5" width="2.2" height="5" rx="0.6" />
          <rect x="7.5" y="2.5" width="2.2" height="7" rx="0.6" />
          <rect x="11" y="0.5" width="2.2" height="9" rx="0.6" />
        </svg>
        <svg viewBox="0 0 18 10" className="h-[7.5px] w-[13px]" fill="none" aria-hidden="true">
          <rect
            x="0.7"
            y="1.2"
            width="13.6"
            height="7.6"
            rx="2"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeOpacity="0.6"
          />
          <rect x="2.2" y="2.7" width="9.8" height="4.6" rx="0.9" fill="currentColor" />
          <path d="M15.6 3.5V6.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeOpacity="0.55" />
        </svg>
      </div>
    </div>
  );
}

function HomeIndicator() {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-[4px] z-30 flex justify-center">
      <div className="h-[3px] w-[48px] rounded-full bg-zinc-900/75 dark:bg-white/75" />
    </div>
  );
}

function IosShareIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("h-3 w-3", className)}
    >
      <path d="M8 9.8V2.2" />
      <path d="M5 5L8 2L11 5" />
      <path d="M5 6.8H3.8C3.03 6.8 2.4 7.43 2.4 8.2V12.6C2.4 13.37 3.03 14 3.8 14H12.2C12.97 14 13.6 13.37 13.6 12.6V8.2C13.6 7.43 12.97 6.8 12.2 6.8H11" />
    </svg>
  );
}

function IosPlusSquareIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.45"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("h-3 w-3", className)}
    >
      <rect x="2" y="2" width="12" height="12" rx="3" />
      <path d="M8 5.2V10.8M5.2 8H10.8" />
    </svg>
  );
}

function IosLockIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 12 12"
      fill="currentColor"
      aria-hidden="true"
      className={cn("h-2 w-2 shrink-0", className)}
    >
      <path d="M4 5V3.8a2 2 0 1 1 4 0V5h.7A1.3 1.3 0 0 1 10 6.3v3.4A1.3 1.3 0 0 1 8.7 11H3.3A1.3 1.3 0 0 1 2 9.7V6.3A1.3 1.3 0 0 1 3.3 5H4Zm1.1 0h1.8V3.8a.9.9 0 0 0-1.8 0V5Z" />
    </svg>
  );
}

function MiniAppPage({
  appName,
  logoImage,
  gplxSubtitle,
  dimmed = false,
}: {
  appName: string;
  logoImage?: string;
  gplxSubtitle: string;
  dimmed?: boolean;
}) {
  const isToeic = appName.toLowerCase().includes("toeic");
  return (
    <div
      className={cn(
        "flex min-h-0 flex-1 flex-col gap-2 overflow-hidden px-2.5 pt-2 transition-opacity",
        dimmed && "opacity-40"
      )}
    >
      {/* Mini app top navbar */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5 min-w-0">
          <div className="relative h-4 w-4 shrink-0 overflow-hidden rounded-[4px] border border-black/10 bg-white p-0.5 dark:border-white/15">
            {logoImage ? (
              <Image
                src={logoImage}
                alt=""
                fill
                unoptimized
                className="object-contain"
              />
            ) : null}
          </div>
          <span className="truncate text-[8.5px] font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
            {appName}
          </span>
        </div>
        <span className="rounded-full bg-[#0d8a7e]/15 px-1.5 py-[1px] font-mono text-[6.5px] font-medium text-[#0d8a7e] dark:bg-[#2dd4bf]/15 dark:text-[#2dd4bf]">
          {isToeic ? "CBT" : "600Q"}
        </span>
      </div>

      {/* Mini hero card inside web app */}
      <div className="rounded-[9px] border border-black/[0.07] bg-zinc-50 p-2 dark:border-white/[0.08] dark:bg-zinc-900">
        <div className="flex items-baseline justify-between">
          <span className="text-[7px] font-medium text-zinc-500 dark:text-zinc-400">
            {isToeic ? "Listening & Reading" : gplxSubtitle}
          </span>
          <span className="font-mono text-[7px] font-semibold text-[#007AFF] dark:text-[#0A84FF]">
            {isToeic ? "0 - 990" : "A1 - B"}
          </span>
        </div>
        <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-black/[0.06] dark:bg-white/[0.08]">
          <div className="h-full w-2/3 rounded-full bg-[#007AFF] dark:bg-[#0A84FF]" />
        </div>
      </div>

      {/* Mini 2-up action tiles */}
      <div className="grid grid-cols-2 gap-1.5">
        <div className="rounded-[8px] border border-black/[0.06] bg-white p-1.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] dark:border-white/[0.08] dark:bg-zinc-900/90">
          <div className="h-1.5 w-8 rounded-full bg-zinc-900/80 dark:bg-zinc-100/80" />
          <div className="mt-1 h-1 w-11 rounded-full bg-zinc-400/50" />
        </div>
        <div className="rounded-[8px] border border-black/[0.06] bg-white p-1.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] dark:border-white/[0.08] dark:bg-zinc-900/90">
          <div className="h-1.5 w-7 rounded-full bg-[#0d8a7e]/80 dark:bg-[#2dd4bf]/80" />
          <div className="mt-1 h-1 w-10 rounded-full bg-zinc-400/50" />
        </div>
      </div>

      {/* Mini list strip */}
      <div className="rounded-[8px] border border-black/[0.06] bg-zinc-50/80 p-1.5 dark:border-white/[0.07] dark:bg-zinc-900/60">
        <div className="h-1.5 w-20 rounded-full bg-zinc-400/45" />
        <div className="mt-1.5 h-1 w-14 rounded-full bg-zinc-300/60 dark:bg-zinc-600/60" />
      </div>
    </div>
  );
}

function IosPhoneFrame({
  children,
  darkBg = false,
}: {
  children: React.ReactNode;
  darkBg?: boolean;
}) {
  return (
    <div className="h-[228px] w-[154px] shrink-0 rounded-[24px] bg-zinc-900 p-[3px] shadow-[0_10px_24px_-12px_rgba(0,0,0,0.32)] select-none dark:bg-zinc-700 sm:h-[246px] sm:w-full">
      <div
        className={cn(
          "relative flex h-full w-full flex-col overflow-hidden rounded-[21px] [clip-path:inset(0_round_21px)]",
          darkBg
            ? "bg-[#f2f2f7] dark:bg-[#1c1c1e]"
            : "bg-white dark:bg-[#0b0d12]"
        )}
        style={{
          fontFamily:
            '-apple-system, BlinkMacSystemFont, "SF Pro Text", var(--font-sans), sans-serif',
        }}
      >
        {children}
        <HomeIndicator />
      </div>
    </div>
  );
}

export function IosInstallIllustration({
  appName,
  domain,
  logoImage,
}: IosInstallIllustrationProps) {
  const { t } = useTranslation();
  const [era, setEra] = useState<IosEra>("ios26");
  const guide = t.works.iosGuide;
  const steps = era === "ios26" ? guide.steps26 : guide.steps18;

  return (
    <div className="flex flex-col gap-3">
      {/* iOS era toggle */}
      <div className="grid w-full grid-cols-2 items-center gap-1 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-0.5 sm:inline-flex sm:w-fit">
        <button
          type="button"
          onClick={() => setEra("ios26")}
          className={cn(
            "cursor-pointer rounded-[5px] px-2.5 py-1 text-center font-mono text-[11px] transition-colors duration-150",
            era === "ios26"
              ? "bg-[var(--bg-surface-solid)] font-medium text-[var(--text-primary)]"
              : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
          )}
        >
          {guide.ios26}
        </button>
        <button
          type="button"
          onClick={() => setEra("ios18")}
          className={cn(
            "cursor-pointer rounded-[5px] px-2.5 py-1 text-center font-mono text-[11px] transition-colors duration-150",
            era === "ios18"
              ? "bg-[var(--bg-surface-solid)] font-medium text-[var(--text-primary)]"
              : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
          )}
        >
          {guide.ios18}
        </button>
      </div>

      {/* 3 realistic portrait iPhone mockups */}
      <ol className="grid grid-cols-1 gap-3.5 sm:grid-cols-3 sm:gap-3">
        {era === "ios26" ? (
          <>
            {/* iOS 26 Step 1: Compact Liquid Glass dock + ... highlighted */}
            <li className="flex items-center gap-3 sm:flex-col sm:items-stretch sm:gap-2">
              <IosPhoneFrame>
                <StatusBar />
                <MiniAppPage appName={appName} logoImage={logoImage} gplxSubtitle={guide.gplxSubtitle} />

                {/* Floating iOS 26 Liquid Glass bottom controls */}
                <div className="relative z-20 shrink-0 px-2 pb-[15px] pt-2">
                  <div className="flex items-center gap-1.5">
                    {/* Back orb */}
                    <div className="flex h-[24px] w-[24px] shrink-0 items-center justify-center rounded-full border border-black/10 bg-white/85 text-zinc-600 shadow-[0_2px_8px_rgba(0,0,0,0.08)] backdrop-blur-md dark:border-white/15 dark:bg-zinc-800/85 dark:text-zinc-300">
                      <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M7.5 2.5L4 6l3.5 3.5" />
                      </svg>
                    </div>

                    {/* Floating glass address capsule */}
                    <div className="flex h-[24px] min-w-0 flex-1 items-center justify-center gap-1 rounded-full border border-black/10 bg-white/85 px-2 shadow-[0_2px_8px_rgba(0,0,0,0.08)] backdrop-blur-md dark:border-white/15 dark:bg-zinc-800/85">
                      <IosLockIcon className="text-zinc-400 dark:text-zinc-500" />
                      <span className="truncate text-[7px] font-medium text-zinc-800 dark:text-zinc-100">
                        {domain}
                      </span>
                    </div>

                    {/* Highlighted ... Liquid Glass orb */}
                    <div className="relative flex h-[24px] w-[24px] shrink-0 items-center justify-center rounded-full border border-[#007AFF] bg-[#007AFF]/12 text-[#007AFF] shadow-[0_0_0_3.5px_rgba(0,122,255,0.22)] backdrop-blur-md dark:border-[#0A84FF] dark:bg-[#0A84FF]/20 dark:text-[#0A84FF]">
                      <div className="flex items-center gap-[2px]">
                        <span className="h-[2.6px] w-[2.6px] rounded-full bg-current" />
                        <span className="h-[2.6px] w-[2.6px] rounded-full bg-current" />
                        <span className="h-[2.6px] w-[2.6px] rounded-full bg-current" />
                      </div>
                    </div>
                  </div>
                </div>
              </IosPhoneFrame>

              <div className="flex min-w-0 items-start gap-1.5">
                <span className="mt-0.5 shrink-0 font-mono text-[11px] tabular-nums text-[var(--accent)]">
                  01
                </span>
                <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                  {steps[0]}
                </p>
              </div>
            </li>

            {/* iOS 26 Step 2: Liquid Glass popover (Share) -> Share Sheet (Add to Home Screen) */}
            <li className="flex items-center gap-3 sm:flex-col sm:items-stretch sm:gap-2">
              <IosPhoneFrame>
                <StatusBar />
                <div className="relative flex flex-1 flex-col overflow-hidden">
                  <MiniAppPage appName={appName} logoImage={logoImage} gplxSubtitle={guide.gplxSubtitle} dimmed />

                  {/* Dark frosted scrim + floating menus */}
                  <div className="absolute inset-0 z-10 flex flex-col justify-end gap-2 bg-black/15 px-2.5 pb-[14px] pt-2 dark:bg-black/40">
                    {/* iOS 26 floating Liquid Glass popover */}
                    <div className="ml-auto w-[86%] rounded-[12px] border border-white/60 bg-white/92 p-1 shadow-[0_8px_20px_rgba(0,0,0,0.16)] backdrop-blur-md dark:border-white/15 dark:bg-[#2c2c2e]/95">
                      <div className="flex items-center justify-between rounded-[7px] bg-[#007AFF]/12 px-2 py-1.5 text-[#007AFF] ring-1 ring-[#007AFF]/60 dark:bg-[#0A84FF]/20 dark:text-[#0A84FF] dark:ring-[#0A84FF]/60">
                        <span className="text-[8.5px] font-semibold">
                          {guide.shareLabel}
                        </span>
                        <IosShareIcon className="h-3 w-3" />
                      </div>
                      <div className="mt-0.5 flex items-center justify-between px-2 py-1 text-zinc-500 dark:text-zinc-400">
                        <span className="text-[7.5px]">{guide.findLabel}</span>
                        <svg viewBox="0 0 14 14" className="h-2.5 w-2.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
                          <circle cx="6" cy="6" r="3.6" />
                          <path d="M9 9l2.6 2.6" />
                        </svg>
                      </div>
                    </div>

                    {/* Step connector chevron */}
                    <div className="flex justify-center">
                      <svg viewBox="0 0 14 14" className="h-3 w-3 text-[#007AFF] dark:text-[#0A84FF]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M7 2.5v8.5M3.8 8L7 11.2 10.2 8" />
                      </svg>
                    </div>

                    {/* Share sheet bottom group -> More / Add to Home Screen */}
                    <div className="rounded-[13px] border border-black/[0.06] bg-[#f2f2f7]/95 p-1.5 shadow-[0_6px_18px_rgba(0,0,0,0.18)] backdrop-blur-md dark:border-white/10 dark:bg-[#1c1c1e]/95">
                      <div className="mb-1 flex items-center justify-between px-1.5 text-[7px] font-medium text-zinc-500 dark:text-zinc-400">
                        <span>{guide.moreLabel}</span>
                        <span>...</span>
                      </div>
                      <div className="flex items-center justify-between rounded-[8px] bg-white px-2 py-1.5 text-[#007AFF] ring-1 ring-[#007AFF]/70 shadow-xs dark:bg-[#2c2c2e] dark:text-[#0A84FF] dark:ring-[#0A84FF]/70">
                        <span className="truncate text-[8px] font-semibold text-zinc-900 dark:text-zinc-100">
                          {guide.addHomeLabel}
                        </span>
                        <IosPlusSquareIcon className="h-3 w-3 shrink-0" />
                      </div>
                    </div>
                  </div>
                </div>
              </IosPhoneFrame>

              <div className="flex min-w-0 items-start gap-1.5">
                <span className="mt-0.5 shrink-0 font-mono text-[11px] tabular-nums text-[var(--accent)]">
                  02
                </span>
                <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                  {steps[1]}
                </p>
              </div>
            </li>

            {/* iOS 26 Step 3: Add to Home Screen sheet + Green Web App toggle ON + Blue Add pill */}
            <li className="flex items-center gap-3 sm:flex-col sm:items-stretch sm:gap-2">
              <IosPhoneFrame darkBg>
                <StatusBar />

                <div className="flex flex-1 flex-col px-2.5 pb-[14px] pt-1">
                  {/* Sheet top bar: X | Title | Blue Add */}
                  <div className="flex items-center justify-between py-1">
                    <span className="flex h-[18px] w-[18px] items-center justify-center rounded-full bg-black/[0.07] text-zinc-600 dark:bg-white/[0.12] dark:text-zinc-300">
                      <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                        <path d="M3 3l6 6M9 3L3 9" />
                      </svg>
                    </span>
                    <span className="truncate px-1 text-[7.5px] font-semibold text-zinc-900 dark:text-zinc-100">
                      {guide.addHomeLabel}
                    </span>
                    <span className="rounded-full bg-[#007AFF] px-2 py-[2.5px] text-[7.5px] font-semibold text-white shadow-[0_0_0_3px_rgba(0,122,255,0.25)] dark:bg-[#0A84FF]">
                      {guide.addAction}
                    </span>
                  </div>

                  {/* Elevated white app icon & name card */}
                  <div className="mt-2.5 flex items-center gap-2 rounded-[11px] bg-white p-2 shadow-[0_1px_3px_rgba(0,0,0,0.06)] dark:bg-[#2c2c2e]">
                    <div className="relative h-7 w-7 shrink-0 overflow-hidden rounded-[7px] border border-black/10 bg-white p-1 dark:border-white/10">
                      {logoImage ? (
                        <Image
                          src={logoImage}
                          alt=""
                          fill
                          unoptimized
                          className="object-contain"
                        />
                      ) : null}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[8.5px] font-semibold text-zinc-900 dark:text-zinc-100">
                        {appName}
                      </p>
                      <p className="truncate text-[6.8px] text-zinc-500 dark:text-zinc-400">
                        {domain}
                      </p>
                    </div>
                  </div>

                  {/* iOS 26 Open as Web App green switch */}
                  <div className="mt-2.5 flex items-center justify-between gap-1.5 rounded-[11px] bg-white px-2.5 py-2 shadow-[0_1px_3px_rgba(0,0,0,0.06)] ring-1 ring-[#34C759]/50 dark:bg-[#2c2c2e] dark:ring-[#30D158]/50">
                    <span className="truncate text-[7.5px] font-medium text-zinc-900 dark:text-zinc-100">
                      {guide.webAppLabel}
                    </span>
                    {/* Authentic iOS Green Toggle ON */}
                    <div className="flex h-[14px] w-[24px] shrink-0 items-center justify-end rounded-full bg-[#34C759] p-[1.5px] dark:bg-[#30D158]">
                      <div className="h-[11px] w-[11px] rounded-full bg-white shadow-xs" />
                    </div>
                  </div>
                </div>
              </IosPhoneFrame>

              <div className="flex min-w-0 items-start gap-1.5">
                <span className="mt-0.5 shrink-0 font-mono text-[11px] tabular-nums text-[var(--accent)]">
                  03
                </span>
                <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                  {steps[2]}
                </p>
              </div>
            </li>
          </>
        ) : (
          <>
            {/* iOS 18 Step 1: Classic Safari full bottom dock + center Share highlighted */}
            <li className="flex items-center gap-3 sm:flex-col sm:items-stretch sm:gap-2">
              <IosPhoneFrame>
                <StatusBar />
                <MiniAppPage appName={appName} logoImage={logoImage} gplxSubtitle={guide.gplxSubtitle} />

                {/* Authentic iOS 15-18 bottom bar */}
                <div className="relative z-20 shrink-0 border-t border-black/10 bg-[#f7f7f7] px-2 pb-[15px] pt-1.5 dark:border-white/10 dark:bg-[#1c1c1e]">
                  {/* Classic full-width address pill */}
                  <div className="flex h-[20px] items-center justify-between rounded-[7px] bg-black/[0.065] px-2 dark:bg-white/[0.11]">
                    <span className="text-[7px] font-semibold tracking-tighter text-zinc-500 dark:text-zinc-400">
                      aA
                    </span>
                    <div className="flex min-w-0 items-center gap-0.5 px-1">
                      <IosLockIcon className="text-zinc-500 dark:text-zinc-400" />
                      <span className="truncate text-[6.8px] font-medium text-zinc-800 dark:text-zinc-100">
                        {domain}
                      </span>
                    </div>
                    <svg viewBox="0 0 12 12" className="h-2.5 w-2.5 shrink-0 text-zinc-500 dark:text-zinc-400" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
                      <path d="M9.6 6A3.6 3.6 0 1 1 8.5 3.4" />
                      <path d="M8.8 1.6v2.1H6.7" />
                    </svg>
                  </div>

                  {/* Classic 5-icon toolbar with center Share highlighted */}
                  <div className="mt-1.5 flex items-center justify-between px-1">
                    {/* Back */}
                    <svg viewBox="0 0 12 12" className="h-3 w-3 text-[#007AFF]/70 dark:text-[#0A84FF]/70" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M7.5 2.5L4 6l3.5 3.5" />
                    </svg>
                    {/* Forward */}
                    <svg viewBox="0 0 12 12" className="h-3 w-3 text-zinc-400/55" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4.5 2.5L8 6l-3.5 3.5" />
                    </svg>
                    {/* Center Share (Highlighted) */}
                    <div className="flex h-[22px] w-[22px] items-center justify-center rounded-full bg-[#007AFF]/14 text-[#007AFF] ring-[1.5px] ring-[#007AFF] shadow-[0_0_0_3px_rgba(0,122,255,0.2)] dark:bg-[#0A84FF]/20 dark:text-[#0A84FF] dark:ring-[#0A84FF]">
                      <IosShareIcon className="h-3 w-3" />
                    </div>
                    {/* Bookmarks */}
                    <svg viewBox="0 0 14 14" className="h-3 w-3 text-[#007AFF]/70 dark:text-[#0A84FF]/70" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M2 3h4c.6 0 1 .4 1 1v7.5c-.6-.4-1.2-.5-2-.5H2V3Z" />
                      <path d="M12 3H8c-.6 0-1 .4-1 1v7.5c.6-.4 1.2-.5 2-.5h3V3Z" />
                    </svg>
                    {/* Tabs */}
                    <svg viewBox="0 0 14 14" className="h-3 w-3 text-[#007AFF]/70 dark:text-[#0A84FF]/70" fill="none" stroke="currentColor" strokeWidth="1.3">
                      <rect x="2" y="4.2" width="6.5" height="6.5" rx="1.2" />
                      <path d="M4.5 4.2V3.2c0-.6.5-1 1-1h4.8c.6 0 1 .4 1 1V8c0 .6-.4 1-1 1H8.5" />
                    </svg>
                  </div>
                </div>
              </IosPhoneFrame>

              <div className="flex min-w-0 items-start gap-1.5">
                <span className="mt-0.5 shrink-0 font-mono text-[11px] tabular-nums text-[var(--accent)]">
                  01
                </span>
                <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                  {steps[0]}
                </p>
              </div>
            </li>

            {/* iOS 18 Step 2: Authentic Share Sheet with AirDrop/Messages/Mail/Notes + Add to Home Screen */}
            <li className="flex items-center gap-3 sm:flex-col sm:items-stretch sm:gap-2">
              <IosPhoneFrame>
                <StatusBar />
                <div className="relative flex flex-1 flex-col overflow-hidden">
                  <MiniAppPage appName={appName} logoImage={logoImage} gplxSubtitle={guide.gplxSubtitle} dimmed />

                  {/* Authentic iOS 18 Share Sheet bottom drawer */}
                  <div className="absolute inset-x-0 bottom-0 top-[14px] z-10 flex flex-col rounded-t-[15px] border-t border-black/10 bg-[#f2f2f7] px-2 pb-[12px] pt-1.5 shadow-[0_-6px_20px_rgba(0,0,0,0.18)] dark:border-white/10 dark:bg-[#1c1c1e]">
                    <div className="mx-auto mb-1.5 h-[3px] w-7 rounded-full bg-zinc-400/50" />

                    {/* Page header preview */}
                    <div className="flex items-center gap-1.5 pb-2 border-b border-black/[0.06] dark:border-white/[0.08]">
                      <div className="relative h-5 w-5 shrink-0 overflow-hidden rounded-[5px] border border-black/10 bg-white p-0.5">
                        {logoImage ? (
                          <Image
                            src={logoImage}
                            alt=""
                            fill
                            unoptimized
                            className="object-contain"
                          />
                        ) : null}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[7.5px] font-semibold leading-tight text-zinc-900 dark:text-zinc-100">
                          {appName}
                        </p>
                        <p className="truncate text-[6.3px] text-zinc-500 dark:text-zinc-400">
                          {domain}
                        </p>
                      </div>
                      <span className="flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full bg-black/10 text-[7px] text-zinc-600 dark:bg-white/15 dark:text-zinc-300">
                        ×
                      </span>
                    </div>

                    {/* Authentic colored iOS Share apps row */}
                    <div className="flex items-center justify-between py-2">
                      {/* AirDrop */}
                      <div className="flex h-6 w-6 items-center justify-center rounded-[6px] bg-white shadow-2xs dark:bg-[#2c2c2e]">
                        <svg viewBox="0 0 16 16" className="h-4 w-4 text-[#007AFF]" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
                          <path d="M4.2 11.8a5.5 5.5 0 1 1 7.6 0" />
                          <path d="M5.8 10.2a3.2 3.2 0 1 1 4.4 0" />
                          <circle cx="8" cy="8.2" r="1" fill="currentColor" stroke="none" />
                        </svg>
                      </div>
                      {/* Messages */}
                      <div className="flex h-6 w-6 items-center justify-center rounded-[6px] bg-[#34C759]">
                        <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 text-white" fill="currentColor">
                          <path d="M8 3C4.9 3 2.5 5 2.5 7.5c0 1.3.7 2.5 1.8 3.3L3.7 13l2.4-.9c.6.2 1.2.3 1.9.3 3.1 0 5.5-2 5.5-4.9C13.5 5 11.1 3 8 3Z" />
                        </svg>
                      </div>
                      {/* Mail */}
                      <div className="flex h-6 w-6 items-center justify-center rounded-[6px] bg-[#007AFF]">
                        <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 text-white" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                          <rect x="2.2" y="4" width="11.6" height="8" rx="1.4" />
                          <path d="M2.6 4.6L8 8.6l5.4-4" />
                        </svg>
                      </div>
                      {/* Notes */}
                      <div className="flex h-6 w-6 flex-col overflow-hidden rounded-[6px] bg-white shadow-2xs">
                        <div className="h-2 w-full bg-[#FFCC00]" />
                        <div className="flex flex-1 flex-col justify-center gap-[2px] px-1">
                          <div className="h-[1px] w-full bg-zinc-300" />
                          <div className="h-[1px] w-3/4 bg-zinc-300" />
                        </div>
                      </div>
                    </div>

                    {/* Grouped white actions list */}
                    <div className="mt-auto overflow-hidden rounded-[10px] bg-white shadow-[0_1px_3px_rgba(0,0,0,0.06)] dark:bg-[#2c2c2e]">
                      <div className="flex items-center justify-between border-b border-black/[0.06] px-2 py-1.5 text-zinc-500 dark:border-white/[0.08] dark:text-zinc-400">
                        <span className="text-[7.5px]">{guide.copyLabel}</span>
                        <svg viewBox="0 0 14 14" className="h-2.5 w-2.5" fill="none" stroke="currentColor" strokeWidth="1.3">
                          <rect x="4.5" y="4.5" width="7" height="7" rx="1.2" />
                          <path d="M9.5 4.5V3.2c0-.6-.5-1-1-1H3.2c-.6 0-1 .4-1 1v5.3c0 .5.4 1 1 1h1.3" />
                        </svg>
                      </div>
                      <div className="flex items-center justify-between bg-[#007AFF]/12 px-2 py-1.5 text-[#007AFF] ring-1 ring-inset ring-[#007AFF]/70 dark:bg-[#0A84FF]/20 dark:text-[#0A84FF] dark:ring-[#0A84FF]/70">
                        <span className="truncate text-[7.8px] font-semibold text-zinc-900 dark:text-zinc-100">
                          {guide.addHomeLabel}
                        </span>
                        <IosPlusSquareIcon className="h-3 w-3 shrink-0" />
                      </div>
                    </div>
                  </div>
                </div>
              </IosPhoneFrame>

              <div className="flex min-w-0 items-start gap-1.5">
                <span className="mt-0.5 shrink-0 font-mono text-[11px] tabular-nums text-[var(--accent)]">
                  02
                </span>
                <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                  {steps[1]}
                </p>
              </div>
            </li>

            {/* iOS 18 Step 3: Classic Add to Home Screen confirmation */}
            <li className="flex items-center gap-3 sm:flex-col sm:items-stretch sm:gap-2">
              <IosPhoneFrame darkBg>
                <StatusBar />

                <div className="flex flex-1 flex-col px-2.5 pb-[14px] pt-1">
                  {/* Classic iOS nav bar: Cancel | Title | Add */}
                  <div className="flex items-center justify-between py-1">
                    <span className="text-[7.8px] text-[#007AFF] dark:text-[#0A84FF]">
                      {guide.cancelLabel}
                    </span>
                    <span className="truncate px-1 text-[7.5px] font-semibold text-zinc-900 dark:text-zinc-100">
                      {guide.addHomeLabel}
                    </span>
                    <span className="rounded-full bg-[#007AFF]/12 px-1.5 py-[2px] text-[7.8px] font-semibold text-[#007AFF] ring-[1.5px] ring-[#007AFF] dark:bg-[#0A84FF]/20 dark:text-[#0A84FF] dark:ring-[#0A84FF]">
                      {guide.addAction}
                    </span>
                  </div>

                  {/* Classic grouped app icon + name/url rows */}
                  <div className="mt-3 flex items-center gap-2 rounded-[11px] bg-white p-2.5 shadow-[0_1px_3px_rgba(0,0,0,0.06)] dark:bg-[#2c2c2e]">
                    <div className="relative h-8 w-8 shrink-0 overflow-hidden rounded-[8px] border border-black/10 bg-white p-1 shadow-2xs dark:border-white/10">
                      {logoImage ? (
                        <Image
                          src={logoImage}
                          alt=""
                          fill
                          unoptimized
                          className="object-contain"
                        />
                      ) : null}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between border-b border-black/[0.08] pb-1 dark:border-white/[0.1]">
                        <span className="truncate text-[8.5px] font-semibold text-zinc-900 dark:text-zinc-100">
                          {appName}
                        </span>
                        <span className="ml-1 flex h-2.5 w-2.5 shrink-0 items-center justify-center rounded-full bg-zinc-300 text-[6px] text-white dark:bg-zinc-600">
                          ×
                        </span>
                      </div>
                      <p className="truncate pt-1 text-[6.8px] text-zinc-500 dark:text-zinc-400">
                        https://{domain}
                      </p>
                    </div>
                  </div>
                </div>
              </IosPhoneFrame>

              <div className="flex min-w-0 items-start gap-1.5">
                <span className="mt-0.5 shrink-0 font-mono text-[11px] tabular-nums text-[var(--accent)]">
                  03
                </span>
                <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                  {steps[2]}
                </p>
              </div>
            </li>
          </>
        )}
      </ol>
    </div>
  );
}
