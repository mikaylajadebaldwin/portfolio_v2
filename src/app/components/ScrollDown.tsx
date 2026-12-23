"use client";
import styles from "./ProjectHero.module.css";

// Plain down arrow at the bottom of the project page top section that gently moves up and down.
// Clicking it scrolls smoothly down to the rest of the project.
// dark = black arrow (for light images), otherwise white.
export function ScrollDown({ dark = false }: { dark?: boolean }) {
  return (
    <button
      type="button"
      className={dark ? `${styles.scrollDown} ${styles.scrollDownDark}` : styles.scrollDown}
      aria-label="Scroll down to the project"
      onClick={() => window.scrollTo({ top: window.innerHeight, behavior: "smooth" })}
    >
      <svg width="32" height="32" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <path d="M14 3v20M5 14.5l9 9 9-9" stroke="currentColor" strokeWidth="2.75" />
      </svg>
    </button>
  );
}
