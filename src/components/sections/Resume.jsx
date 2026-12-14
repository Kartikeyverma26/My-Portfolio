import React from 'react'
import { FiBriefcase, FiCalendar, FiDownload } from 'react-icons/fi'
import { experience } from '@/data/portfolioData'
import FadeIn from '../ui/FadeIn'

export default function Resume() {
  return (
    <section id="resume" className="relative py-16 sm:py-24 px-5 sm:px-8 bg-card">
      <FadeIn className="max-w-6xl mx-auto w-full">
        <div className="resume-header flex flex-col items-center gap-5 mb-12">
          <div>
            <h2 className="section-heading text-3xl sm:text-4xl font-bold text-foreground">
              Ready to contribute and grow
            </h2>
            <p
              className="section-description mx-auto"
            >
              Download my resume for a quick overview of my education, technical skills, and project work.
            </p>
          </div>

          <a
            href="/Kartikey-Verma.pdf"
            download="Kartikey-Verma.pdf"
            className="btn-primary gap-2"
            style={{ textDecoration: 'none' }}
          >
            <FiDownload size={15} />
            Download Resume
          </a>
        </div>

        {experience.length === 0 ? (
          <div className="resume-empty-state panel-hover">
            <span className="resume-empty-icon"><FiBriefcase size={21} /></span>
            <div>
              <p className="resume-empty-title">Project experience</p>
              <p className="resume-empty-copy">My practical experience comes from building full-stack and frontend projects. These projects have helped me build a strong foundation in software development.</p>
            </div>
            <span className="resume-empty-status"><span /> Available</span>
          </div>
        ) : <div className="relative">
          <div
            className="absolute top-0 bottom-0 hidden sm:block"
            style={{
              left: '1.5rem',
              width: '1px',
              backgroundColor: 'hsl(var(--border))',
            }}
          />

          <div className="flex flex-col gap-6">
            {experience.map((item, idx) => (
              <div key={idx} className="sm:pl-16 relative">
                <div
                  className="absolute hidden sm:flex items-center justify-center"
                  style={{
                    left: '1rem',
                    top: '1.75rem',
                    transform: 'translateX(-50%)',
                    width: '1.25rem',
                    height: '1.25rem',
                    borderRadius: '50%',
                    border: '2px solid hsl(var(--primary))',
                    backgroundColor: 'hsl(var(--background))',
                  }}
                >
                  <span
                    style={{
                      width: '0.5rem',
                      height: '0.5rem',
                      borderRadius: '50%',
                      backgroundColor: 'hsl(var(--primary))',
                    }}
                  />
                </div>

                <div
                  className="rounded-lg p-5 sm:p-7 card-hover"
                  style={{
                    border: '1px solid hsl(var(--border))',
                    backgroundColor: 'hsl(var(--card))',
                    boxShadow: '0 1px 3px rgb(0 0 0 / 0.2)',
                  }}
                >
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-5">
                    <div className="flex gap-4">
                      <div
                        className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                        style={{
                          backgroundColor: 'hsl(var(--primary) / 0.1)',
                          border: '1px solid hsl(var(--primary) / 0.2)',
                        }}
                      >
                        <FiBriefcase
                          size={18}
                          style={{ color: 'hsl(var(--primary))' }}
                        />
                      </div>

                      <div>
                        <h3 className="text-base font-bold text-foreground">
                          {item.role}
                        </h3>

                        <p
                          className="text-sm font-medium mt-0.5"
                          style={{ color: 'hsl(var(--primary))' }}
                        >
                          {item.company}
                        </p>
                      </div>
                    </div>

                    <div
                      className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full self-start whitespace-nowrap"
                      style={{
                        color: 'hsl(var(--muted-foreground))',
                        backgroundColor: 'hsl(var(--muted))',
                        border: '1px solid hsl(var(--border))',
                      }}
                    >
                      <FiCalendar size={11} />
                      {item.period}
                    </div>
                  </div>

                  <ul className="space-y-2.5">
                    {item.bullets.map((bullet, bi) => (
                      <li
                        key={bi}
                        className="text-sm flex gap-3"
                        style={{
                          color: 'hsl(var(--muted-foreground))',
                        }}
                      >
                        <span
                          style={{
                            marginTop: '0.5rem',
                            width: '0.375rem',
                            height: '0.375rem',
                            borderRadius: '50%',
                            backgroundColor: 'hsl(var(--primary) / 0.5)',
                            flexShrink: 0,
                          }}
                        />
                        <span style={{ lineHeight: '1.625' }}>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>}
      </FadeIn>
    </section>
  )
}