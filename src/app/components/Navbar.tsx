"use client";
import { usePathname } from "next/navigation";
import styles from "./Navbar.module.css";

export function Navbar() {
  // The homepage is split into two equal halves; other pages use thirds
  const isHome = usePathname() === "/";

  return (
    <nav className={`${styles.nav} ${isHome ? styles.halves : ""}`}>
      {/* Name and CV link sit in the left column, lined up with the page content */}
      <div className={styles.inner}>
        {/* Always goes to the home page */}
        <a href="/" className={styles.name}>
          Mikayla Baldwin
        </a>

        {/* CV Button */}
        <a
          href="/MikaylaBaldwin_CV_261001.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.cv}
        >
          <span>View my CV</span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            strokeLinecap="round"
            strokeLinejoin="round"
            width="14"
            height="14"
          >
            <path d="M14 3h7v7" />
            <path d="M10 14L21 3" />
            <path d="M21 14v7h-7" />
            <path d="M3 10v11h11" />
          </svg>
        </a>
      </div>
    </nav>
  );
}
