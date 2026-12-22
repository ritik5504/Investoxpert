"use client";
import Image from "next/image";
import { useState } from "react";
import { projects } from "@/lib/data";

const filters = ["Newest", "Highest ROI", "Luxury", "Ready To Move", "Under construction"];

export default function FeaturedProjects() {
  const [filter, setFilter] = useState(filters[0]);
  const shown = projects.filter((p) =>
    filter === "Newest" || (filter === "Under construction" ? p.date.endsWith("2027") : p.tags.includes(filter)));

  return (
    <section className="wrap section featured-projects">
      <div className="featured-heading">
        <div className="heading">
          <p className="label">Featured Projects</p>
          <h2>Featured Project in Gurgaon <span className="section-caret" aria-hidden="true" /></h2>
          <p className="muted">Curated opportunities matching your search.</p>
        </div>
        <div className="featured-actions">
          <div className="filters">
            {filters.map((f) => <button key={f} aria-pressed={f === filter} onClick={() => setFilter(f)}>{f}</button>)}
          </div>
          <a className="view-all" href="#contact">View All Projects <span aria-hidden="true">→</span></a>
        </div>
      </div>
      {shown.length === 0 && <p>No projects match this filter yet.</p>}
      <div className="grid four">
        {shown.map((p) => (
          <article className="card project-card" key={p.name}>
            <div className="project-image">
              <Image src={p.image} alt={p.name} width={1200} height={650} />
              <span className="project-badge">{p.badge}</span>
              <span className={`project-developer ${p.developerClass}`}>{p.developer}</span>
            </div>
            <div className="body">
              <h3>{p.name}</h3>
              <p className="muted">{p.place}</p>
              <p><strong>{p.price}</strong> <span className="muted">Onwards</span></p>
              <p className="muted">{p.bhk}</p>
              <div className="project-meta">
                <span>Possession: {p.date}</span>
                <span className="score">Increment Score: {p.score}/10</span>
              </div>
              <a className="btn" href="#contact">View Details →</a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
