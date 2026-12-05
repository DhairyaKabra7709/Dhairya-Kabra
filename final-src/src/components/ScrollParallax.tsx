"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function ScrollParallax({
  children,
  className = "",
  speed = 24,
  scale = 1.06,
}: {
  children: ReactNode;
  className?: string;
  speed?: number;
  scale?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === "undefined") return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.transform = "";
      return;
    }

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const node = ref.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      // Normalized position in viewport: -1 when entering bottom, 0 centered, +1 exiting top
      const centerOffset = rect.top + rect.height * 0.5 - vh * 0.5;
      const normalized = Math.max(
        -1.2,
        Math.min(1.2, centerOffset / (vh * 0.85))
      );
      const translateY = normalized * speed;
      node.style.transform = `translate3d(0, ${translateY.toFixed(2)}px, 0) scale(${scale})`;
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [speed, scale]);

  return (
    <div
      ref={ref}
      className={`obs-parallax-layer will-change-transform ${className}`}
    >
      {children}
    </div>
  );
}
