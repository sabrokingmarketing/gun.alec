"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/** Fades sections in gently as they scroll into view. Does nothing if the visitor prefers less motion. */
export default function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const items = document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-shown)");
    if (!document.documentElement.classList.contains("motion-ok") || !("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-shown"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-shown");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.12 },
    );
    items.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
