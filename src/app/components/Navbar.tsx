"use client";
import { usePathname } from "next/navigation";
import styles from "./Navbar.module.css";

// Project pages in the same order as the homepage list, so each page shows its homepage number.
// If you reorder the projects on the homepage, reorder this list too.
const PROJECT_ORDER = [
  "/project/a-catalogue-of-words",
  "/project/twenty-typefaces",
  "/project/wilderlab",
  "/project/kayla-jewellery",
  "/project/again",
  "/project/erangers",
];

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
    <nav className={styles.nav}>
      {/* The name sits in the left column, lined up with the page content */}
      <div className={styles.inner}>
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
