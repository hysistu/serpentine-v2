"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    root.dataset.motion = reduce ? "off" : "on";
    if (reduce) return;

    const nodes = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const seen = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-in");
          seen.unobserve(entry.target);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );

    for (const node of nodes) {
      const box = node.getBoundingClientRect();
      if (box.top < window.innerHeight * 0.92 && box.bottom > 0) {
        node.classList.add("is-in");
      } else {
        seen.observe(node);
      }
    }

    return () => seen.disconnect();
  }, [pathname]);

  return null;
}
