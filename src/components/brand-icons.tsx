import React from "react";
import { cn } from "@/lib/utils";

interface IconProps {
  className?: string;
}

export function GmailIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("h-4 w-4", className)}
    >
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

export function YouTubeIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("h-4 w-4", className)}
    >
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3z" />
    </svg>
  );
}

export function TikTokIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("h-4 w-4", className)}
    >
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  );
}

export function InstagramIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("h-4 w-4", className)}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function FacebookIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("h-4 w-4", className)}
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

export function GitHubIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("h-4 w-4", className)}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

export function WindowsIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={cn("h-3.5 w-3.5", className)}
    >
      <rect x="2.5" y="2.5" width="8.75" height="8.75" rx="1.2" />
      <rect x="12.75" y="2.5" width="8.75" height="8.75" rx="1.2" />
      <rect x="2.5" y="12.75" width="8.75" height="8.75" rx="1.2" />
      <rect x="12.75" y="12.75" width="8.75" height="8.75" rx="1.2" />
    </svg>
  );
}

export function AndroidIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={cn("h-3.5 w-3.5", className)}
    >
      <path
        d="M7.6 10.1 5.5 6.4M16.4 10.1 18.5 6.4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M3.2 17.6A8.8 8.6 0 0 1 20.8 17.6H3.2ZM9.75 14a1.15 1.15 0 1 0-2.3 0a1.15 1.15 0 1 0 2.3 0ZM16.55 14a1.15 1.15 0 1 0-2.3 0a1.15 1.15 0 1 0 2.3 0Z"
      />
    </svg>
  );
}

export function WindowsWatermark({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className={cn("pointer-events-none select-none", className)}
    >
      <rect x="12" y="12" width="44" height="44" rx="10" fill="#60a5fa" fillOpacity="0.85" />
      <rect x="64" y="12" width="44" height="44" rx="10" fill="#38bdf8" fillOpacity="0.65" />
      <rect x="12" y="64" width="44" height="44" rx="10" fill="#2563eb" fillOpacity="0.72" />
      <rect x="64" y="64" width="44" height="44" rx="10" fill="#0ea5e9" fillOpacity="0.92" />
    </svg>
  );
}

export function CrossPlatformWatermark({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 140 120"
      fill="none"
      aria-hidden="true"
      className={cn("pointer-events-none select-none", className)}
    >
      {/* Desktop Monitor */}
      <rect x="26" y="10" width="96" height="66" rx="12" fill="#2dd4bf" fillOpacity="0.58" />
      <rect x="58" y="82" width="32" height="7" rx="3.5" fill="#0d9488" fillOpacity="0.55" />
      {/* Tablet overlapping lower-right */}
      <rect x="76" y="42" width="54" height="66" rx="10" fill="#14b8a6" fillOpacity="0.78" />
      <rect x="96" y="98" width="14" height="3.5" rx="1.75" fill="#ffffff" fillOpacity="0.8" />
      {/* Phone overlapping front-left */}
      <rect x="14" y="48" width="38" height="64" rx="9" fill="#0d9488" fillOpacity="0.92" />
      <rect x="26" y="103" width="14" height="3.5" rx="1.75" fill="#ffffff" fillOpacity="0.85" />
    </svg>
  );
}

export function YouTubeWatermark({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 140 110"
      fill="none"
      aria-hidden="true"
      className={cn("pointer-events-none select-none", className)}
    >
      <rect x="10" y="14" width="120" height="82" rx="24" fill="#ef4444" fillOpacity="0.85" />
      <rect x="10" y="14" width="60" height="82" rx="24" fill="#f87171" fillOpacity="0.38" />
      <path d="M58 37L92 55L58 73V37Z" fill="#ffffff" fillOpacity="0.95" />
    </svg>
  );
}

export function ExtensionWatermark({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 130 120"
      fill="none"
      aria-hidden="true"
      className={cn("pointer-events-none select-none", className)}
    >
      <rect x="14" y="24" width="76" height="82" rx="14" fill="#6366f1" fillOpacity="0.68" />
      <rect x="28" y="44" width="44" height="8" rx="4" fill="#ffffff" fillOpacity="0.85" />
      <rect x="28" y="60" width="36" height="8" rx="4" fill="#ffffff" fillOpacity="0.72" />
      <rect x="28" y="76" width="28" height="8" rx="4" fill="#ffffff" fillOpacity="0.62" />
      <circle cx="92" cy="40" r="24" fill="#3b82f6" fillOpacity="0.72" />
      <circle cx="92" cy="40" r="10" fill="#10b981" fillOpacity="0.88" />
    </svg>
  );
}

export function SkillBrandIcon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const cls = cn("h-3.5 w-3.5 shrink-0", className);

  switch (name) {
    case "React":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={cls}>
          <circle cx="12" cy="12" r="2.2" fill="#0ea5e9" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#0ea5e9" strokeWidth="1.5" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            stroke="#0ea5e9"
            strokeWidth="1.5"
            transform="rotate(60 12 12)"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            stroke="#0ea5e9"
            strokeWidth="1.5"
            transform="rotate(120 12 12)"
          />
        </svg>
      );

    case "TypeScript":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={cls}>
          <rect x="2" y="2" width="20" height="20" rx="3.5" fill="#3178c6" />
          <path
            d="M6.2 11.4H12.2M9.2 11.4V18.2"
            stroke="#ffffff"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path
            d="M17.8 12.4C17.1 11.7 16.2 11.4 15.2 11.4C13.9 11.4 13.1 12.1 13.1 13.1C13.1 14.1 13.9 14.5 15.3 14.9C16.8 15.3 17.8 15.8 17.8 17.0C17.8 18.1 16.8 18.8 15.3 18.8C14.1 18.8 13.1 18.4 12.5 17.7"
            stroke="#ffffff"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );

    case "Tailwind CSS":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={cls}>
          <path
            d="M12 6C9.33 6 7.67 7.33 7 10C8 8.67 9.17 8.17 10.5 8.5C11.26 8.69 11.8 9.24 12.4 9.85C13.38 10.84 14.52 12 17 12C19.67 12 21.33 10.67 22 8C21 9.33 19.83 9.83 18.5 9.5C17.74 9.31 17.2 8.76 16.6 8.15C15.62 7.16 14.48 6 12 6ZM7 12C4.33 12 2.67 13.33 2 16C3 14.67 4.17 14.17 5.5 14.5C6.26 14.69 6.8 15.24 7.4 15.85C8.38 16.84 9.52 18 12 18C14.67 18 16.33 16.67 17 14C16 15.33 14.83 15.83 13.5 15.5C12.74 15.31 12.2 14.76 11.6 14.15C10.62 13.16 9.48 12 7 12Z"
            fill="#06b6d4"
          />
        </svg>
      );

    case "Vite":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={cls}>
          <path
            d="M21 4.2L12.5 20.5C12.28 20.92 11.68 20.92 11.46 20.5L3 4.2C2.76 3.74 3.16 3.21 3.66 3.31L12 4.95L20.34 3.31C20.84 3.21 21.24 3.74 21 4.2Z"
            fill="#38bdf8"
            fillOpacity="0.22"
            stroke="#0284c7"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M14.8 3.2L9.5 11.4H12.7L11.2 17.8L16.5 9.6H13.3L14.8 3.2Z"
            fill="#f59e0b"
          />
        </svg>
      );

    case "Tauri":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={cls}>
          <circle cx="15.2" cy="8.8" r="2.1" fill="#f59e0b" />
          <circle cx="8.8" cy="15.2" r="2.1" fill="#0d9488" />
          <path
            d="M11.8 4.4A6.2 6.2 0 0 1 19.6 12.2"
            stroke="#f59e0b"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path
            d="M12.2 19.6A6.2 6.2 0 0 1 4.4 11.8"
            stroke="#0d9488"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </svg>
      );

    case "Vercel":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={cls}>
          <path d="M12 4.2L21.2 19.8H2.8L12 4.2Z" />
        </svg>
      );

    case "Storytelling":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={cls}
        >
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="M3 10h18M7 5l2.5 5M13 5l2.5 5" />
        </svg>
      );

    case "Scriptwriting":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={cls}
        >
          <path d="M12 19l7-7 3 3-7 7-3-3z" />
          <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
          <path d="M2 2l7.586 7.586" />
          <circle cx="11" cy="11" r="1.4" fill="var(--accent)" stroke="none" />
        </svg>
      );

    default:
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={cls}
        >
          <circle cx="6" cy="6" r="2.5" />
          <circle cx="18" cy="18" r="2.5" />
          <circle cx="18" cy="6" r="2.5" />
          <path d="M8.5 6H15.5M6 8.5V14a4 4 0 0 0 4 4h5.5" />
        </svg>
      );
  }
}
