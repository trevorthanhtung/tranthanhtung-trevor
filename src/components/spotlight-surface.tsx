"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface SpotlightSurfaceProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export function SpotlightSurface({
  children,
  className,
  onPointerMove,
  ...props
}: SpotlightSurfaceProps) {
  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    event.currentTarget.style.setProperty("--spot-x", `${x}px`);
    event.currentTarget.style.setProperty("--spot-y", `${y}px`);
    onPointerMove?.(event);
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      className={cn("spotlight-surface", className)}
      {...props}
    >
      {children}
    </div>
  );
}
