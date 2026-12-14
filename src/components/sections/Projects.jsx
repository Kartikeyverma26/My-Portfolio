import React from 'react'
import { FiGithub, FiExternalLink } from 'react-icons/fi'
import { projects } from '@/data/portfolioData'
import FadeIn from '../ui/FadeIn'

export default function Projects() {
  return (
    <section id="projects" className="relative py-16 sm:py-24 px-5 sm:px-8 bg-background">
      <FadeIn className="max-w-6xl mx-auto w-full">
        <h2 className="section-heading text-3xl sm:text-4xl font-bold text-foreground">
          <span className="section-heading-word-primary">My</span>{' '}
          <span className="section-heading-word-secondary">Projects</span>
        </h2>
        <p className="section-description">
          Full-stack and frontend projects where I’ve practiced turning everyday needs into useful, responsive software.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6">
          {projects.map((project, idx) => {
            return (
              <div
                key={project.title}
                className="project-card rounded-xl overflow-hidden flex flex-col card-hover"
              >
                <div className="project-cover relative aspect-[16/10] overflow-hidden bg-muted">
                  <img
                    src={project.image}
                    alt={`Cover image for ${project.title}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500"
                  />
                  <span className="project-status absolute left-3 top-3">
                    <span className="project-status-dot" />
                    Featured build
                  </span>
                  <span className="project-number" aria-hidden="true">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>

                <div className="p-5 sm:p-6 flex flex-col flex-1">
                  <p className="project-eyebrow mb-2">Full-stack project</p>
                  <h3 className="text-lg font-bold text-foreground mb-2">{project.title}</h3>
                  <p className="text-sm leading-relaxed flex-1 mb-5" style={{ color: 'hsl(var(--muted-foreground))' }}>
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.tech.map((t, ti) => (
                      <span
                        key={ti}
                        className="project-tech text-xs px-2.5 py-1 rounded-md font-medium"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div
                    className="flex gap-0 pt-1"
                    style={{ borderTop: '1px solid hsl(var(--border))' }}
                  >
                    {[
                      { href: project.github, icon: FiGithub, label: 'GitHub' },
                      { href: project.demo, icon: FiExternalLink, label: 'Live' },
                    ].map(({ href, icon: Icon, label }) => {
                      const isAvailable = href && href !== '#'
                      const Action = isAvailable ? 'a' : 'span'
                      return (
                        <Action
                          key={label}
                          {...(isAvailable ? {
                            href,
                            target: '_blank',
                            rel: 'noreferrer',
                          } : {
                            'aria-disabled': 'true',
                            title: `${label} link coming soon`,
                          })}
                          className={`project-action ${isAvailable ? '' : 'is-unavailable'}`}
                        >
                          <Icon size={14} />
                          {label}
                        </Action>
                      )
                    })}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </FadeIn>
      <style>{`
        .project-card {
          border: 1px solid hsl(var(--border));
          background: linear-gradient(145deg, hsl(var(--card)), hsl(var(--background) / 0.92));
        }
        .project-cover::after {
          position: absolute;
          inset: 0;
          z-index: 0;
          pointer-events: none;
          background: linear-gradient(to top, hsl(var(--background) / 0.82), transparent 58%);
          content: '';
        }
        .project-cover img {
          transition: transform 650ms cubic-bezier(0.2, 0.75, 0.2, 1), filter 420ms ease;
        }
        .project-card:hover .project-cover img {
          transform: scale(1.075);
          filter: saturate(1.08) contrast(1.03);
        }
        .project-status {
          z-index: 1;
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          padding: 0.35rem 0.55rem;
          border: 1px solid hsl(var(--foreground) / 0.12);
          border-radius: 999px;
          background: hsl(var(--background) / 0.82);
          color: hsl(var(--foreground));
          font-size: 0.64rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          backdrop-filter: blur(12px);
        }
        .project-status-dot {
          width: 0.38rem;
          height: 0.38rem;
          border-radius: 50%;
          background: hsl(var(--secondary));
          box-shadow: 0 0 10px hsl(var(--secondary) / 0.65);
        }
        .project-number {
          position: absolute;
          right: 0.75rem;
          bottom: -0.25rem;
          z-index: 1;
          color: hsl(var(--foreground) / 0.16);
          font-family: var(--app-font-display);
          font-size: clamp(2.8rem, 7vw, 4.2rem);
          font-weight: 700;
          letter-spacing: -0.08em;
          line-height: 1;
        }
        .project-eyebrow {
          color: hsl(var(--primary));
          font-size: 0.66rem;
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
        }
        .project-tech {
          border: 1px solid hsl(var(--border));
          background: hsl(var(--muted) / 0.7);
          color: hsl(var(--muted-foreground));
          transition: border-color 180ms ease, color 180ms ease, background 180ms ease;
        }
        .project-card:hover .project-tech {
          border-color: hsl(var(--primary) / 0.24);
          background: hsl(var(--primary) / 0.08);
          color: hsl(var(--foreground));
        }
        @media (prefers-reduced-motion: reduce) {
          .project-cover img { transition: none; }
        }
      `}</style>
    </section>
  )
}
