/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Twenty Typefaces that Changed the World · Mikayla Baldwin",
};

const IMG = "/images/twenty-typefaces";

// The sections of the page. Each one has a heading and text on the left, and images on the right.
// rows: each row is a list of image numbers. One image = full width, two images = side by side.
const sections: {
  heading: string;
  text?: string[];
  tags?: string[];
  rows: number[][];
}[] = [
  {
    heading: "The Book",
    text: [
      "The brief was to use the 19 given typefaces, plus one of my own choosing, to design an editorial book that shows good use of information hierarchy, pacing, sequencing and visual systems.",
    ],
    tags: ["Information hierarchy", "Grid structure", "Visual systems"],
    rows: [[1], [2, 3], [4, 5]],
  },
  {
    heading: "Section Openers",
    tags: ["Pacing and sequencing"],
    rows: [[6, 7]],
  },
  {
    heading: "Typeface Spreads",
    tags: ["Typography", "Detailing"],
    rows: [
      [8, 9],
      [10, 11],
      [12, 13],
    ],
  },
  {
    heading: "Flegrei Typeface Specimen",
    text: [
      "Flegrei was the twentieth typeface I chose for the book. I was drawn to its geometric shapes and how it grew out of a wooden, letterpress-style typeface. I pulled interesting glyphs from it and turned them into patterns for a specimen poster.",
      "The poster is tucked into the back of the book. It folds out to A3, or can be torn out and hung up. The back lists which glyphs and letters make each pattern, as a guide that encourages people to make their own. The colours are simple, calming but fun, inspired by the typeface itself.",
    ],
    tags: ["Pattern", "Poster", "Specimen"],
    rows: [[14, 15]],
  },
  {
    heading: "Typeface and Image Exploration",
    rows: [
      [16, 17],
      [18, 19],
      [20, 21],
      [22, 23],
      [24, 25],
    ],
  },
];

export default function TwentyTypefacesPage() {
  return (
    <main className={styles.page}>
      {/* ---------- Header ---------- */}
      <header className={styles.header}>
        <div className={styles.headerLeft}>
          <img className={styles.headerImage} src={`${IMG}/24.jpg`} alt="" />
        </div>
        <div className={styles.headerRight}>
          <h1 className={styles.title}>Twenty Typefaces that Changed the World</h1>
          <p className={styles.description}>
            An editorial book about twenty typefaces and the stories behind them. Bold, colourful section openers and
            a clear grid carry the reader through each typeface, ending with a fold-out specimen poster for Flegrei,
            the twentieth typeface I chose myself. &ldquo;It is amazing what you can create from a typeface. You can
            get carried away with making a work of art.&rdquo;
          </p>
          <div className={styles.tags}>
            <span className={styles.tagHighlight}>University Editorial Project</span>
            <span>Typography</span>
            <span>Editorial Design</span>
          </div>
        </div>
      </header>

      {/* ---------- Sections ---------- */}
      {sections.map((section) => (
        <section key={section.heading} className={styles.section}>
          <div className={styles.sectionText}>
            <h2 className={styles.sectionHeading}>{section.heading}</h2>
            {section.text?.map((t) => (
              <p key={t} className={styles.sectionBody}>
                {t}
              </p>
            ))}
            {section.tags && (
              <div className={styles.tags}>
                {section.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            )}
          </div>

          <div className={styles.images}>
            {section.rows.map((row) => (
              <div key={row.join("-")} className={row.length === 1 ? styles.rowOne : styles.rowTwo}>
                {row.map((n) => (
                  <img key={n} src={`${IMG}/${String(n).padStart(2, "0")}.jpg`} alt="" loading="lazy" />
                ))}
              </div>
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}
