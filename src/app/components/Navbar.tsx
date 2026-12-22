export function Navbar() {
  return (
    <nav
      style={{
        width: "100%",
        color: "#171717",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "40px 40px",
        fontFamily: '"Anonymous Pro", monospace',
        position: "sticky",
        top: 0,
        backgroundColor: "white",
        zIndex: 1000,
      }}
    >
      {/* Left side: always goes to the home page */}
      <div style={{ fontSize: "0.875rem", letterSpacing: "0.05em" }}>
        <a href="/" style={{ textDecoration: "none", color: "inherit" }}>
          Mikayla Baldwin
        </a>
      </div>

      {/* Right side */}
      <ul
        style={{
          display: "flex",
          gap: "40px",
          listStyle: "none",
          margin: 0,
          padding: 0,
          alignItems: "baseline",
        }}
      >
        {/* CV Button */}
        <li>
          <a
            href="/MikaylaBaldwin_CV_261001.pdf"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              gap: "10px",
              alignItems: "center",
              fontSize: "0.875rem",
              letterSpacing: "0.05em",
              textDecoration: "none",
              color: "inherit",
              borderBottom: "0.5px solid currentColor",
              paddingBottom: "5px",
              lineHeight: 1,
            }}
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
              style={{
                height: "14px",
                width: "14px",
              }}
            >
              <path d="M14 3h7v7" />
              <path d="M10 14L21 3" />
              <path d="M21 14v7h-7" />
              <path d="M3 10v11h11" />
            </svg>
          </a>
        </li>
      </ul>
    </nav>
  );
}