"use client";

import { useEffect } from "react";

// Makes the ‹ and › arrows scroll the row of cards next to them.
// Any box that scrolls sideways also gets the "cards-row" class, for its scrollbar styling.
export function ScrollArrows() {
  useEffect(() => {
    function isRow(el: Element | null): el is HTMLElement {
      if (!el || el.tagName !== "DIV") return false;
      const cs = getComputedStyle(el);
      return (
        (cs.overflowX === "auto" || cs.overflowX === "scroll") &&
        el.scrollWidth > el.clientWidth + 1
      );
    }

    function findRow(arrow: Element) {
      let p = arrow.parentElement;
      while (p && p !== document.body) {
        for (const d of p.querySelectorAll("div")) if (isRow(d)) return d;
        p = p.parentElement;
      }
      return null;
    }

    function tagRows() {
      document.querySelectorAll("div").forEach((d) => {
        if (isRow(d)) d.classList.add("cards-row");
      });
    }

    function onClick(e: MouseEvent) {
      let t = e.target as Element | null;
      let dir = 0;
      while (t && t !== document.body) {
        const s = (t.textContent || "").trim();
        if (s === "›") { dir = 1; break; }
        if (s === "‹") { dir = -1; break; }
        if (s.length > 1) break;
        t = t.parentElement;
      }
      if (!dir || !t) return;
      const row = findRow(t);
      if (!row) return;
      row.scrollBy({ left: dir * row.clientWidth * 0.8, behavior: "smooth" });
    }

    tagRows();
    window.addEventListener("load", tagRows);
    const t1 = setTimeout(tagRows, 1000);
    window.addEventListener("click", onClick, true);
    return () => {
      window.removeEventListener("load", tagRows);
      window.removeEventListener("click", onClick, true);
      clearTimeout(t1);
    };
  }, []);

  return null;
}
