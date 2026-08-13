import { useEffect, useState } from "react";
import { getAchievements } from "../api";
import useReveal from "../useReveal";

export default function Leadership() {
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState("loading");
  const [ref, visible] = useReveal();

  useEffect(() => {
    getAchievements()
      .then((data) => {
        setItems(data);
        setStatus("ready");
      })
      .catch(() => setStatus("error"));
  }, []);

  return (
    <section id="leadership">
      <div className="container">
        <div className="eyebrow">Memberships & Leadership</div>
        <h2 className="section-title">Beyond the lab bench</h2>
        <p className="section-sub">Training, leadership roles, and industry exposure.</p>

        <div ref={ref} className={`reveal ${visible ? "visible" : ""}`}>
          {status === "loading" && <p>Loading…</p>}
          {status === "error" && (
            <p style={{ color: "var(--danger)" }}>Couldn't reach the backend API.</p>
          )}
          {status === "ready" &&
            items.map((item) => (
              <div key={item._id} className="card" style={{ marginBottom: 16 }}>
                <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
                  <h3 style={{ fontSize: 17, color: "var(--text)" }}>{item.title}</h3>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--text-dim)" }}>
                    {item.period}
                  </span>
                </div>
                <p style={{ fontSize: 14, margin: "4px 0 12px" }}>{item.organization}</p>
                <ul style={{ margin: 0, paddingLeft: 18, fontSize: 14, color: "var(--text-muted)" }}>
                  {item.details?.map((d, i) => (
                    <li key={i} style={{ marginBottom: 6 }}>
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
        </div>
      </div>
    </section>
  );
}
