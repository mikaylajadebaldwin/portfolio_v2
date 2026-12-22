import { Picture } from "./components/Picture";
import styles from "./page.module.css";

// The little tags under your intro. The first one is shown in black.
const tags = ["a:gain ApS", "Copenhagen, Denmark", "Jan 2024 - Present", "Full-time Graphic Designer"];

// The project cards. To add a project, copy one { ... } block and change it.
// images: each image is { src, aspectRatio } where aspectRatio = height ÷ width.
const projects = [
  {
    title: "a:gain ApS",
    subtitle: "Digital & Graphic Designer",
    link: "/project/again",
    images: [{ src: "/images/home/again.jpg", aspectRatio: 0.5846 }],
  },
  {
    title: "eRangers",
    subtitle: "Final Bachelors Project",
    link: "/project/erangers",
    images: [
      { src: "/images/home/erangers-1.jpg", aspectRatio: 0.5854 },
      { src: "/images/home/erangers-2.jpg", aspectRatio: -0.1279 },
    ],
  },
  {
    title: "A Catalogue of Words",
    subtitle: "ISTD Editorial Project",
    link: "/project/a-catalogue-of-words",
    images: [
      { src: "/images/home/catalogue-1.jpg", aspectRatio: 0.5854 },
      { src: "/images/home/catalogue-2.jpg", aspectRatio: -0.1554 },
    ],
  },
];

export default function Home() {
  return (
    <main className={styles.page}>
      {/* Header: photo + intro */}
      <div className={styles.header}>
        <div className={styles.headerSpacer} />
        <div className={styles.portrait}>
          <Picture src="/images/home/portrait.jpg" aspectRatio={1.8101} />
        </div>
        <div className={styles.intro}>
          <div className={styles.role}>
            <div>
              <p>Digital &amp; Graphic Designer</p>
            </div>
          </div>
          <div className={styles.introText}>
            <div>
              <p>
                Hey, I&apos;m Mikayla, A New Zealand born creative based in Copenhagen, with a focus on typography,
                UX &amp; UI design, and a passion for thoughtful visual communication and attention to detail.
              </p>
            </div>
          </div>
          <div className={styles.tags}>
            {tags.map((tag, i) => (
              <div key={tag} className={i === 0 ? styles.tagDark : styles.tag}>
                <div>
                  <p>{tag}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Projects */}
      <div className={styles.projects}>
        {projects.map((project) => (
          <a key={project.link} href={project.link} className={styles.card}>
            <div className={styles.cardHeader}>
              <div className={styles.cardTitle}>
                <div className={styles.square} />
                <div className={styles.cardName}>
                  <p>{project.title}</p>
                </div>
              </div>
              <div className={styles.cardSubtitle}>
                <p>{project.subtitle}</p>
              </div>
            </div>
            <div className={styles.cardImages}>
              <div>
                {project.images.map((image) => (
                  <div key={image.src} className={styles.cardImage}>
                    <Picture src={image.src} alt={project.title} aspectRatio={image.aspectRatio} />
                  </div>
                ))}
              </div>
            </div>
          </a>
        ))}
      </div>
    </main>
  );
}
