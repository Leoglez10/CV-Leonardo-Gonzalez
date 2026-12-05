import { ArrowUpRight, Github } from 'lucide-react';
import { latestProjects } from '../data';

/** Three depth layers per project: ghost name, screenshot, copy. */
export default function FeaturedProjects() {
  return (
    <div className="featured-list">
      {latestProjects.map((project) => (
        <article className="featured" key={project.id}>
          <span className="featured-ghost" data-parallax="140" aria-hidden="true">{project.title}</span>
          <a className="featured-shot" data-parallax="40" href={project.url} target="_blank" rel="noreferrer">
            <img src={project.image} alt={`Vista de ${project.title}`} loading="lazy" />
          </a>
          <div className="featured-copy project-copy" data-parallax="90">
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="tag-list" aria-label="Tecnologías">
              {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
            </div>
            <div className="project-links">
              <a href={project.url} target="_blank" rel="noreferrer">Ver sitio <ArrowUpRight aria-hidden="true" /></a>
              <a href={project.repo} target="_blank" rel="noreferrer">Código <Github aria-hidden="true" /></a>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
