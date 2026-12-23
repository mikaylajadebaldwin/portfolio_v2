"use client";
import { useEffect, useState } from "react";
import styles from "./ProjectHero.module.css";

// Plain down arrow at the bottom of the project page top section that gently moves up and down.
// Clicking it scrolls smoothly down to the rest of the project.
// dark = black arrow (for light images), otherwise white.
// It fades away as soon as you start scrolling, and comes back at the very top.
export function ScrollDown({ dark = false }: { dark?: boolean }) {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const onScroll = () => setHidden(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const classes = [styles.scrollDown, dark && styles.scrollDownDark, hidden && styles.scrollDownHidden]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      type="button"
      className={classes}
      tabIndex={hidden ? -1 : 0}
      aria-label="Scroll down to the project"
      onClick={() => window.scrollTo({ top: window.innerHeight, behavior: "smooth" })}
    >
      <svg width="32" height="32" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <path d="M14 3v20M5 14.5l9 9 9-9" stroke="currentColor" strokeWidth="2.75" />
      </svg>
    </button>
  );
}
