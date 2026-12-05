"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export type RevealVariant =
  | "fade-up"
  | "fade-left"
  | "fade-right"
  | "scale-in"
  | "blur-up";

const VARIANT_CLASS: Record<RevealVariant, string> = {
  "fade-up": "reveal-fade-up",
  "fade-left": "reveal-fade-left",
  "fade-right": "reveal-fade-right",
  "scale-in": "reveal-scale-in",
  "blur-up": "reveal-blur-up",
};

export function ScrollReveal({
  children,
  className = "",
  variant = "fade-up",
  delay = 0,
  threshold = 0.08,
}: {
  children: ReactNode;
  className?: string;
  variant?: RevealVariant;
  delay?: number;
  threshold?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setVisible(true);
      return;
    }

    // If element is already in view or above the viewport (e.g. direct #hash jump), reveal immediately
    const initialRect = el.getBoundingClientRect();
    if (initialRect.top < window.innerHeight * 0.96) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (
          entry &&
          (entry.isIntersecting ||
            entry.boundingClientRect.top < window.innerHeight * 0.96)
        ) {
          setVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold,
        rootMargin: "0px 0px -36px 0px",
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return (
    <div
      ref={ref}
      style={
        delay > 0
          ? { transitionDelay: visible ? `${delay}ms` : "0ms" }
          : undefined
      }
      className={`reveal-section ${VARIANT_CLASS[variant]} ${
        visible ? "is-visible" : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}
