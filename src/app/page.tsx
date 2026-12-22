"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";
import styles from "./page.module.css";
import { Loader } from "./components/Loader";

const EMAIL = "mikaylajadebaldwin@gmail.com";
const CV = "/Mikayla_Baldwin_CV_261222.pdf";
const LINKEDIN = "https://www.linkedin.com/in/mikaylabaldwin/";

// The projects. To add a project, copy one { ... } block and change it.
// subtitle: shown on the right when the project is selected
// categories: shown on the right when the project is in the middle of the screen
// summary: two short sentences, shown in grey text under the categories
// focus: which part of the image to show when it is cropped, e.g. "center", "top", "center 30%"
const projects = [
  {
    title: "A Catalogue of Words",
    subtitle: "ISTD Editorial Project",
    categories: "Editorial Design / Typography",
    summary:
      "A short book for young adults about Roget\u2019s Thesaurus and the man who made lists. The layout borrows from the thesaurus itself: long lists in black and grey, with yellow only where a word matters.",
    link: "/project/a-catalogue-of-words",
    image: "/images/home/catalogue-cover.jpg",
    focus: "center",
  },
  {
    title: "Twenty Typefaces",
    subtitle: "University Editorial Project",
    categories: "Book Design / Typography",
    summary:
      "An editorial book about twenty typefaces and the stories behind them. Bold, colourful section openers and a clear grid guide the reader through, ending with a fold-out specimen poster for Flegrei.",
    link: "/project/twenty-typefaces",
    image: "/images/home/twenty-typefaces.jpg",
    focus: "center",
  },
  {
    title: "Wilderlab",
    subtitle: "Junior Designer",
    categories: "Packaging / Brand Identity / Infographics",
    summary:
      "Design work for Wilderlab, an environmental DNA lab in New Zealand. I helped shape the brand and designed packaging and infographics, turning complex science into clear, friendly visuals.",
    link: "/project/wilderlab",
    image: "/images/home/wilderlab.jpg",
    focus: "center",
  },
  {
    title: "Kayla Jewellery",
    subtitle: "My Own Jewellery Brand",
    categories: "Brand Identity / Photography / Social Media",
    summary:
      "My own jewellery brand, with every piece handmade in Copenhagen from natural stones, freshwater pearls and glass seed beads. I created everything around it: the logo, the photography, the Instagram and the market stall.",
    link: "/project/kayla-jewellery",
    image: "/images/home/jewellery.jpg",
    focus: "center",
  },
  {
    title: "a:gain ApS",
    subtitle: "Graphic Designer",
    categories: "Visual Identity / Web Design",
    summary:
      "As a small company, we all take on many roles. At a:gain I developed the visual identity, designed and built the website, photographed our projects and produced the marketing material.",
    link: "/project/again",
    image: "/images/home/again-pattern.svg",
    focus: "center 85%",
  },
  {
    title: "eRangers",
    subtitle: "Final Bachelors Project",
    categories: "Illustration / Game Design",
    summary:
      "A card game that teaches kids about New Zealand\u2019s freshwater species and how to protect them. I designed everything, from the gameplay and illustrations to the packaging and rules, and it\u2019s now used in schools.",
    link: "/project/erangers",
    image: "/images/erangers/93.jpg", // the packaged game box
    focus: "center",
  },
];

// Moves the "View project" box to where the mouse is over an image
function followMouse(e: React.MouseEvent<HTMLElement>) {
  const box = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", `${e.clientX - box.left}px`);
  e.currentTarget.style.setProperty("--y", `${e.clientY - box.top}px`);
}

// Which project is selected when the page opens (0 = the first one in the list above)
const START = 0;

// The image column repeats the projects this many times so it can loop forever
const COPIES = 5;
const looped = Array.from({ length: COPIES }, (_, copy) => projects.map((project) => ({ project, copy }))).flat();

// The "selected" line: the vertical middle of the image column (the middle of the screen).
// The image crossing this line is the selected one.
function selectedLine(column: HTMLElement) {
  const box = column.getBoundingClientRect();
  return box.top + box.height / 2;
}

export default function Home() {
  // Which image is in the middle of the screen (counts every copy in the loop)
  const [activeImage, setActiveImage] = useState(projects.length + START);
  const active = activeImage % projects.length;
  const scroller = useRef<HTMLDivElement>(null);
  const items = useRef<(HTMLAnchorElement | null)[]>([]);
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const column = scroller.current;
    if (!column) return;

    // Distance from one a:gain image to the next one in the loop
    function loopHeight() {
      const first = items.current[0];
      const next = items.current[projects.length];
      return first && next ? next.offsetTop - first.offsetTop : 0;
    }

    // Start with the landing project in the middle of the screen
    function placeAtStart() {
      if (!column) return;
      const startItem = items.current[projects.length + START];
      if (!startItem) return;
      const r = startItem.getBoundingClientRect();
      column.scrollTop += r.top + r.height / 2 - selectedLine(column);
    }

    // Find the image closest to the "selected" line
    function updateActive() {
      if (!column) return;
      const middle = selectedLine(column);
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
      setActiveImage(best);

      // Move the list of names along with the images, so the selected name stays in the middle
      const first = items.current[0];
      const next = items.current[1];
      if (first && next && list.current) {
        const step = next.offsetTop - first.offsetTop;
        const r = first.getBoundingClientRect();
        const position = (middle - (r.top + r.height / 2)) / step;
        list.current.style.transform = `translateY(calc((1.8 - ${position}) * var(--row)))`;
      }
    }

    // When you get near either end, jump back by one full loop (you can't see the jump)
    function onScroll() {
      if (!column) return;
      const h = loopHeight();
      if (h > 0 && column.scrollHeight > column.clientHeight) {
        if (column.scrollTop < h) column.scrollTop += h;
        else if (column.scrollTop > h * (COPIES - 2)) column.scrollTop -= h;
      }
      updateActive();
    }

    // Scrolling anywhere on the page moves the middle column
    function onWheel(e: WheelEvent) {
      if (!column || column.contains(e.target as Node)) return;
      if (column.scrollHeight <= column.clientHeight) return;
      column.scrollBy({ top: e.deltaY });
    }

    // If the window changes size before you scroll, keep the starting frame
    let touched = false;
    const markTouched = () => (touched = true);
    function onResize() {
      if (!touched) placeAtStart();
      updateActive();
    }

    placeAtStart();
    updateActive();
    column.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    window.addEventListener("wheel", markTouched, { passive: true });
    window.addEventListener("touchstart", markTouched, { passive: true });
    window.addEventListener("keydown", markTouched);
    window.addEventListener("wheel", onWheel, { passive: true });
    return () => {
      column.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("wheel", markTouched);
      window.removeEventListener("touchstart", markTouched);
      window.removeEventListener("keydown", markTouched);
      window.removeEventListener("wheel", onWheel);
    };
  }, []);

  // Clicking a name in the list scrolls the nearest copy of its image to the selected line
  function goTo(i: number) {
    const column = scroller.current;
    column?.dispatchEvent(new Event("touchstart", { bubbles: true }));
    if (!column) return;
    const middle = selectedLine(column);
    let target: HTMLAnchorElement | null = null;
    let bestDistance = Infinity;
    items.current.forEach((item, index) => {
      if (!item || index % projects.length !== i) return;
      const r = item.getBoundingClientRect();
      const distance = Math.abs(r.top + r.height / 2 - middle);
      if (distance < bestDistance) {
        bestDistance = distance;
        target = item;
      }
    });
    const found = target as HTMLAnchorElement | null;
    if (!found) return;
    const r = found.getBoundingClientRect();
    column.scrollBy({ top: r.top + r.height / 2 - middle, behavior: "smooth" });
  }

  // Clicking an image above or below the selected one scrolls it into the middle
  // (on big screens). Clicking the selected image opens the project as normal.
  function scrollToImage(i: number, e: React.MouseEvent) {
    const column = scroller.current;
    const item = items.current[i];
    if (i === activeImage || !column || !item || !window.matchMedia("(min-width: 901px)").matches) return;
    e.preventDefault();
    column.dispatchEvent(new Event("touchstart", { bubbles: true }));
    const r = item.getBoundingClientRect();
    column.scrollBy({ top: r.top + r.height / 2 - selectedLine(column), behavior: "smooth" });
  }

  const current = projects[active];

  return (
    <main className={styles.page}>
      {/* Loading screen: counts to 100, then slides away (first visit only) */}
      <Loader />

      {/* ---------- Left: name, project list, footer ---------- */}
      <div className={styles.left}>
        <h1 className={styles.name}>
          {/* Home button: same on every page */}
          <a href="/">
            Mikayla
            <br />
            Baldwin
          </a>
        </h1>

        {/* The names loop like the images, and scroll with them */}
        <div className={styles.listWindow}>
          <ol className={styles.list} ref={list}>
            {looped.map(({ project, copy }, i) => (
              <li key={`${copy}-${project.link}`} className={i === activeImage ? styles.listActive : undefined}>
                <button
                  type="button"
                  className={styles.listName}
                  onClick={() => goTo(i % projects.length)}
                  tabIndex={copy === 1 ? undefined : -1}
                >
                  <span className={styles.listNumber}>{String((i % projects.length) + 1).padStart(2, "0")}</span>
                  {project.title}
                </button>
              </li>
            ))}
          </ol>
        </div>

        <p className={styles.smallPrint}>© {new Date().getFullYear()} Mikayla Baldwin</p>
      </div>

      {/* ---------- Middle: scrolling column of images ---------- */}
      <div className={styles.center} ref={scroller}>
        {looped.map(({ project, copy }, i) => (
          <a
            key={`${copy}-${project.link}`}
            href={project.link}
            ref={(el) => {
              items.current[i] = el;
            }}
            // Repeated copies are hidden from screen readers and on phones
            aria-hidden={copy > 0 || undefined}
            tabIndex={copy > 0 ? -1 : undefined}
            className={`${styles.image} ${i === activeImage ? styles.imageActive : ""} ${copy > 0 ? styles.repeat : ""}`}
            onMouseMove={followMouse}
            onClick={(e) => scrollToImage(i, e)}
          >
            <img src={project.image} alt={project.title} style={{ objectPosition: project.focus }} />
            {/* White box that follows the mouse: "View project" on the selected image,
                an arrow on the others to show you can scroll up or down to them */}
            <span
              className={i === activeImage ? styles.cursorLabel : `${styles.cursorLabel} ${styles.cursorArrow}`}
              aria-hidden="true"
            >
              {i === activeImage ? (
                "View project"
              ) : (
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
                  {i < activeImage ? <path d="M7 12V2M2.5 6.5 7 2l4.5 4.5" /> : <path d="M7 2v10M2.5 7.5 7 12l4.5-4.5" />}
                </svg>
              )}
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
            <a href="/about">/ About</a>
            <a href={CV} target="_blank" rel="noopener noreferrer">
              / View CV
            </a>
            {/* LinkedIn and Contact sit on the far right */}
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className={styles.contactLink}>
              / LinkedIn
            </a>
            <a href={`mailto:${EMAIL}`}>/ Contact</a>
          </nav>

          <div className={styles.intro}>
            <h2 className={styles.role}>Hey, I&apos;m Mikayla</h2>
            <p className={styles.introText}>
              Graphic and digital designer from New Zealand, based in Copenhagen. Away from the screen I am a
              jewellery maker and love to illustrate. I bring the same love of craft and detail to every project.
            </p>
          </div>
        </div>

        <div className={styles.current}>
          <a href={current.link} className={styles.currentInfo}>
            <span>{current.subtitle}</span>
            <span className={styles.categories}>{current.categories}</span>
            <span className={styles.summary}>{current.summary}</span>
          </a>
        </div>

        {/* Bottom row: email */}
        <div className={styles.bottomRow}>
          <a href={`mailto:${EMAIL}`} className={`${styles.smallPrint} ${styles.emailLink}`}>
            {EMAIL}
          </a>
        </div>
      </div>
    </main>
  );
}
