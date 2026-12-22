"use client";
/* eslint-disable @next/next/no-img-element */
import { useRef } from "react";
import styles from "./ProjectCard.module.css";

type Props = {
  title: string;
  subtitle: string;
  link: string;
  image: string;
  // which part of the image to show when it's cropped, e.g. "center", "top", "center 30%"
  focus?: string;
};

// A project image on the homepage. On hover it fades into colour and a small
// label with the project name follows the mouse.
export function ProjectCard({ title, subtitle, link, image, focus = "center" }: Props) {
  const ref = useRef<HTMLAnchorElement>(null);

  // Move the label to where the mouse is (without re-drawing the whole card)
  function onMouseMove(e: React.MouseEvent) {
    const card = ref.current;
    if (!card) return;
    const box = card.getBoundingClientRect();
    card.style.setProperty("--x", `${e.clientX - box.left}px`);
    card.style.setProperty("--y", `${e.clientY - box.top}px`);
  }

  return (
    <a ref={ref} href={link} className={styles.card} onMouseMove={onMouseMove}>
      <div className={styles.image}>
        <img src={image} alt={title} style={{ objectPosition: focus }} />
      </div>

      {/* Label that follows the mouse */}
      <span className={styles.label} aria-hidden="true">
        {title} <span className={styles.arrow}>→</span>
      </span>

      {/* Caption: only shown on touch screens, where there's no hover */}
      <span className={styles.caption}>
        <span className={styles.captionTitle}>{title}</span>
        <span className={styles.captionSubtitle}>{subtitle}</span>
      </span>
    </a>
  );
}
