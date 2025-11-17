import React from 'react';

export default function ProjectsGrid({ projects = [] }) {
  if (!projects.length) return <p>No projects yet.</p>;
  return (
    <div className="grid">
      {projects.map(p => (
        <article key={p._id} className="card project-card">
          {p.imageUrl && <img src={p.imageUrl} alt={p.name} />}
          <div style={{padding: '8px'}}>
            <h3>{p.name}</h3>
            <p>{p.description}</p>
            <button disabled className="btn-muted">Read More</button>
          </div>
        </article>
      ))}
    </div>
  );
}
