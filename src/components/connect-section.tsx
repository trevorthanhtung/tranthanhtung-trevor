"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  Check,
  Coffee,
  Copy,
  Phone,
  QrCode,
} from "lucide-react";
import { portfolioConfig, type SocialLink } from "@/data/portfolio";
import { useTranslation } from "@/components/providers/locale-provider";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion-reveal";
import { TiltCard } from "@/components/tilt-card";
import { Magnetic } from "@/components/magnetic";
import {
  FacebookIcon,
  GitHubIcon,
  GmailIcon,
  InstagramIcon,
  TikTokIcon,
  YouTubeIcon,
} from "@/components/brand-icons";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

function SocialIcon({ id }: { id: SocialLink["id"] }) {
  switch (id) {
    case "github":
      return <GitHubIcon className="h-[18px] w-[18px]" />;
    case "facebook":
      return <FacebookIcon className="h-[18px] w-[18px]" />;
    case "instagram":
      return <InstagramIcon className="h-[18px] w-[18px]" />;
    case "youtube":
      return <YouTubeIcon className="h-[18px] w-[18px]" />;
    case "tiktok":
      return <TikTokIcon className="h-[18px] w-[18px]" />;
  }
}

export function ConnectSection() {
  const { t } = useTranslation();
  const [qrOpen, setQrOpen] = useState(false);
  const [copiedField, setCopiedField] = useState<"email" | "phone" | "stk" | null>(
    null
  );

  const { vietQr, socials, email, phone } = portfolioConfig.profile;
  const qrUrl = `${vietQr.baseUrl}?accountName=${encodeURIComponent(
    vietQr.accountName
  )}`;

  const handleCopy = async (text: string, field: "email" | "phone" | "stk") => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Fallback ignored when clipboard unavailable
    }
  };

  return (
    <section id="connect" className="widget-compact py-16 sm:py-24">
      <div className="fold-container">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-wider text-zinc-500 dark:text-slate-400">
            {t.connect.eyebrow}
          </p>
          <h2 className="font-display mt-2 text-2xl font-semibold tracking-tight text-zinc-900 dark:text-slate-100 sm:text-4xl">
            {t.connect.title}
          </h2>
          <p className="widget-hide mt-2 max-w-prose text-sm text-zinc-600 dark:text-slate-400">
            {t.connect.subtitle}
          </p>
        </Reveal>

        {/* Direct Email & Phone Strip */}
        <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Reveal delay={0.04} y={16}>
            <div className="flex items-center justify-between gap-3 rounded-md border border-zinc-200 bg-white p-4 dark:border-slate-800/80 dark:bg-[#0c1018]">
              <a href={`mailto:${email}`} className="flex min-w-0 items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-zinc-200 dark:border-slate-800">
                  <GmailIcon className="h-[18px] w-[18px]" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-400 dark:text-slate-500">
                    {t.connect.emailLabel}
                  </p>
                  <p className="truncate font-mono text-xs font-medium text-zinc-900 hover:underline dark:text-slate-100 sm:text-sm">
                    {email}
                  </p>
                </div>
              </a>
              <Button
                type="button"
                size="sm"
                variant="ghost"
                onClick={() => handleCopy(email, "email")}
                className="shrink-0 gap-1.5 font-mono text-xs"
              >
                {copiedField === "email" ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                    <span className="hidden sm:inline">{t.connect.copied}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">{t.connect.copy}</span>
                  </>
                )}
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.08} y={16}>
            <div className="flex items-center justify-between gap-3 rounded-md border border-zinc-200 bg-white p-4 dark:border-slate-800/80 dark:bg-[#0c1018]">
              <a href={`tel:${phone}`} className="flex min-w-0 items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-zinc-200 text-zinc-700 dark:border-slate-800 dark:text-slate-300">
                  <Phone className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-400 dark:text-slate-500">
                    {t.connect.phoneLabel}
                  </p>
                  <p className="truncate font-mono text-xs font-medium text-zinc-900 hover:underline dark:text-slate-100 sm:text-sm">
                    {phone}
                  </p>
                </div>
              </a>
              <Button
                type="button"
                size="sm"
                variant="ghost"
                onClick={() => handleCopy(phone, "phone")}
                className="shrink-0 gap-1.5 font-mono text-xs"
              >
                {copiedField === "phone" ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                    <span className="hidden sm:inline">{t.connect.copied}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">{t.connect.copy}</span>
                  </>
                )}
              </Button>
            </div>
          </Reveal>
        </div>

        {/* 3x2 Socials + Coffee Grid */}
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
          {socials.map((item, idx) => (
            <Reveal key={item.id} delay={Math.min(idx * 0.05, 0.2)} y={16}>
              <TiltCard
                maxTilt={4}
                className="h-full rounded-md border border-zinc-200 bg-white transition-colors hover:border-zinc-400 dark:border-slate-800/80 dark:bg-[#0c1018] dark:hover:border-slate-600"
              >
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full items-center justify-between gap-3 p-4"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-zinc-200 text-zinc-700 dark:border-slate-800 dark:text-slate-300">
                      <SocialIcon id={item.id} />
                    </span>
                    <div className="min-w-0">
                      <p className="font-display truncate text-sm font-medium text-zinc-900 dark:text-slate-100">
                        {item.name}
                      </p>
                      <p className="truncate font-mono text-xs text-zinc-500 dark:text-slate-400">
                        {item.handle}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-400 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-zinc-900 dark:text-slate-500 dark:group-hover:text-slate-100" />
                </a>
              </TiltCard>
            </Reveal>
          ))}

          <Reveal delay={0.22} y={16} className="widget-hide">
            <TiltCard
              maxTilt={4}
              className="h-full rounded-md border border-zinc-200 bg-white transition-colors hover:border-zinc-400 dark:border-slate-800/80 dark:bg-[#0c1018] dark:hover:border-slate-600"
            >
              <button
                type="button"
                onClick={() => setQrOpen(true)}
                className="group flex h-full w-full cursor-pointer items-center justify-between gap-3 p-4 text-left"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-zinc-200 text-zinc-700 dark:border-slate-800 dark:text-slate-300">
                    <Coffee className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-display truncate text-sm font-medium text-zinc-900 dark:text-slate-100">
                      {t.connect.coffeeTitle}
                    </p>
                    <p className="truncate font-mono text-xs text-zinc-500 dark:text-slate-400">
                      {t.connect.coffeeHandle}
                    </p>
                  </div>
                </div>
                <QrCode className="h-4 w-4 shrink-0 text-zinc-400 transition-transform duration-200 group-hover:scale-110 group-hover:text-zinc-900 dark:text-slate-500 dark:group-hover:text-slate-100" />
              </button>
            </TiltCard>
          </Reveal>
        </div>
      </div>

      <Dialog open={qrOpen} onOpenChange={setQrOpen}>
        <DialogContent className="max-w-sm dark:border-slate-800 dark:bg-[#0c1018]">
          <DialogHeader>
            <DialogTitle className="font-display text-lg">
              {t.connect.supportTitle}
            </DialogTitle>
            <DialogDescription>{t.connect.supportDesc}</DialogDescription>
          </DialogHeader>

          <div className="mt-4 flex flex-col items-center gap-4">
            <div className="rounded-md border border-zinc-200 bg-white p-3">
              <Image
                src={qrUrl}
                alt={`${vietQr.bankName} - ${vietQr.accountNo}`}
                width={184}
                height={184}
                unoptimized
                className="h-44 w-44 object-contain"
              />
            </div>

            <div className="w-full divide-y divide-zinc-200 border-y border-zinc-200 text-xs dark:divide-slate-800 dark:border-slate-800">
              <div className="flex items-center justify-between gap-2 py-2.5">
                <span className="text-zinc-500 dark:text-slate-400">
                  {t.connect.bankLabel}
                </span>
                <span className="font-mono text-zinc-900 dark:text-slate-100">
                  {vietQr.bankName}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2 py-2.5">
                <span className="text-zinc-500 dark:text-slate-400">
                  {t.connect.accountLabel}
                </span>
                <span className="font-mono font-semibold text-zinc-900 dark:text-slate-100">
                  {vietQr.accountNo}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2 py-2.5">
                <span className="text-zinc-500 dark:text-slate-400">
                  {t.connect.ownerLabel}
                </span>
                <span className="font-mono text-zinc-900 dark:text-slate-100">
                  {vietQr.accountName}
                </span>
              </div>
            </div>

            <Magnetic className="w-full">
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => handleCopy(vietQr.accountNo, "stk")}
                className="w-full gap-1.5"
              >
                {copiedField === "stk" ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                    <span>{t.connect.copiedStk}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>
                      {t.connect.copyStk} - {vietQr.accountNo}
                    </span>
                  </>
                )}
              </Button>
            </Magnetic>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
