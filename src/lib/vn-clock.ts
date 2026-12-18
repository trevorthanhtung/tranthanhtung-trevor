import { useSyncExternalStore } from "react";

let currentClock = "--:--:--";
const clockListeners = new Set<() => void>();
let clockTimer: number | null = null;

function formatVnTime(): string {
  try {
    return new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Ho_Chi_Minh",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    }).format(new Date());
  } catch {
    return "--:--:--";
  }
}

function subscribeClock(listener: () => void) {
  clockListeners.add(listener);
  if (typeof window !== "undefined" && clockTimer === null) {
    currentClock = formatVnTime();
    clockTimer = window.setInterval(() => {
      currentClock = formatVnTime();
      clockListeners.forEach((fn) => fn());
    }, 1000);
  }
  return () => {
    clockListeners.delete(listener);
    if (clockListeners.size === 0 && clockTimer !== null) {
      window.clearInterval(clockTimer);
      clockTimer = null;
    }
  };
}

function getClockSnapshot(): string {
  if (typeof window !== "undefined" && currentClock === "--:--:--") {
    currentClock = formatVnTime();
  }
  return currentClock;
}

function getClockServerSnapshot(): string {
  return "--:--:--";
}

export function useVnClock(): string {
  return useSyncExternalStore(
    subscribeClock,
    getClockSnapshot,
    getClockServerSnapshot
  );
}
