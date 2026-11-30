import Section from './Section.jsx'
import { projects } from '../data/content.js'

export default function Projects() {
  return (
    <Section id="projects" title="Projects">
      <div className="card-grid">
        {projects.map((project) => (
          <article key={project.name} className="card">
            <p className="meta">{project.context}</p>
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            <dl className="stack-list">
              {project.stacks.map((stack) => (
                <div key={stack.label}>
                  <dt>{stack.label}</dt>
                  <dd>{stack.items}</dd>
                </div>
              ))}
            </dl>
            {project.link && (
              <a
                className="card-link"
                href={project.link.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {project.link.label} →
              </a>
            )}
          </article>
        ))}
      </div>
    </Section>
  )
}
