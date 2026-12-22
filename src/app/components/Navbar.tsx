"use client";
import { usePathname } from "next/navigation";
import styles from "./Navbar.module.css";

export function Navbar() {
  // The homepage has its own name and links, so the navbar is hidden there
  if (usePathname() === "/") return null;

  return (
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
  );
}
