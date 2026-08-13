import { useEffect, useState } from "react";
import { getProjects } from "../api";
import ProjectCard from "./ProjectCard";
import useReveal from "../useReveal";

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | ready | error
  const [ref, visible] = useReveal();

  useEffect(() => {
    getProjects()
      .then((data) => {
        setProjects(data);
        setStatus("ready");
      })
      .catch(() => setStatus("error"));
  }, []);

  return (
    <section id="projects">
      <div className="container">
        <div className="eyebrow">Projects & Competitions</div>
        <h2 className="section-title">Things I've built</h2>
        <p className="section-sub">
          
        </p>

        <div ref={ref} className={`reveal ${visible ? "visible" : ""}`}>
          {status === "loading" && <p>Loading projects…</p>}
          {status === "error" && (
            <p style={{ color: "var(--danger)" }}>
              Couldn't reach the backend API. Make sure the server is running
              (see README) and refresh.
            </p>
          )}
          {status === "ready" &&
            projects.map((p) => <ProjectCard key={p._id} project={p} />)}
        </div>
      </div>
    </section>
  );
}
