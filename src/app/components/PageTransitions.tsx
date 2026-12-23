"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { navigateWithTransition } from "./SlideLink";

// Animates moving between the homepage and the project pages:
// opening a project slides it up from the bottom, going back home slides it down and away.
// Works for every link on the site that goes between those pages.
export function PageTransitions() {
  const router = useRouter();

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element | null)?.closest?.("a");
      if (!link || link.target === "_blank" || link.hasAttribute("download")) return;
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin || url.hash) return;

      const from = window.location.pathname;
      const to = url.pathname;
      const isProject = (path: string) => path.startsWith("/project/");
      let direction: "up" | "down" | null = null;
      if (from === "/" && isProject(to)) direction = "up";
      else if (isProject(from) && to === "/") direction = "down";
      if (!direction) return;

      if (navigateWithTransition(router, to, direction)) e.preventDefault();
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [router]);

  return null;
}
