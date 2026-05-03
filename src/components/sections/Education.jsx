import React from 'react'
import { FiBook, FiCalendar, FiAward, FiBriefcase, FiDownload } from 'react-icons/fi'
import { education, experience } from '@/data/portfolioData'
import FadeIn from '../ui/FadeIn'

export default function Education() {
  return (
    <section
      id="education"
      className="relative py-16 sm:py-24 px-5 sm:px-8 bg-card"
    >
      <FadeIn className="max-w-6xl mx-auto w-full">
        <h2 className="section-heading text-3xl sm:text-4xl font-bold text-foreground" aria-label="Resume">
          <span className="section-heading-word-primary" aria-hidden="true">Res</span>
          <span className="section-heading-word-secondary" aria-hidden="true">ume</span>
        </h2>
        <p className="section-description">
          My academic foundation, practical project experience, and resume in one place.
        </p>

        <div className="flex flex-col gap-5 sm:gap-6 max-w-4xl mx-auto">
          <div className="resume-card rounded-xl p-5 sm:p-6 card-hover">
            <div className="flex items-start justify-between gap-4 mb-5">
              <div className="flex items-center gap-3">
                <span className="resume-card-icon"><FiBriefcase size={19} /></span>
                <div>
                  <p className="resume-card-label">Resume</p>
                  <p className="text-xs text-muted-foreground mt-1">Education, skills & project work</p>
                </div>
              </div>
              <span className="resume-card-status"><span /> Available</span>
            </div>

            <p className="text-sm leading-relaxed text-muted-foreground mb-4">
              My practical experience comes from building full-stack and frontend projects with React, Node.js, Java, and Spring Boot.
            </p>

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              {experience.length > 0 && (
                <div className="flex flex-col gap-1">
                  {experience.map((item, idx) => (
                    <div key={idx}>
                      <p className="text-sm font-semibold text-foreground">{item.role}</p>
                      <p className="text-xs text-muted-foreground mt-1">{item.company} · {item.period}</p>
                    </div>
                  ))}
                </div>
              )}

              <a
                href="/Kartikey-Verma.pdf"
                download="Kartikey-Verma.pdf"
                className="btn-primary gap-2 sm:flex-shrink-0"
                style={{ textDecoration: 'none' }}
              >
                <FiDownload size={15} />
                Download resume
              </a>
            </div>
          </div>

          {education.map((edu, idx) => (
            <div
              key={idx}
              className="education-card rounded-xl p-5 sm:p-7 card-hover"
              style={{
                border: '1px solid hsl(var(--border))',
                backgroundColor: 'hsl(var(--background))',
                boxShadow: '0 1px 3px rgb(0 0 0 / 0.2)',
              }}
            >
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
                <div className="flex gap-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{
                      backgroundColor: 'hsl(var(--primary) / 0.1)',
                      border: '1px solid hsl(var(--primary) / 0.2)',
                    }}
                  >
                    <FiBook size={20} style={{ color: 'hsl(var(--primary))' }} />
                  </div>
                  <div>
                    <h3 className="education-card-title text-foreground">{edu.school}</h3>
                    <p className="education-card-degree mt-0.5" style={{ color: 'hsl(var(--primary))' }}>
                      {edu.degree}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-2 sm:items-end">
                  <div
                    className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full self-start sm:self-auto"
                    style={{
                      color: 'hsl(var(--muted-foreground))',
                      backgroundColor: 'hsl(var(--muted))',
                      border: '1px solid hsl(var(--border))',
                    }}
                  >
                    <FiCalendar size={11} />
                    {edu.year}
                  </div>
                  {edu.gpa && (
                    <div
                      className="flex items-center gap-1.5 text-xs"
                      style={{ color: 'hsl(var(--muted-foreground))' }}
                    >
                      <FiAward size={11} style={{ color: 'hsl(var(--primary))' }} />
                      CGPA:{' '}
                      <span className="font-semibold text-foreground">{edu.gpa}</span>
                    </div>
                  )}
                </div>
              </div>

              {edu.coursework && edu.coursework.length > 0 && (
                <div style={{ paddingTop: '1.25rem', borderTop: '1px solid hsl(var(--border))' }}>
                  <p
                    className="text-xs font-semibold mb-3 uppercase tracking-wider"
                    style={{ color: 'hsl(var(--muted-foreground))' }}
                  >
                    Relevant Coursework
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {edu.coursework.map((course, ci) => (
                      <span
                        key={ci}
                        className="text-xs px-3 py-1.5 rounded-full font-medium"
                        style={{
                          backgroundColor: 'hsl(var(--muted))',
                          color: 'hsl(var(--muted-foreground))',
                          border: '1px solid hsl(var(--border))',
                        }}
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </FadeIn>
      <style>{`
        .education-card,
        .resume-card {
          font-family: var(--app-font-sans);
          border: 1px solid hsl(var(--border));
          background: linear-gradient(145deg, hsl(var(--card) / 0.96), hsl(var(--background) / 0.92));
        }
        .education-card h3 {
          font-family: inherit;
        }
        .education-card-title,
        .education-card-degree {
          font-family: inherit;
          font-size: 0.875rem;
          font-weight: 600;
          line-height: 1.5;
        }
        .education-card-degree {
          font-weight: 500;
        }
        .resume-card-icon {
          display: grid;
          width: 2.65rem;
          height: 2.65rem;
          place-items: center;
          border: 1px solid hsl(var(--primary) / 0.24);
          border-radius: 0.75rem;
          background: hsl(var(--primary) / 0.1);
          color: hsl(var(--primary));
        }
        .resume-card-label {
          color: hsl(var(--foreground));
          font-family: inherit;
          font-size: 0.875rem;
          font-weight: 600;
          letter-spacing: normal;
          text-transform: none;
        }
        .resume-card-status {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          color: hsl(var(--muted-foreground));
          font-size: 0.75rem;
          font-weight: 500;
          white-space: nowrap;
        }
        .resume-card-status span {
          width: 0.42rem;
          height: 0.42rem;
          border-radius: 50%;
          background: hsl(var(--secondary));
          box-shadow: 0 0 10px hsl(var(--secondary) / 0.55);
        }
      `}</style>
    </section>
  )
}
