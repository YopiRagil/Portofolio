import Section from './Section.jsx'
import { skills } from '../data/content.js'

export default function Skills() {
  return (
    <Section id="skills" title="Skills">
      <div className="skill-groups">
        {skills.map((group) => (
          <div key={group.group} className="skill-group">
            <h3>{group.group}</h3>
            <ul className="chips">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
