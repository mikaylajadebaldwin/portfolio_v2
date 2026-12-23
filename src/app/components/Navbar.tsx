"use client";
import { usePathname } from "next/navigation";
import styles from "./Navbar.module.css";

// Project pages in the same order as the homepage list, so each page shows its homepage number.
// If you reorder the projects on the homepage, reorder this list too.
const PROJECT_ORDER = [
  "/project/again",
  "/project/erangers",
  "/project/a-catalogue-of-words",
  "/project/twenty-typefaces",
  "/project/wilderlab",
  "/project/kayla-jewellery",
];

// Links shown at the top of the About page, in the same spot as on the homepage
const EMAIL = "mikaylajadebaldwin@gmail.com";
const CV = "/Mikayla_Baldwin_CV_261222.pdf";
const LINKEDIN = "https://www.linkedin.com/in/mikaylabaldwin/";

export function Navbar() {
  const pathname = usePathname();
  // The homepage has its own name and links, so the navbar is hidden there
  if (pathname === "/") return null;

  const index = PROJECT_ORDER.indexOf(pathname.replace(/\/$/, ""));
  const number = index >= 0 ? String(index + 1).padStart(2, "0") : null;

  return (
    <>
    {/* Project number in the top right corner, matching the homepage list */}
    {number && <span className={styles.number}>{number}</span>}
    {/* About page: menu links at the top right, like the homepage */}
    {pathname.startsWith("/about") && (
      <nav className={styles.links}>
        <a href={CV} target="_blank" rel="noopener noreferrer">
          / View CV
        </a>
        <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className={styles.pushRight}>
          / LinkedIn
        </a>
        <a href={`mailto:${EMAIL}`}>/ Contact</a>
      </nav>
    )}
    <nav className={styles.nav}>
      {/* The name sits in the left column, lined up with the page content */}
      {/* On the About page the photo fills the left side, so the name sits on it with no white box */}
      <div className={pathname.startsWith("/about") ? `${styles.inner} ${styles.innerClear}` : styles.inner}>
        {/* Always goes to the home page */}
        <a href="/" className={styles.name}>
          Mikayla
          <br />
          Baldwin
        </a>
      </div>
    </nav>
    </>
  );
}
