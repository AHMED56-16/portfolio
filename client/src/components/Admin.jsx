import { useEffect, useState } from "react";
import {
  getProjects,
  createProject,
  updateProject,
  deleteProject,
} from "../api";

const EMPTY_PROJECT = {
  partNumber: "",
  title: "",
  category: "",
  year: "",
  summary: "",
  highlights: "",
  stack: "",
  order: 0,
};

export default function Admin() {
  const [passcode, setPasscode] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState(EMPTY_PROJECT);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");

  const loadProjects = () => getProjects().then(setProjects).catch(() => {});

  useEffect(() => {
    loadProjects();
  }, []);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function resetForm() {
    setForm(EMPTY_PROJECT);
    setEditingId(null);
  }

  function startEdit(project) {
    setEditingId(project._id);
    setForm({
      ...project,
      highlights: (project.highlights || []).join("\n"),
      stack: (project.stack || []).join(", "),
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("");
    const payload = {
      ...form,
      order: Number(form.order) || 0,
      highlights: form.highlights.split("\n").map((s) => s.trim()).filter(Boolean),
      stack: form.stack.split(",").map((s) => s.trim()).filter(Boolean),
    };
    try {
      if (editingId) {
        await updateProject(editingId, payload, passcode);
        setMessage("Project updated.");
      } else {
        await createProject(payload, passcode);
        setMessage("Project added.");
      }
      resetForm();
      loadProjects();
    } catch (err) {
      setMessage(err.response?.data?.error || "Something went wrong. Check your passcode.");
    }
  }

  async function handleDelete(id) {
    if (!confirm("Delete this project? This can't be undone.")) return;
    try {
      await deleteProject(id, passcode);
      loadProjects();
    } catch (err) {
      setMessage(err.response?.data?.error || "Could not delete. Check your passcode.");
    }
  }

  if (!unlocked) {
    return (
      <div className="container" style={{ paddingTop: 120, maxWidth: 400 }}>
        <div className="eyebrow">Admin</div>
        <h2 className="section-title">Enter passcode</h2>
        <p className="section-sub">
          This unlocks editing for this session only. Set the passcode in
          server/.env as ADMIN_PASSCODE.
        </p>
        <input
          type="password"
          placeholder="Passcode"
          value={passcode}
          onChange={(e) => setPasscode(e.target.value)}
          style={{ marginBottom: 12 }}
        />
        <button className="btn" onClick={() => setUnlocked(true)}>
          Unlock
        </button>
        <p style={{ marginTop: 20 }}>
          <a href="#top">← Back to site</a>
        </p>
      </div>
    );
  }

  return (
    <div className="container" style={{ paddingTop: 100, paddingBottom: 80 }}>
      <div className="eyebrow">Admin</div>
      <h2 className="section-title">Manage projects</h2>
      <p className="section-sub">
        Add, edit, or delete project entries. Changes save straight to the database.
      </p>

      {message && (
        <p style={{ color: "var(--trace)", fontFamily: "var(--font-mono)", fontSize: 13 }}>
          {message}
        </p>
      )}

      <form onSubmit={handleSubmit} className="card" style={{ marginBottom: 40, display: "grid", gap: 14 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
          <div>
            <label>Part number</label>
            <input name="partNumber" value={form.partNumber} onChange={handleChange} required />
          </div>
          <div>
            <label>Year</label>
            <input name="year" value={form.year} onChange={handleChange} required />
          </div>
        </div>
        <div>
          <label>Title</label>
          <input name="title" value={form.title} onChange={handleChange} required />
        </div>
        <div>
          <label>Category</label>
          <input name="category" value={form.category} onChange={handleChange} required />
        </div>
        <div>
          <label>Summary</label>
          <textarea name="summary" value={form.summary} onChange={handleChange} required />
        </div>
        <div>
          <label>Highlights (one per line)</label>
          <textarea name="highlights" value={form.highlights} onChange={handleChange} />
        </div>
        <div>
          <label>Stack / tools (comma separated)</label>
          <input name="stack" value={form.stack} onChange={handleChange} />
        </div>
        <div>
          <label>Display order (lower shows first)</label>
          <input type="number" name="order" value={form.order} onChange={handleChange} />
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          <button type="submit" className="btn">
            {editingId ? "Save changes" : "Add project"}
          </button>
          {editingId && (
            <button type="button" className="btn secondary" onClick={resetForm}>
              Cancel
            </button>
          )}
        </div>
      </form>

      {projects.map((p) => (
        <div key={p._id} className="card" style={{ marginBottom: 14, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
          <div>
            <strong style={{ color: "var(--text)" }}>{p.title}</strong>
            <p style={{ margin: "4px 0 0", fontSize: 13 }}>{p.partNumber} · {p.year}</p>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <button className="btn small" onClick={() => startEdit(p)}>Edit</button>
            <button className="btn small danger" onClick={() => handleDelete(p._id)}>Delete</button>
          </div>
        </div>
      ))}

      <p style={{ marginTop: 30 }}>
        <a href="#top">← Back to site</a>
      </p>
    </div>
  );
}
