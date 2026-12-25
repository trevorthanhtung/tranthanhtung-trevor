"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Check, Copy, Eye, QrCode } from "lucide-react";
import { portfolioConfig } from "@/data/portfolio";
import { useTranslation } from "@/components/providers/locale-provider";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export function ConnectSection() {
  const { locale, t } = useTranslation();
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [qrOpen, setQrOpen] = useState(false);
  const [phoneVisible, setPhoneVisible] = useState(false);
  const [copiedField, setCopiedField] = useState<"email" | "phone" | "stk" | null>(
    null
  );
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "center center"],
  });

  const headingX = useTransform(scrollYProgress, [0, 1], [-36, 0]);
  const headingOpacity = useTransform(scrollYProgress, [0, 0.8], [0.35, 1]);

  const { vietQr, socials, email, phone, linkedinUrl } = portfolioConfig.profile;
  const qrUrl = `${vietQr.baseUrl}?accountName=${encodeURIComponent(
    vietQr.accountName
  )}`;

  const handleCopy = async (text: string, field: "email" | "phone" | "stk") => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedField(null);
        copyTimerRef.current = null;
      }, 1800);
    } catch {
      // Fallback ignored when clipboard unavailable
    }
  };

  return (
    <section
      id="connect"
      ref={sectionRef}
      className="widget-compact relative overflow-x-clip py-20 sm:py-28"
    >
      <div className="fold-container">
        <div className="mb-12 grid grid-cols-1 items-end gap-4 lg:mb-16 lg:grid-cols-12">
          <motion.div
            style={reduced ? undefined : { x: headingX, opacity: headingOpacity }}
            className="lg:col-span-8"
          >
            <p className="font-mono text-xs tabular-nums text-[var(--accent)]">
              {t.connect.index} - {t.nav.connect}
            </p>
            <h2 className="font-display mt-3 text-[clamp(2.5rem,6vw,5.25rem)] font-medium leading-[0.98] tracking-[-0.035em] text-[var(--text-primary)]">
              {t.connect.title}
            </h2>
          </motion.div>
          <p className="widget-hide max-w-md text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base lg:col-span-4 lg:justify-self-end lg:text-right">
            {t.connect.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left 6 cols: Priority Work Channels (Email + LinkedIn + Masked Phone) */}
          <div className="stage-panel flex flex-col justify-between divide-y divide-[var(--border-hairline)] rounded-md px-5 sm:px-8 lg:col-span-6">
            <div className="flex flex-col gap-2 py-5 sm:py-6">
              <div className="flex items-center justify-between gap-3">
                <p className="font-mono text-xs text-[var(--accent)]">
                  {t.connect.emailLabel}
                </p>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => handleCopy(email, "email")}
                  className="shrink-0 font-mono text-xs"
                >
                  {copiedField === "email" ? (
                    <>
                      <Check
                        className="h-3.5 w-3.5 text-[var(--positive)]"
                        strokeWidth={1.5}
                      />
                      <span>{t.connect.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" strokeWidth={1.5} />
                      <span>{t.connect.copy}</span>
                    </>
                  )}
                </Button>
              </div>
              <a
                href={`mailto:${email}`}
                className="font-display block break-all text-lg font-medium tracking-[-0.02em] text-[var(--text-primary)] transition-opacity duration-150 hover:opacity-75 sm:text-2xl lg:text-[26px]"
              >
                {email}
              </a>
            </div>

            <div className="flex flex-col gap-2 py-5 sm:py-6">
              <div className="flex items-center justify-between gap-3">
                <p className="font-mono text-xs text-[var(--accent)]">
                  {t.connect.linkedinLabel}
                </p>
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-md border border-[var(--border-hairline)] px-3 font-mono text-xs text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:bg-[var(--bg-subtle)] sm:h-9"
                >
                  <span>{t.connect.linkedinOpen}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </a>
              </div>
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-display block text-lg font-medium tracking-[-0.02em] text-[var(--text-primary)] transition-opacity duration-150 hover:opacity-75 sm:text-2xl"
              >
                Thanh Tùng Trần
              </a>
            </div>

            {/* Phone masked by default to prevent automated scraping */}
            <div className="flex flex-col gap-2 py-5">
              <div className="flex items-center justify-between gap-3">
                <p className="font-mono text-xs text-[var(--text-muted)]">
                  {t.connect.phoneLabel}
                </p>
                {phoneVisible ? (
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => handleCopy(phone, "phone")}
                    className="shrink-0 font-mono text-xs"
                  >
                    {copiedField === "phone" ? (
                      <>
                        <Check
                          className="h-3.5 w-3.5 text-[var(--positive)]"
                          strokeWidth={1.5}
                        />
                        <span>{t.connect.copied}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" strokeWidth={1.5} />
                        <span>{t.connect.copy}</span>
                      </>
                    )}
                  </Button>
                ) : (
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => setPhoneVisible(true)}
                    className="shrink-0 font-mono text-xs"
                  >
                    <Eye className="h-3.5 w-3.5" strokeWidth={1.5} />
                    <span>{t.connect.revealPhone}</span>
                  </Button>
                )}
              </div>
              {phoneVisible ? (
                <a
                  href={`tel:${phone}`}
                  className="font-mono block text-base tabular-nums text-[var(--text-primary)] transition-opacity duration-150 hover:opacity-75 sm:text-lg"
                >
                  {phone}
                </a>
              ) : (
                <p className="font-mono text-xs text-[var(--text-secondary)]">
                  {t.connect.phoneHiddenText}
                </p>
              )}
            </div>
          </div>

          {/* Right 6 cols: Secondary Channels & Coffee Support */}
          <ul className="stage-panel divide-y divide-[var(--border-hairline)] overflow-hidden rounded-md lg:col-span-6">
            {socials
              .filter((item) => item.id !== "linkedin")
              .map((item) => (
              <li key={item.id}>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sweep-row group flex items-center justify-between gap-3 px-5 py-3.5 text-[var(--text-primary)] sm:gap-4 sm:px-7 sm:py-4"
                >
                  <span className="relative z-10 min-w-0 text-sm font-medium sm:text-base">
                    {item.name[locale]}
                  </span>
                  <span className="relative z-10 flex shrink-0 items-center gap-2 font-mono text-xs opacity-75 transition-opacity duration-150 group-hover:opacity-100 sm:gap-3">
                    <span>{item.handle}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </span>
                </a>
              </li>
            ))}

            <li className="widget-hide">
              <button
                type="button"
                onClick={() => setQrOpen(true)}
                className="sweep-row group flex w-full cursor-pointer items-center justify-between gap-3 px-5 py-3.5 text-left text-[var(--text-primary)] sm:gap-4 sm:px-7 sm:py-4"
              >
                <span className="relative z-10 text-sm font-medium sm:text-base">
                  {t.connect.coffeeTitle}
                </span>
                <span className="relative z-10 flex shrink-0 items-center gap-2 font-mono text-xs text-[var(--accent)] group-hover:text-inherit sm:gap-3">
                  <span>{t.connect.coffeeHandle}</span>
                  <QrCode className="h-3.5 w-3.5" strokeWidth={1.5} />
                </span>
              </button>
            </li>
          </ul>
        </div>
      </div>

      <Dialog open={qrOpen} onOpenChange={setQrOpen}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle>{t.connect.supportTitle}</DialogTitle>
            <DialogDescription>{t.connect.supportDesc}</DialogDescription>
          </DialogHeader>

          <div className="mt-5 flex flex-col items-center gap-4">
            <div className="border border-[var(--border-hairline)] bg-white p-3">
              <Image
                src={qrUrl}
                alt={`${vietQr.bankName} - ${vietQr.accountNo}`}
                width={184}
                height={184}
                unoptimized
                className="h-44 w-44 object-contain"
              />
            </div>

            <div className="w-full divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)] text-xs">
              <div className="flex items-center justify-between gap-2 py-2.5">
                <span className="text-[var(--text-muted)]">
                  {t.connect.bankLabel}
                </span>
                <span className="font-mono text-[var(--text-primary)]">
                  {vietQr.bankName}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2 py-2.5">
                <span className="text-[var(--text-muted)]">
                  {t.connect.accountLabel}
                </span>
                <span className="font-mono font-medium tabular-nums text-[var(--text-primary)]">
                  {vietQr.accountNo}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2 py-2.5">
                <span className="text-[var(--text-muted)]">
                  {t.connect.ownerLabel}
                </span>
                <span className="font-mono text-[var(--text-primary)]">
                  {vietQr.accountName}
                </span>
              </div>
            </div>

            <Button
              type="button"
              size="default"
              variant="outline"
              onClick={() => handleCopy(vietQr.accountNo, "stk")}
              className="w-full"
            >
              {copiedField === "stk" ? (
                <>
                  <Check
                    className="h-4 w-4 text-[var(--positive)]"
                    strokeWidth={1.5}
                  />
                  <span>{t.connect.copiedStk}</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" strokeWidth={1.5} />
                  <span>
                    {t.connect.copyStk} - {vietQr.accountNo}
                  </span>
                </>
              )}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
