/* eslint-disable @next/next/no-img-element */
import styles from "./ProjectPage.module.css";
import { projectNumber } from "../projectOrder";

// Shared layout for project pages: a header, then sections with text on the left and images on the right.
// Each project page (e.g. project/wilderlab/page.tsx) just fills in the details below.

export type ProjectSection = {
  heading: string;
  text?: string[];
  tags?: string[];
  // Each row is a list of image file names. 1 image = full width, 2 = side by side, 3 = three across.
  rows: string[][];
  // true = give the images a thin light border
  // (good for white pages like brand guidelines, so their edges are visible)
  framed?: boolean;
};

export type Project = {
  title: string;
  description: string;
  tags: string[]; // the first tag is shown bold, in the accent colour
  accent?: string; // project colour, e.g. "#1d5a8c"
  folder: string; // where the images are, e.g. "/images/wilderlab"
  headerImage: string;
  headerImageWidth?: number; // in pixels, default 120 (wider for long logos)
  headerCaption?: string;
  // Full-screen hero at the top: dark panel on the left (number, title, info, description)
  // and this big image on the right. Leave out to use the old header.
  slug?: string; // e.g. "wilderlab", used for the project number
  heroImage?: string; // full path, e.g. "/images/home/wilderlab.jpg"
  sections: ProjectSection[];
};

export function ProjectPage({ project }: { project: Project }) {
  const src = (file: string) => `${project.folder}/${file}`;

  return (
    <main className={project.heroImage ? `${styles.page} ${styles.withHero}` : styles.page} style={{ "--accent": project.accent } as React.CSSProperties}>
      {/* ---------- Header ---------- */}
      {project.heroImage ? (
        <header className={styles.hero}>
          <div className={styles.heroPanel}>
            {/* Number + title: same size and spot as the selected project on the homepage */}
            <h1 className={styles.heroTitle}>
              <span className={styles.heroNumber}>{project.slug ? projectNumber(`/project/${project.slug}`) : null}</span>
              <span>{project.title}</span>
            </h1>
            <div>
              <div className={styles.heroInfo}>
                {project.tags.map((tag, i) => (
                  <span key={tag} className={i === 0 ? styles.heroInfoFirst : undefined}>
                    {tag}
                  </span>
                ))}
              </div>
              <p className={styles.heroDescription}>{project.description}</p>
            </div>
          </div>
          <img className={styles.heroImage} src={project.heroImage} alt="" />
        </header>
      ) : (
      <header className={styles.header}>
        <div className={styles.headerLeft}>
          <img
            className={styles.headerImage}
            src={src(project.headerImage)}
            alt=""
            style={project.headerImageWidth ? { width: project.headerImageWidth } : undefined}
          />
          {project.headerCaption && <p className={styles.headerCaption}>{project.headerCaption}</p>}
        </div>
        <div className={styles.headerRight}>
          <h1 className={styles.title}>{project.title}</h1>
          <p className={styles.description}>{project.description}</p>
          <div className={styles.infoLine}>
            {project.tags.map((tag, i) => (
              <span key={tag} className={i === 0 ? styles.tagHighlight : undefined}>
                {tag}
              </span>
            ))}
          </div>
        </div>
      </header>
      )}

      {/* ---------- Sections ---------- */}
      {project.sections.map((section) => (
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

          <div className={`${styles.images} ${section.framed ? styles.framed : ""}`}>
            {section.rows.map((row) => (
              <div
                key={row.join("-")}
                className={row.length === 1 ? styles.rowOne : row.length === 2 ? styles.rowTwo : styles.rowThree}
              >
                {row.map((file) => (
                  <img key={file} src={src(file)} alt="" loading="lazy" />
                ))}
              </div>
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}
