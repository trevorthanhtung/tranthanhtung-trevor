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
