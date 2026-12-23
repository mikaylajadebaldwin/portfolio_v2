"use client";
/* eslint-disable @next/next/no-img-element */
import { Arrow, SlideLink } from "./SlideLink";
import { usePathname } from "next/navigation";
import { neighbours } from "../projectOrder";
import styles from "./NextProject.module.css";

// The end of every project page: a dark band previewing the next project
// (same layout as the top of the project pages). Click anywhere on it to go there.
export function NextProject() {
  const pathname = usePathname();
  const around = neighbours(pathname);
  if (!around) return null;
  const { next } = around;

  return (
    <SlideLink id="next-project" href={next.path} direction="next" className={styles.band} aria-label={`Next project: ${next.title}`}>
      <div className={styles.panel}>
        <p className={styles.label}>/ Next project</p>
        <p className={styles.title}>
          <span className={styles.number}>{next.number}</span>
          <span>{next.title}</span>
        </p>
        <p className={styles.go}>View project <Arrow direction="right" /></p>
      </div>
      <div className={styles.imageWrap}>
        <img className={styles.image} src={next.image} alt="" loading="lazy" />
      </div>
    </SlideLink>
  );
}
