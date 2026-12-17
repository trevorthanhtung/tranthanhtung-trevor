"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";

interface CommandContextValue {
  open: boolean;
  setOpen: (open: boolean) => void;
  toggle: () => void;
}

const CommandContext = createContext<CommandContextValue | null>(null);

export function CommandProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);

  const toggle = useCallback(() => {
    setOpen((prev) => !prev);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((prev) => !prev);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <CommandContext.Provider value={{ open, setOpen, toggle }}>
      {children}
    </CommandContext.Provider>
  );
}

export function useCommandPalette() {
  const ctx = useContext(CommandContext);
  if (!ctx) {
    throw new Error("useCommandPalette must be used within a CommandProvider");
  }
  return ctx;
}
