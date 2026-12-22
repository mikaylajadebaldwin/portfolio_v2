"use client";
import { usePathname } from "next/navigation";

export function Footer() {
  // The homepage has its own footer text, so this footer is hidden there
  const pathname = usePathname();
  if (pathname === "/") return null;

  const linkStyle = { textDecoration: "none", color: "inherit" };

  return (
    <footer
      style={{
        width: "100%",
        // same small grey text as the homepage footer
        color: "#a3a3a3",
        display: "flex",
        justifyContent: "space-between",
        gap: "40px",
        padding: "40px 40px 30px",
        fontSize: "0.75rem",
        marginTop: "auto", // keeps the footer at the bottom on short pages
      }}
    >
      <a href="tel:+4571322776" style={linkStyle}>
        +45 71 32 27 76
      </a>
      <a href="mailto:mikaylajadebaldwin@gmail.com" style={linkStyle}>
        mikaylajadebaldwin@gmail.com
      </a>
    </footer>
  );
}
