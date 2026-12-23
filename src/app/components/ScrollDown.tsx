"use client";
import styles from "./ProjectHero.module.css";

// Small box with a down arrow at the bottom of the project page top section.
// Clicking it scrolls smoothly down to the rest of the project.
export function ScrollDown() {
  return (
    <button
      type="button"
      className={styles.scrollDown}
      aria-label="Scroll down to the project"
      onClick={() => window.scrollTo({ top: window.innerHeight, behavior: "smooth" })}
    >
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="M8 2v11M3 8.5 8 13.5l5-5" stroke="currentColor" strokeWidth="1.25" />
      </svg>
    </button>
  );
}
