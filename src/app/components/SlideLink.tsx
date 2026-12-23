"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import styles from "./SlideLink.module.css";

type Router = ReturnType<typeof useRouter>;

// Opens a page with an animated transition. direction:
//   "next" / "prev": slide sideways (between projects)
//   "up": the new page slides up from the bottom (homepage → project)
//   "down": the current page slides down and away (project → homepage)
// Returns false if the browser can't animate it (then the link just opens normally).
export function navigateWithTransition(router: Router, href: string, direction: "next" | "prev" | "up" | "down") {
  const doc = document as Document & { startViewTransition?: (cb: () => Promise<void>) => unknown };
  if (!doc.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  document.documentElement.dataset.slide = direction;
  doc.startViewTransition(
    () =>
      new Promise<void>((resolve) => {
        router.push(href);
        const started = Date.now();
        // wait until the new page is on screen (or give up after 3 seconds)
        const check = () => {
          if (window.location.pathname === href || Date.now() - started > 3000) {
            setTimeout(resolve, 50);
          } else {
            setTimeout(check, 16);
          }
        };
        check();
      })
  );
  return true;
}

// A link to another project that slides the page sideways:
// "next" slides the new page in from the right, "prev" from the left.
// Browsers that can't do the slide just open the page normally.
export function SlideLink({
  href,
  direction,
  className,
  title,
  hoverLabel,
  children,
  ...rest
}: {
  hoverLabel?: string; // shown in a white box that follows the mouse, like on the homepage
  href: string;
  direction: "next" | "prev";
  className?: string;
  title?: string;
  children: React.ReactNode;
  id?: string;
  "aria-label"?: string;
}) {
  const router = useRouter();

  const onClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // let cmd/ctrl-click open a new tab as normal
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    if (navigateWithTransition(router, href, direction)) e.preventDefault();
  };

  // Moves the hover box to where the mouse is
  const followMouse = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.currentTarget.style.setProperty("--x", `${e.clientX}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY}px`);
  };

  return (
    <Link
      href={href}
      className={hoverLabel ? `${className ?? ""} ${styles.hasLabel}` : className}
      title={hoverLabel ? undefined : title}
      onClick={onClick}
      onMouseMove={hoverLabel ? followMouse : undefined}
      {...rest}
    >
      {children}
      {hoverLabel && (
        <span className={styles.hoverLabel} aria-hidden="true">
          {hoverLabel}
        </span>
      )}
    </Link>
  );
}

// Arrow in the same style as the scroll-down arrow (thick line with an open arrowhead)
export function Arrow({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      className={styles.arrow}
      width="18"
      height="18"
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      style={direction === "left" ? { transform: "scaleX(-1)" } : undefined}
    >
      <path d="M3 14h20M14.5 5l9 9-9 9" stroke="currentColor" strokeWidth="2.75" />
    </svg>
  );
}
