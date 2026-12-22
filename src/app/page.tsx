/* eslint-disable @next/next/no-img-element */
import styles from "./page.module.css";

// The little tags under your intro. The first one is highlighted.
const tags = ["a:gain ApS", "Copenhagen, Denmark", "Jan 2024 - Present", "Full-time Graphic Designer"];

// The projects on the right. To add a project, copy one { ... } block and change it.
// focus: which part of the image to show when it is cropped, e.g. "center", "top", "bottom", "center 30%".
const projects = [
  {
    title: "a:gain ApS",
    subtitle: "Digital & Graphic Designer",
    link: "/project/again",
    image: "/images/home/again-pattern.svg",
    focus: "center 85%",
  },
  {
    title: "eRangers",
    subtitle: "Final Bachelors Project",
    link: "/project/erangers",
    image: "/images/home/erangers.jpg",
    focus: "center",
  },
  {
    title: "A Catalogue of Words",
    subtitle: "ISTD Editorial Project",
    link: "/project/a-catalogue-of-words",
    image: "/images/home/catalogue.jpg",
    focus: "center",
  },
];

export default function Home() {
  return (
    <main className={styles.page}>
      {/* Left: photo + intro (stays in place while the projects scroll) */}
      <div className={styles.intro}>
        <img className={styles.portrait} src="/images/home/portrait.jpg" alt="Mikayla Baldwin" />
        <h1 className={styles.role}>Digital &amp; Graphic Designer</h1>
        <p className={styles.introText}>
          Hey, I&apos;m Mikayla, A New Zealand born creative based in Copenhagen, with a focus on typography, UX &amp;
          UI design, and a passion for thoughtful visual communication and attention to detail.
        </p>
        <div className={styles.tags}>
          {tags.map((tag, i) => (
            <span key={tag} className={i === 0 ? styles.tagHighlight : styles.tag}>
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Right: projects stacked */}
      <div className={styles.projects}>
        {projects.map((project) => (
          <a key={project.link} href={project.link} className={styles.card}>
            <div className={styles.cardImage}>
              <img src={project.image} alt={project.title} style={{ objectPosition: project.focus }} />
            </div>
            {/* Caption: opens underneath the image on hover */}
            <div className={styles.cardCaption}>
              <div className={styles.cardCaptionInner}>
                <span className={styles.cardTitle}>{project.title}</span>
                <span className={styles.cardSubtitle}>{project.subtitle}</span>
                <span className={styles.cardMore}>View project →</span>
              </div>
            </div>
          </a>
        ))}
      </div>
    </main>
  );
}
