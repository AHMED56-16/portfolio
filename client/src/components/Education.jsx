import useReveal from "../useReveal";

const RECORDS = [
  {
    degree: "BE Electrical Engineering",
    school: "NED University of Engineering & Technology, Karachi",
    period: "2025 – Present",
    detail: "Current CGPA: 3.688 / 4.00 · Semester 1: 3.66 · Semester 2: 3.72",
  },
  {
    degree: "Intermediate (HSC) — Science General Group",
    school: "C.M.S Government Boys Higher Secondary School, Karachi",
    period: "2023 – 2025",
    detail: "80% overall, A1 Grade · Mathematics, Physics, Computer Studies",
  },
];

export default function Education() {
  const [ref, visible] = useReveal();
  return (
    <section id="education">
      <div className="container">
        <div className="eyebrow">Education</div>
        <h2 className="section-title">Academic record</h2>
        <p className="section-sub">Datasheet-style, in case you want the raw numbers.</p>

        <div ref={ref} className={`reveal ${visible ? "visible" : ""}`}>
          {RECORDS.map((r) => (
            <div
              key={r.degree}
              className="card"
              style={{ marginBottom: 16, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}
            >
              <div>
                <h3 style={{ fontSize: 17, color: "var(--text)" }}>{r.degree}</h3>
                <p style={{ margin: "6px 0 0", fontSize: 14 }}>{r.school}</p>
                <p style={{ margin: "4px 0 0", fontSize: 13, color: "var(--text-dim)" }}>{r.detail}</p>
              </div>
              <span className="part-number" style={{ position: "static" }}>{r.period}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
