import { profile, links } from '../data/content.js'

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero-inner">
        <div className="avatar" aria-hidden="true">
          YR
        </div>
        <p className="eyebrow">Hi, I&apos;m</p>
        <h1>{profile.name}</h1>
        <p className="hero-title">{profile.title}</p>
        <p className="hero-tagline">{profile.tagline}</p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#experience">
            View experience
          </a>
          {links.map((link) => (
            <a
              key={link.label}
              className="btn btn-ghost"
              href={link.href}
              {...(link.href.startsWith('http')
                ? { target: '_blank', rel: 'noopener noreferrer' }
                : {})}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
