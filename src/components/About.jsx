import Section from './Section.jsx'
import { profile } from '../data/content.js'

export default function About() {
  return (
    <Section id="about" title="About me">
      <div className="prose">
        {profile.summary.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </Section>
  )
}
