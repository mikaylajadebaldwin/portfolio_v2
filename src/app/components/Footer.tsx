export function Footer() {
  const linkStyle = { textDecoration: "none", color: "inherit" };

  return (
    <footer
      style={{
        width: "100%",
        color: "#171717",
        display: "flex",
        justifyContent: "space-between",
        gap: "40px",
        padding: "40px 40px",
        fontFamily: '"Anonymous Pro", monospace',
        fontSize: "0.875rem",
        letterSpacing: "0.05em",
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
