import type { CSSProperties } from 'react';
import { latestProjects, stageIntro } from '../data';

const LAYERS = ['Interfaz', 'Lógica', 'Datos', 'Infraestructura'];

/** Slice of the pinned scroll in which project `index` takes over the screen. */
const slice = (index: number) => [`${8 + index * 30}%`, `${26 + index * 30}%`];

/** When this screen arrives, and when the next one covers it. */
function timing(project: number) {
  const [from, to] = slice(Math.max(project, 0));
  const [outFrom, outTo] = slice(project + 1);
  return { '--from': from, '--to': to, '--out-from': outFrom, '--out-to': outTo } as CSSProperties;
}

/**
 * The phone take on the laptop stage: the screen pins and each project takes it
 * over as you scroll. All motion is CSS scroll-driven, so scrolling never runs
 * JavaScript; browsers without it get the same screens one after another.
 */
export default function PocketStage() {
  const [hello, allLayers] = stageIntro;
  return (
    <section className="pocket" aria-label="Proyectos recientes">
      <div className="pocket-pin">
        <div className="pocket-scene pocket-intro" style={timing(-1)}>
          <div className="pocket-body">
            <div>
              <h2>{hello.name}</h2>
              <p>{hello.text.split('. Abre')[0]}. Esto es lo que he construido.</p>
            </div>
            <ul className="pocket-bands">
              {LAYERS.map((layer) => <li key={layer}>{layer}</li>)}
            </ul>
            <p>{allLayers.text}</p>
          </div>
        </div>

        {latestProjects.map((project, index) => (
          <article className="pocket-scene pocket-project" key={project.id} style={timing(index)}>
            <span className="pocket-ghost" aria-hidden="true">{project.title}</span>
            <div className="pocket-body">
              <img className="pocket-shot" src={project.image} alt={`Vista de ${project.title}`} />
              <div className="pocket-card">
                <span>{`0${index + 1} / 0${latestProjects.length}`}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <a href={project.url} target="_blank" rel="noreferrer">Ver proyecto ↗</a>
                <a href={project.repo} target="_blank" rel="noreferrer">Código ↗</a>
              </div>
            </div>
          </article>
        ))}
        <i className="pocket-progress" aria-hidden="true" />
      </div>
    </section>
  );
}
