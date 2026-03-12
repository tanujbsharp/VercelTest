"use client";

import { useEffect, useRef } from "react";

type Animation =
  | "fade-up"
  | "fade-in"
  | "scale-in"
  | "slide-left"
  | "slide-right";

const animClass: Record<Animation, string> = {
  "fade-up": "anim-fade-up",
  "fade-in": "anim-fade-in",
  "scale-in": "anim-scale-in",
  "slide-left": "anim-slide-left",
  "slide-right": "anim-slide-right",
};

export default function Animate({
  children,
  animation = "fade-up",
  duration = 700,
  delay = 0,
  className = "",
  threshold = 0.15,
}: {
  children: React.ReactNode;
  animation?: Animation;
  duration?: number;
  delay?: number;
  className?: string;
  threshold?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.animationDuration = `${duration}ms`;
          if (delay) el.style.animationDelay = `${delay}ms`;
          el.classList.add("is-visible");
          observer.unobserve(el);
        }
      },
      { threshold, rootMargin: "0px 0px -40px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [duration, delay, threshold]);

  return (
    <div
      ref={ref}
      className={`animate-on-scroll ${animClass[animation]} ${className}`}
    >
      {children}
    </div>
  );
}

export function AnimateStagger({
  children,
  duration = 700,
  staggerMs = 120,
  className = "",
  threshold = 0.1,
}: {
  children: React.ReactNode;
  animation?: string;
  duration?: number;
  staggerMs?: number;
  className?: string;
  threshold?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const items = container.querySelectorAll(".animate-on-scroll");
          items.forEach((el, i) => {
            const htmlEl = el as HTMLElement;
            htmlEl.style.animationDuration = `${duration}ms`;
            htmlEl.style.animationDelay = `${i * staggerMs}ms`;
            htmlEl.classList.add("is-visible");
          });
          observer.unobserve(container);
        }
      },
      { threshold, rootMargin: "0px 0px -40px 0px" },
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, [duration, staggerMs, threshold]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
