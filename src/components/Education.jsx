import Section from './Section.jsx'
import { education } from '../data/content.js'

export default function Education() {
  return (
    <Section id="education" title="Education">
      <div className="card-grid card-grid-2">
        {education.map((item) => (
          <article key={item.school} className="card">
            <p className="meta">{item.period}</p>
            <h3>{item.school}</h3>
            <p className="company">{item.detail}</p>
            {item.highlights.map((highlight) => (
              <div key={highlight.title} className="highlight">
                <h4>{highlight.title}</h4>
                <p>{highlight.text}</p>
                {highlight.meta && <p className="small muted">{highlight.meta}</p>}
              </div>
            ))}
          </article>
        ))}
      </div>
    </Section>
  )
}
