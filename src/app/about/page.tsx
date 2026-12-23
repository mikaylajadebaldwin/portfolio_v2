/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "About · Mikayla Baldwin",
};

const EMAIL = "mikaylajadebaldwin@gmail.com";
const CV = "/Mikayla_Baldwin_CV_261222.pdf";
const LINKEDIN = "https://www.linkedin.com/in/mikaylabaldwin/";

// Work history. To add a job, copy one { ... } block and change it.
const experience = [
  {
    role: "Graphic Designer",
    dates: "Aug 2023 – Present",
    place: "a:gain ApS, Copenhagen",
    text: [
      "Responsible for taking brand and marketing content from brief and concept through to final delivery. Work covers pitch decks, editorial documents and marketing material for digital and print, along with product photography, occasional short video edits and simple type animations, all kept consistent with the brand and with close attention to typography and visual storytelling.",
      "Project lead for the company website relaunch, covering UX/UI design, prototyping and user testing in Figma, and a responsive build in Builder.io using AI-assisted coding, in close collaboration with developers.",
    ],
  },
  {
    role: "Junior Designer & Social Media Assistant",
    dates: "Apr 2021 – Mar 2023",
    place: "Wilderlab NZ, Wellington",
    text: [
      "Created social-first content for Instagram, Facebook and LinkedIn, turning science and product news into clear, engaging posts.",
      "Developed the brand identity and guidelines, keeping every touchpoint consistent, and designed product packaging and clear step-by-step user instructions.",
      "Created infographics and illustrations for science communication, plus presentations and conference material: booths, brochures, business cards, flyers and merchandise.",
    ],
  },
];

export default function AboutPage() {
  return (
    <main className={styles.page}>
      {/* Left: portrait */}
      <div className={styles.photoColumn}>
        <img className={styles.photo} src="/images/home/portrait.jpg" alt="Mikayla Baldwin" />
      </div>

      {/* Right: text */}
      <div className={styles.text}>
        <section className={styles.intro}>
          <h1 className={styles.title}>Hey, I&apos;m Mikayla</h1>
          <p>
            A graphic designer from New Zealand, based in Copenhagen. For 5+ years I&apos;ve
            made brand and marketing content for social media, websites and presentations, taking each project from
            brief to final files. I have experience in photography and simple motion and video editing, and I&apos;m a
            real geek for typography with a strong eye for detail.
          </p>
          <p>
            My favourite project was eRangers, an educational card game for kids. I tested the gameplay, illustrated
            the cards and laid out the rules, and 500 copies went to schools across New Zealand.
          </p>
          <nav className={styles.links}>
            <a href={`mailto:${EMAIL}`}>/ Contact</a>
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer">
              / LinkedIn
            </a>
            <a href={CV} target="_blank" rel="noopener noreferrer">
              / View CV
            </a>
          </nav>
        </section>

        <section>
          <h2 className={styles.heading}>Contact</h2>
          <div className={styles.row}>
            <div>
              <p className={styles.rowTitle}>Email</p>
            </div>
            <div className={styles.rowText}>
              <p>
                <a href={`mailto:${EMAIL}`} className={styles.contactLink}>
                  {EMAIL}
                </a>
              </p>
            </div>
          </div>
          <div className={styles.row}>
            <div>
              <p className={styles.rowTitle}>LinkedIn</p>
            </div>
            <div className={styles.rowText}>
              <p>
                <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className={styles.contactLink}>
                  linkedin.com/in/mikaylabaldwin
                </a>
              </p>
            </div>
          </div>
        </section>

        <section>
          <h2 className={styles.heading}>Experience</h2>
          {experience.map((job) => (
            <div key={job.role} className={styles.row}>
              <div>
                <p className={styles.rowTitle}>{job.role}</p>
                <p className={styles.muted}>{job.dates}</p>
                <p className={styles.muted}>{job.place}</p>
              </div>
              <div className={styles.rowText}>
                {job.text.map((t) => (
                  <p key={t}>{t}</p>
                ))}
              </div>
            </div>
          ))}
        </section>

        <section>
          <h2 className={styles.heading}>Education</h2>
          <div className={styles.row}>
            <div>
              <p className={styles.rowTitle}>Massey University</p>
              <p className={styles.muted}>Graduated 2022</p>
              <p className={styles.muted}>Wellington, New Zealand</p>
            </div>
            <div className={styles.rowText}>
              <p>
                Bachelor of Visual Communication Design, First Class Honours. A+ honours project: eRangers, an
                educational science card game.
              </p>
            </div>
          </div>
          <div className={styles.row}>
            <div>
              <p className={styles.rowTitle}>Awards and membership</p>
            </div>
            <div className={styles.rowText}>
              <p>
                Sir Alan Stewart Postgraduate Scholarship and Alfred George East Scholarship. Member of the
                International Society of Typographic Designers (MISTD).
              </p>
            </div>
          </div>
        </section>

        <section>
          <h2 className={styles.heading}>Skills</h2>
          <div className={styles.row}>
            <div>
              <p className={styles.rowTitle}>Design and digital</p>
            </div>
            <div className={styles.rowText}>
              <p>
                Social media content, digital marketing design for campaigns and landing pages, simple motion &amp;
                video editing, photography, visual storytelling, brand identity and guidelines, typography, editorial
                layout, illustration and infographics, packaging and instruction design, responsive web and UX/UI
                design.
              </p>
            </div>
          </div>
          <div className={styles.row}>
            <div>
              <p className={styles.rowTitle}>Software</p>
            </div>
            <div className={styles.rowText}>
              <p>Figma, InDesign, After Effects, Lightroom, Illustrator, Premiere Pro, Photoshop</p>
            </div>
          </div>
          <div className={styles.row}>
            <div>
              <p className={styles.rowTitle}>Languages</p>
            </div>
            <div className={styles.rowText}>
              <p>English: Native. Danish: Module 4.</p>
            </div>
          </div>
          <div className={styles.row}>
            <div>
              <p className={styles.rowTitle}>Interests</p>
            </div>
            <div className={styles.rowText}>
              <p>
                Board and card games, bouldering, drawing, jewellery making (@kayla_jewellery_), exploring nature,
                community music and culture &amp; community events.
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
