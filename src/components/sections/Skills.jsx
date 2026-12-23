import React from 'react'
import { FiCode, FiServer, FiTool, FiBookOpen, FiDatabase, FiCpu } from 'react-icons/fi'
import TechIcon from '../ui/TechIcon'
import { skills } from '@/data/portfolioData'
import FadeIn from '../ui/FadeIn'

const categories = {
  Frontend: FiCode, Backend: FiServer, Databases: FiDatabase,
  'Developer tools': FiTool, 'Generative AI': FiCpu, 'CS Fundamentals': FiBookOpen,
}

const databaseTypes = { MySQL: 'Relational database', MongoDB: 'Document database' }

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative py-16 sm:py-24 px-5 sm:px-8 bg-background"
    >
      <FadeIn className="max-w-6xl mx-auto w-full">
        <h2 className="section-heading text-3xl sm:text-4xl font-bold text-foreground">
          <span className="section-heading-word-primary">Technical</span>{' '}
          <span className="section-heading-word-secondary">Skills</span>
        </h2>
        <p className="section-description">
          I build interfaces in React and write APIs in Java or JavaScript. I&rsquo;m also exploring how to bring language models into web apps.
        </p>

        <div className="skill-grid">
          {skills.map(({ category, items }) => {
            const CategoryIcon = categories[category] ?? FiCode
            return (
              <article key={category} className="skill-card card-hover">
                <header>
                  <CategoryIcon size={24} aria-hidden="true" />
                  <h3>{category}</h3>
                </header>
                <ul className={items.length > 4 ? "skill-columns" : undefined}>
                  {items.map(skill => (
                    <li key={skill}>
                      <TechIcon name={skill} />
                      <span>{skill}{databaseTypes[skill] && <small>{databaseTypes[skill]}</small>}</span>
                    </li>
                  ))}
                </ul>
              </article>
            )
          })}
        </div>
      </FadeIn>
    </section>
  )
}
