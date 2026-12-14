import React from 'react'
import { FiCode, FiServer, FiTool, FiBookOpen } from 'react-icons/fi'
import { skills } from '@/data/portfolioData'
import FadeIn from '../ui/FadeIn'

const categoryColors = ['frontend', 'backend', 'tools', 'concepts']
const categoryIcons = [FiCode, FiServer, FiTool, FiBookOpen]

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative py-16 sm:py-24 px-5 sm:px-8 bg-background"
    >
      <FadeIn className="max-w-6xl mx-auto w-full">
        <h2 className="section-heading text-3xl sm:text-4xl font-bold text-foreground">
          <span className="section-heading-word-primary">My</span>{' '}
          <span className="section-heading-word-secondary">Skills</span>
        </h2>
        <p className="section-description">
          From responsive interfaces to backend services and databases, these are the technologies I use and continue to develop with.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
          {skills.map((group, gi) => {
            const category = categoryColors[gi % categoryColors.length]
            const Icon = categoryIcons[gi % categoryIcons.length]
            return (
              <div
                key={gi}
                className={`skill-card skill-card-${category} rounded-xl p-5 sm:p-7 card-hover`}
              >
                <div className="skill-card-top flex items-center gap-3 mb-5">
                  <div className="flex items-center gap-3">
                    <span className={`skill-card-icon skill-card-icon-${category}`}>
                      <Icon size={18} />
                    </span>
                    <div>
                      <p className={`skill-category skill-category-${category} text-[0.68rem] font-bold uppercase tracking-[0.18em]`}>
                        {group.category}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {group.items.length} technologies
                      </p>
                    </div>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {group.items.map((skill, si) => (
                    <span
                      key={si}
                      className={`skill-chip skill-chip-${category} px-3.5 py-2 rounded-lg text-xs font-medium`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </FadeIn>
    </section>
  )
}
