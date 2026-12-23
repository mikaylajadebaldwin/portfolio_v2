"use client";
import { usePathname } from "next/navigation";
import styles from "./Navbar.module.css";
import { HERO_PAGES, projectNumber } from "../projectOrder";

export function Navbar() {
  const pathname = usePathname();
  // The homepage has its own name and links, so the navbar is hidden there
  if (pathname === "/") return null;

  const hero = HERO_PAGES.includes(pathname.replace(/\/$/, ""));
  // pages with the full-screen hero show their number in the dark panel instead
  const number = hero ? null : projectNumber(pathname);

  return (
    <>
    {/* Project number in the top right corner, matching the homepage list */}
    {number && <span className={styles.number}>{number}</span>}
    <nav className={hero ? `${styles.nav} ${styles.navHero}` : styles.nav}>
      {/* The name sits in the left column, lined up with the page content */}
      {/* On the About page and hero project pages the name sits on the photo / dark panel, with no white box */}
      <div className={hero
            ? `${styles.inner} ${styles.innerHero}`
            : pathname.startsWith("/about")
              ? `${styles.inner} ${styles.innerClear}`
              : styles.inner}>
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
