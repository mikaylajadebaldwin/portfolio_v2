"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";
import { cardCategories } from "./cards";
import styles from "./CardBrowser.module.css";

const CARD_RATIO = 1097 / 774; // card height ÷ width
const LIFT = 40; // how far a hovered card slides up out of the hand
const EDGE = 12; // space kept free at the left and right edges

// Shows the eRangers cards like a hand of cards: pick a category tab and the cards fan out
// around a point below them. Hovering a card pulls it up and shows its name by the pointer.
export function CardBrowser() {
  const [current, setCurrent] = useState(0);
  const [width, setWidth] = useState(800);
  const [hovered, setHovered] = useState<string | null>(null);
  const handRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  // Keep track of how wide the space is, so the fan always fits
  useEffect(() => {
    const el = handRef.current;
    if (!el) return;
    const observer = new ResizeObserver(() => setWidth(el.clientWidth));
    observer.observe(el);
    setWidth(el.clientWidth);
    return () => observer.disconnect();
  }, []);

  const category = cardCategories[current];
  const count = category.cards.length;

  // ---- Fan maths ----
  const cardW = Math.min(200, width * 0.3);
  const cardH = cardW * CARD_RATIO;
  const pivot = cardH * 1.5; // the point the cards turn around, measured down from the card tops
  const halfWidth = (deg: number) => {
    const r = (deg * Math.PI) / 180;
    return (cardW / 2) * Math.cos(r) + pivot * Math.sin(r);
  };
  // Widest angle that still keeps the outer cards inside the space
  let maxHalf = 40;
  while (maxHalf > 0 && halfWidth(maxHalf) > width / 2 - EDGE) maxHalf -= 0.5;
  const half = Math.min(maxHalf, ((count - 1) * 9) / 2); // ~9° between cards, less when there are many
  const angleOf = (i: number) => (count > 1 ? -half + (2 * half * i) / (count - 1) : 0);

  // How tall the fan is, so the space below it is right
  const a = (half * Math.PI) / 180;
  const outerBottom = pivot + (cardH - pivot) * Math.cos(a) + (cardW / 2) * Math.sin(a);
  const height = LIFT + Math.max(cardH, outerBottom) + 20;

  function moveLabel(e: React.MouseEvent) {
    labelRef.current?.style.setProperty("--x", `${e.clientX}px`);
    labelRef.current?.style.setProperty("--y", `${e.clientY}px`);
  }

  return (
    <div className={styles.browser}>
      {/* Category tabs */}
      <div className={styles.tabs} role="tablist">
        {cardCategories.map((c, i) => (
          <button
            key={c.name}
            type="button"
            role="tab"
            aria-selected={i === current}
            className={i === current ? `${styles.tab} ${styles.tabActive}` : styles.tab}
            onClick={() => setCurrent(i)}
          >
            {c.name}
            <span className={styles.count}>{c.cards.length}</span>
          </button>
        ))}
      </div>

      {/* The hand of cards */}
      <div
        ref={handRef}
        className={styles.hand}
        style={{ height }}
        onMouseMove={moveLabel}
        onMouseLeave={() => setHovered(null)}
      >
        {category.cards.map((card, i) => (
          <div
            key={`${category.name}-${card.src}`}
            className={styles.slot}
            style={
              {
                width: cardW,
                top: LIFT,
                left: `calc(50% - ${cardW / 2}px)`,
                transformOrigin: `50% ${pivot}px`,
                transform: `rotate(${angleOf(i)}deg)`,
                zIndex: i,
                animationDelay: `${i * 30}ms`,
                "--lift": `${-LIFT}px`,
              } as React.CSSProperties
            }
            onMouseEnter={() => setHovered(card.name)}
          >
            <img src={card.src} alt={card.name} loading="lazy" className={styles.card} />
          </div>
        ))}
      </div>

      {/* White box with the card name that follows the pointer, like on the homepage */}
      <span
        ref={labelRef}
        className={hovered ? `${styles.cursorLabel} ${styles.cursorLabelShow}` : styles.cursorLabel}
        aria-hidden="true"
      >
        {hovered}
      </span>
    </div>
  );
}
