"use client";
import { useEffect, useRef, useState } from "react";
import styles from "./Loader.module.css";

const COUNT_TIME = 1600; // how long the count from 00 to 100 takes (ms)
const SLIDE_TIME = 800; // how long the white screen takes to slide up (ms)

// Loading screen for the homepage: a big number counts from 00 to 100 in the bottom-right
// corner, then the white screen slides up to show the page.
// It only plays on the first visit in a browser session.
export function Loader() {
  const [count, setCount] = useState(0);
  const [stage, setStage] = useState<"counting" | "leaving" | "gone">("counting");
  const frame = useRef(0);

  useEffect(() => {
    const seen = sessionStorage.getItem("loaderSeen");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen || reduceMotion) {
      setStage("gone");
      return;
    }
    sessionStorage.setItem("loaderSeen", "1");

    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / COUNT_TIME);
      const eased = 1 - Math.pow(1 - t, 3); // starts fast, slows near 100
      setCount(Math.round(eased * 100));
      if (t < 1) {
        frame.current = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setStage("leaving"), 200);
        setTimeout(() => setStage("gone"), 200 + SLIDE_TIME);
      }
    };
    frame.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame.current);
  }, []);

  if (stage === "gone") return null;

  return (
    <div
      className={stage === "leaving" ? `${styles.loader} ${styles.leaving}` : styles.loader}
      style={{ "--slide": `${SLIDE_TIME}ms` } as React.CSSProperties}
      aria-hidden="true"
    >
      <p className={styles.name}>
        Mikayla
        <br />
        Baldwin
      </p>
      <p className={styles.count}>{String(count).padStart(2, "0")}</p>
    </div>
  );
}
