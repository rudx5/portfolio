
import React, { useRef } from 'react';
import './styles.css';

export default function ProjectCard({ project, onOpen }) {
  const ref = useRef(null);

  function handleMouseMove(e) {
    const el = ref.current;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotateY = (x - 0.5) * 8; // tilt amount
    const rotateX = (0.5 - y) * 8;
    el.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px) scale(1.01)`;
  }

  function resetTransform() {
    ref.current.style.transform = '';
  }

  return (
    <article
      className="project-card"
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTransform}
      tabIndex={0}
      onClick={() => onOpen(project)}
      onKeyDown={(e) => { if (e.key === 'Enter') onOpen(project); }}
      aria-labelledby={`proj-${project.id}-title`}
    >
      <img src={project.images?.[0] || '/src/assets/placeholder.png'} alt={project.title + ' thumbnail'} loading="lazy" />
      <div className="pc-body">
        <h3 id={`proj-${project.id}-title`}>{project.title}</h3>
        <p className="pc-short">{project.short}</p>
        <div className="pc-footer">
          <div className="tech-list">{project.tech.map(t => <span key={t} className="tech-pill">{t}</span>)}</div>
          <div className="links">
            {project.links?.demo && <a href={project.links.demo} target="_blank" rel="noreferrer">Demo</a>}
            {project.links?.github && <a href={project.links.github} target="_blank" rel="noreferrer">GitHub</a>}
          </div>
        </div>
      </div>
    </article>
  );
}