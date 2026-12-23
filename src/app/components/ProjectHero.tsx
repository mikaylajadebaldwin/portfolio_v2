/* eslint-disable @next/next/no-img-element */
import styles from "./ProjectHero.module.css";
import { Arrow, SlideLink } from "./SlideLink";
import { neighbours, projectNumber } from "../projectOrder";
import { ScrollDown } from "./ScrollDown";

// Projects whose top image is light, so the scroll arrow is black instead of white
const DARK_ARROW = ["twenty-typefaces", "a-catalogue-of-words", "kayla-jewellery", "erangers"];

// Full-screen top of a project page: dark panel on the left (number + title in the middle,
// info and description at the bottom) and one big image on the right, edge to edge.
export function ProjectHero({
  slug,
  title,
  tags,
  description,
  note,
  image,
  badge,
  padded = false,
}: {
  slug: string; // e.g. "wilderlab", used for the project number
  title: string;
  tags: React.ReactNode[]; // info row, e.g. role / dates / place. The first one is white.
  description: string;
  note?: string; // optional small extra line under the description
  image: string; // full path, e.g. "/images/home/wilderlab.jpg"
  // optional logo in the top right corner of the dark panel, e.g. the ISTD logo, linking to a website
  badge?: { src: string; alt: string; href: string };
  padded?: boolean; // true when the page around it has 40px padding (the shared project layout)
}) {
  const around = neighbours(`/project/${slug}`);

  return (
    <header className={padded ? `${styles.hero} ${styles.padded}` : styles.hero}>
      <div className={styles.panel}>
        {/* Previous / next project, top-right corner of the dark panel */}
        {around && (
          <nav className={styles.pager} aria-label="Other projects">
            <SlideLink href={around.prev.path} direction="prev" hoverLabel={`${around.prev.number} ${around.prev.title}`}>
              <Arrow direction="left" /> Prev
            </SlideLink>
            <SlideLink href={around.next.path} direction="next" hoverLabel={`${around.next.number} ${around.next.title}`}>
              Next <Arrow direction="right" />
            </SlideLink>
          </nav>
        )}
        {/* optional logo in the top right corner of the dark panel */}
        {badge && (
          <a className={styles.badge} href={badge.href} target="_blank" rel="noopener noreferrer" aria-label={`${badge.alt} (opens in a new tab)`}>
            <img src={badge.src} alt={badge.alt} />
          </a>
        )}
        {/* Number + title: same size and spot as the selected project on the homepage */}
        <h1 className={styles.title}>
          <span className={styles.number}>{projectNumber(`/project/${slug}`)}</span>
          <span>{title}</span>
        </h1>
        <div>
          <div className={styles.info}>
            {tags.map((tag, i) => (
              <span key={i} className={i === 0 ? styles.infoFirst : undefined}>
                {tag}
              </span>
            ))}
          </div>
          <p className={styles.description}>{description}</p>
          {note && <p className={styles.note}>{note}</p>}
        </div>
      </div>
      <div className={styles.imageWrap}>
        <img className={styles.image} src={image} alt="" />
      </div>
      {/* down arrow, bottom centre, so people know to scroll */}
      <ScrollDown dark={DARK_ARROW.includes(slug)} />
    </header>
  );
}
