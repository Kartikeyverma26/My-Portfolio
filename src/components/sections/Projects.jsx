import React, { useState } from 'react'
import TechIcon from '../ui/TechIcon'
import ProjectDemo from './ProjectDemo'
import { FiGithub, FiExternalLink, FiPlay } from 'react-icons/fi'
import { projects } from '@/data/portfolioData'
import FadeIn from '../ui/FadeIn'

export default function Projects() {
  const [preview, setPreview] = useState(null)
  return (
    <section id="projects" className="relative py-16 sm:py-24 px-5 sm:px-8 bg-background">
      <FadeIn className="max-w-6xl mx-auto w-full">
        <h2 className="section-heading text-3xl sm:text-4xl font-bold text-foreground">
          <span className="section-heading-word-primary">My</span>{' '}
          <span className="section-heading-word-secondary">Projects</span>
        </h2>
        <p className="section-description">Explore my full-stack projects through interactive previews and try the browser apps live.</p>

        <div className="project-gallery">
          {projects.map(project => (
            <article key={project.title} className="project-card card-hover">
              <div className="project-cover">
                <img src={`./projects/${project.image}.jpg`} alt="" loading="lazy" />
                {project.sample === 'orders' && (
                  <div className="shipment" aria-hidden="true">
                    <span>Sample order EX-102</span><strong>In transit</strong>
                    <div className="shipment-steps"><i /><i /><i /></div>
                  </div>
                )}
                <div className="project-heading">
                  <p className="project-category">{project.category}</p>
                  <h3>{project.title}</h3>
                </div>
              </div>
              <div className="project-info">
                <p className="project-description">{project.description}</p>
                <ul className="project-stack" aria-label="Technologies used">
                  {project.tech.map(tech => (
                    <li key={tech}>
                      <TechIcon name={tech} />
                      <span className="sr-only">{tech}</span>
                    </li>
                  ))}
                </ul>
                <div className="project-actions">
                  {project.sample ? (
                    <button type="button" className="project-action" aria-haspopup="dialog"
                      aria-label={'Try preview of ' + project.title} onClick={() => setPreview(project)}>
                      <FiPlay aria-hidden="true" /> Try preview
                    </button>
                  ) : (
                    <a className="project-action" href={project.demo} target="_blank" rel="noopener noreferrer"
                      aria-label={'Live demo of ' + project.title}>
                      <FiExternalLink aria-hidden="true" /> Live demo
                    </a>
                  )}
                  {project.github && (
                    <a className="project-action" href={project.github} target="_blank" rel="noopener noreferrer"
                      aria-label={project.title + ' on GitHub'}>
                      <FiGithub aria-hidden="true" /> GitHub
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </FadeIn>
      {preview && <ProjectDemo project={preview} onClose={() => setPreview(null)} />}
    </section>
  )
}
