"use client";
/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import { cardCategories } from "./cards";
import styles from "./CardBrowser.module.css";

// Shows all the eRangers cards in one place: pick a category tab, see its cards in a grid.
export function CardBrowser() {
  const [current, setCurrent] = useState(0);
  const category = cardCategories[current];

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

      {/* Cards in the chosen category */}
      <div className={styles.grid} key={category.name}>
        {category.cards.map((src) => (
          <img key={src} src={src} alt={`${category.name} card`} loading="lazy" className={styles.card} />
        ))}
      </div>
    </div>
  );
}
