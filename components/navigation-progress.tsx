"use client";

import { useEffect, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";

export function NavigationProgress() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const barRef = useRef<HTMLDivElement | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Finish and fade out progress bar when pathname or searchParams change
  useEffect(() => {
    const el = barRef.current;
    if (!el) return;

    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    // Snap to 100% and fade out
    el.style.opacity = "1";
    el.style.width = "100%";
    el.style.transition = "width 150ms ease-out, opacity 200ms ease-out 150ms";

    timerRef.current = setTimeout(() => {
      el.style.opacity = "0";
      el.style.width = "0%";
      el.style.transition = "none";
    }, 350);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [pathname, searchParams]);

  // Intercept click on links to show immediate tactile feedback (<10ms)
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.altKey ||
        e.shiftKey
      ) {
        return;
      }

      const target = e.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      const targetAttr = anchor.getAttribute("target");

      if (
        !href ||
        !href.startsWith("/") ||
        href.startsWith("#") ||
        href.startsWith("//") ||
        targetAttr === "_blank" ||
        anchor.hasAttribute("download")
      ) {
        return;
      }

      const currentUrl = window.location.pathname + window.location.search;
      if (href === currentUrl) return;

      const el = barRef.current;
      if (!el) return;

      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }

      // Start progress immediately
      el.style.transition = "width 250ms cubic-bezier(0.4, 0, 0.2, 1), opacity 100ms ease-in";
      el.style.opacity = "1";
      el.style.width = "30%";

      // Increment smoothly if route takes longer
      timerRef.current = setTimeout(() => {
        if (el) {
          el.style.transition = "width 400ms ease-out";
          el.style.width = "75%";
        }
      }, 200);
    }

    document.addEventListener("click", handleClick, { capture: true });
    return () => {
      document.removeEventListener("click", handleClick, { capture: true });
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-[99999] pointer-events-none h-[2.5px] bg-transparent"
    >
      <div
        ref={barRef}
        className="h-full bg-gradient-to-r from-[#246B3F] via-[#3FA863] to-[#55C27C] shadow-[0_0_10px_rgba(36,107,63,0.5)] opacity-0 w-0"
      />
    </div>
  );
}
