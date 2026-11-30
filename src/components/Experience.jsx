import Section from './Section.jsx'
import { experience } from '../data/content.js'

export default function Experience() {
  return (
    <Section id="experience" title="Work experience">
      <ol className="timeline">
        {experience.map((job) => (
          <li key={`${job.company}-${job.period}`} className="timeline-item">
            <p className="meta">{job.period}</p>
            <h3>{job.role}</h3>
            <p className="company">
              {job.company} <span className="muted">· {job.location}</span>
            </p>
            <ul className="bullets">
              {job.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  )
}
