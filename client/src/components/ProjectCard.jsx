export default function ProjectCard({ project }) {
  return (
    <div className="card" style={{ marginBottom: 20 }}>
      <span className="part-number">{project.partNumber}</span>
      <div className="eyebrow" style={{ marginBottom: 6 }}>
        {project.category} · {project.year}
      </div>
      <h3 style={{ fontSize: 19, color: "var(--text)", marginBottom: 10 }}>
        {project.title}
      </h3>
      <p style={{ fontSize: 14.5, marginBottom: 14 }}>{project.summary}</p>

      {project.highlights?.length > 0 && (
        <ul style={{ margin: 0, paddingLeft: 18, color: "var(--text-muted)", fontSize: 14 }}>
          {project.highlights.map((h, i) => (
            <li key={i} style={{ marginBottom: 6 }}>
              {h}
            </li>
          ))}
        </ul>
      )}

      {project.stack?.length > 0 && (
        <div style={{ marginTop: 14 }}>
          {project.stack.map((s) => (
            <span key={s} className="tag">
              {s}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
