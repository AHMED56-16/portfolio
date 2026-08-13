export default function Footer() {
  return (
    <footer style={{ borderTop: "1px solid var(--border)", padding: "28px 0", marginTop: 40 }}>
      <div
        className="container"
        style={{
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 8,
          fontFamily: "var(--font-mono)",
          fontSize: 12,
          color: "var(--text-dim)",
        }}
      >
        <span>Muhammad Ahmed Raza · EE '29 · NED University</span>
        <a href="#admin" style={{ color: "var(--text-dim)" }}>
          admin
        </a>
      </div>
    </footer>
  );
}
