"use client";
import { useEffect, useLayoutEffect, useState } from "react";
import { usePathname } from "next/navigation";
import styles from "./Loader.module.css";

/* eslint-disable react-hooks/set-state-in-effect -- the loader must switch on before the new page is painted */

const MIN_TIME = 700; // when it does show, it shows for at least this long so it doesn't flicker (ms)
const MAX_WAIT = 8000; // never wait longer than this for images (ms), e.g. on a slow connection
const SLIDE_TIME = 800; // how long the white screen takes to slide up (ms)

// Loading screen: a big number counts from 00 to 100 in the bottom-right corner while the
// images on the page load, then the white screen slides up to show the page.
// It only plays when a page actually has images still loading (on landing or when moving
// between pages). Pages that are already loaded open straight away, with no loading screen.
export function Loader() {
  const pathname = usePathname();
  const [count, setCount] = useState(0);
  const [stage, setStage] = useState<"counting" | "leaving" | "gone">("counting");

  // Runs before the browser paints the new page, so the loader covers it straight away
  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStage("gone");
      return;
    }

    // The images we wait for: everything in the first screen and a bit below it.
    // Images further down the page still load as you scroll.
    const waitFor = Array.from(document.images).filter((img) => {
      const box = img.getBoundingClientRect();
      return !img.complete && box.top < window.innerHeight * 1.5;
    });

    // Nothing left to load: show the page straight away
    if (waitFor.length === 0) {
      setStage("gone");
      return;
    }

    setCount(0);
    setStage("counting");

    const total = waitFor.length;
    let loaded = 0;
    const onDone = () => {
      loaded += 1;
    };
    waitFor.forEach((img) => {
      img.addEventListener("load", onDone, { once: true });
      img.addEventListener("error", onDone, { once: true });
    });

    const start = performance.now();
    let shown = 0;
    let timer = 0;
    const timers: number[] = [];

    const tick = () => {
      const elapsed = performance.now() - start;
      const timeShare = Math.min(1, elapsed / MIN_TIME); // the count can't run ahead of the minimum time
      const imageShare = elapsed > MAX_WAIT ? 1 : loaded / total;
      const target = Math.min(timeShare, imageShare) * 100;
      shown += (target - shown) * 0.12; // ease toward the target so it counts smoothly
      if (target === 100 && shown > 99.5) shown = 100;
      setCount(Math.round(shown));

      if (shown >= 100) {
        clearInterval(timer);
        timers.push(window.setTimeout(() => setStage("leaving"), 200));
        timers.push(window.setTimeout(() => setStage("gone"), 200 + SLIDE_TIME));
      }
    };
    timer = window.setInterval(tick, 16); // about 60 times a second

    return () => {
      clearInterval(timer);
      timers.forEach(clearTimeout);
      waitFor.forEach((img) => {
        img.removeEventListener("load", onDone);
        img.removeEventListener("error", onDone);
      });
    };
  }, [pathname]);

  // Stop the page scrolling behind the loader
  useEffect(() => {
    document.documentElement.style.overflow = stage === "gone" ? "" : "hidden";
  }, [stage]);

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
