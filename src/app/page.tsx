"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";
import styles from "./page.module.css";

const EMAIL = "mikaylajadebaldwin@gmail.com";
const CV = "/MikaylaBaldwin_CV_261001.pdf";

// The projects. To add a project, copy one { ... } block and change it.
// subtitle: shown next to the name in the list on the left
// categories: shown on the right when the project is in the middle of the screen
// focus: which part of the image to show when it is cropped, e.g. "center", "top", "center 30%"
const projects = [
  {
    title: "a:gain ApS",
    subtitle: "Digital & Graphic Designer",
    categories: "Visual Identity / Web Design",
    link: "/project/again",
    image: "/images/home/again-pattern.svg",
    focus: "center 85%",
  },
  {
    title: "eRangers",
    subtitle: "Final Bachelors Project",
    categories: "Illustration / Game Design",
    link: "/project/erangers",
    image: "/images/home/erangers.jpg",
    focus: "center",
  },
  {
    title: "A Catalogue of Words",
    subtitle: "ISTD Editorial Project",
    categories: "Editorial Design / Typography",
    link: "/project/a-catalogue-of-words",
    image: "/images/home/catalogue.jpg",
    focus: "center",
  },
];

// Moves the "View project" box to where the mouse is over an image
function followMouse(e: React.MouseEvent<HTMLElement>) {
  const box = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", `${e.clientX - box.left}px`);
  e.currentTarget.style.setProperty("--y", `${e.clientY - box.top}px`);
}

export default function Home() {
  // Which project is in the middle of the screen
  const [active, setActive] = useState(0);
  const scroller = useRef<HTMLDivElement>(null);
  const items = useRef<(HTMLAnchorElement | null)[]>([]);

  useEffect(() => {
    const column = scroller.current;
    if (!column) return;

    // Find the image closest to the middle of the screen
    function updateActive() {
      if (!column) return;
      const box = column.getBoundingClientRect();
      const middle = box.top + box.height / 2;
      let best = 0;
      let bestDistance = Infinity;
      items.current.forEach((item, i) => {
        if (!item) return;
        const r = item.getBoundingClientRect();
        const distance = Math.abs(r.top + r.height / 2 - middle);
        if (distance < bestDistance) {
          bestDistance = distance;
          best = i;
        }
      });
      setActive(best);
    }

    // Scrolling anywhere on the page moves the middle column
    function onWheel(e: WheelEvent) {
      if (!column || column.contains(e.target as Node)) return;
      if (column.scrollHeight <= column.clientHeight) return;
      column.scrollBy({ top: e.deltaY });
    }

    updateActive();
    column.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);
    window.addEventListener("wheel", onWheel, { passive: true });
    return () => {
      column.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
      window.removeEventListener("wheel", onWheel);
    };
  }, []);

  // Clicking a name in the list scrolls its image to the middle
  function goTo(i: number) {
    items.current[i]?.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  const current = projects[active];

  return (
    <main className={styles.page}>
      {/* Corner marks */}
      <span className={`${styles.corner} ${styles.topLeft}`} />
      <span className={`${styles.corner} ${styles.topRight}`} />
      <span className={`${styles.corner} ${styles.bottomLeft}`} />
      <span className={`${styles.corner} ${styles.bottomRight}`} />

      {/* ---------- Left: name, project list, footer ---------- */}
      <div className={styles.left}>
        <h1 className={styles.name}>
          Mikayla
          <br />
          Baldwin
        </h1>

        <ol className={styles.list}>
          {projects.map((project, i) => (
            <li key={project.link} className={i === active ? styles.listActive : undefined}>
              <button type="button" className={styles.listName} onClick={() => goTo(i)}>
                {project.title}
              </button>
              <span className={styles.listSubtitle}>{project.subtitle}</span>
            </li>
          ))}
        </ol>

        <p className={styles.smallPrint}>© {new Date().getFullYear()} Mikayla Baldwin</p>
      </div>

      {/* ---------- Middle: scrolling column of images ---------- */}
      <div className={styles.center} ref={scroller}>
        {projects.map((project, i) => (
          <a
            key={project.link}
            href={project.link}
            ref={(el) => {
              items.current[i] = el;
            }}
            className={`${styles.image} ${i === active ? styles.imageActive : ""}`}
            onMouseMove={followMouse}
          >
            <img src={project.image} alt={project.title} style={{ objectPosition: project.focus }} />
            {/* White box that follows the mouse */}
            <span className={styles.cursorLabel} aria-hidden="true">
              View project
            </span>
            {/* Caption: only shown on phones */}
            <span className={styles.caption}>
              <strong>{project.title}</strong> {project.subtitle}
            </span>
          </a>
        ))}
      </div>

      {/* ---------- Right: links, intro, current project ---------- */}
      <div className={styles.right}>
        <div>
          <nav className={styles.links}>
            <a href={CV} target="_blank" rel="noopener noreferrer">
              / View my CV
            </a>
            <a href={`mailto:${EMAIL}`}>/ Contact</a>
          </nav>

          <div className={styles.intro}>
            <h2 className={styles.role}>Digital &amp; Graphic Designer</h2>
            <p className={styles.introText}>
              Hey, I&apos;m Mikayla, a New Zealand born creative based in Copenhagen, with a focus on typography, UX
              &amp; UI design, and a passion for thoughtful visual communication and attention to detail.
            </p>
            <a className={styles.email} href={`mailto:${EMAIL}`}>
              {EMAIL}
            </a>
          </div>
        </div>

        <div className={styles.current}>
          <a href={current.link} className={styles.currentInfo}>
            <span>{current.categories}</span>
            <span className={styles.viewProject}>View project →</span>
          </a>
          <span className={styles.number}>{String(active + 1).padStart(2, "0")}</span>
        </div>

        <p className={`${styles.smallPrint} ${styles.alignRight}`}>Copenhagen, Denmark</p>
      </div>
    </main>
  );
}
