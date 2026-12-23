import React, { useRef } from 'react'
import certificate from '../../assets/java-training.jpeg'
import { FiBook, FiCheck, FiCalendar, FiAward, FiFileText, FiDownload, FiEye, FiX } from 'react-icons/fi'
import { education } from '@/data/portfolioData'
import FadeIn from '../ui/FadeIn'

const trainingSkills = ['Java', 'Spring Boot', 'REST APIs', 'MySQL', 'Maven']

export default function Education() {
  const preview = useRef(null)
  return (
    <section
      id="education"
      className="relative py-16 sm:py-24 px-5 sm:px-8 bg-card"
    >
      <FadeIn className="max-w-6xl mx-auto w-full">
        <h2 className="section-heading text-3xl sm:text-4xl font-bold text-foreground" aria-label="Education and Resume">
          <span className="section-heading-word-primary" aria-hidden="true">Education &amp;</span>{' '}
          <span className="section-heading-word-secondary" aria-hidden="true">Resume</span>
        </h2>
        <p className="section-description">
          I expect to graduate in June 2027. Alongside my degree, I completed industrial training in full-stack Java development.
        </p>

        <div className="academic-grid">
          {education.map(edu => (
            <article className="card-hover" key={edu.school}>
              <div className="academic-label"><FiBook /> Education</div>
              <h3>{edu.degree}</h3>
              <p>{edu.school}</p>
              <p className="flex items-center gap-2"><FiCalendar /> {edu.year}</p>
              <h4>CGPA by year</h4>
              <dl className="yearly-grades">
                {edu.yearlyGrades.map((grade, index) => (
                  <div key={index}><dt>Year {index + 1}</dt><dd>{grade}</dd></div>
                ))}
                <div><dt>Year {edu.currentYear}</dt><dd>Current</dd></div>
              </dl>
              <footer><div className="grade-summary"><span>Overall CGPA</span><strong>{edu.gpa.split(' ')[0]}</strong></div></footer>
            </article>
          ))}

          <article className="card-hover">
            <div className="academic-label"><FiAward /> Industrial training</div>
            <h3>Full-Stack Java Development</h3>
            <p>KVCH &amp; GLA University &middot; Online</p>
            <p className="flex items-center gap-2"><FiCalendar /> 10 June &ndash; 31 July 2025</p>
            <h4>Training project</h4>
            <div>
              <p className="training-project">TradeX &middot; Export management dashboard</p>
              <ul className="training-tools flex flex-wrap gap-1.5">
                {trainingSkills.map(skill => <li key={skill}>{skill}</li>)}
              </ul>
            </div>
            <footer>
              <button type="button" className="btn-secondary" aria-haspopup="dialog" onClick={() => preview.current.showModal()}>
                <FiEye aria-hidden="true" />
                View certificate
              </button>
            </footer>
          </article>

          <article className="card-hover" id="resume">
            <div className="academic-label"><FiFileText /> Resume</div>
            <h3>Full-Stack Developer</h3>
            <p>Kartikey Verma</p>
            <p className="flex items-center gap-2"><FiFileText /> PDF &middot; 1 page</p>
            <h4>Inside the resume</h4>
            <ul className="resume-contents">
              <li><FiCheck /> Education and Java training</li>
              <li><FiCheck /> Technical skills and projects</li>
              <li><FiCheck /> Certifications and achievements</li>
            </ul>
            <footer>
              <div className="resume-actions">
                <a href="/Kartikey_Verma_Resume.pdf" target="_blank" rel="noreferrer" className="btn-secondary" aria-label="View resume">
                  <FiEye aria-hidden="true" /> View
                </a>
                <a href="/Kartikey_Verma_Resume.pdf" download className="btn-primary" aria-label="Download resume PDF">
                  <FiDownload aria-hidden="true" /> Download
                </a>
              </div>
            </footer>
          </article>
        </div>
      </FadeIn>
      <dialog className="training-preview" ref={preview} aria-label="Java full&#8209;stack training certificate"
        onClick={event => { if (event.target === preview.current) preview.current.close() }}>
        <form method="dialog" className="flex items-center justify-between gap-3 mb-3">
          <span>Certificate of Achievement</span>
          <button className="icon-button shrink-0" aria-label="Close certificate"><FiX /></button>
        </form>
        <img className="training-image" src={certificate} alt="Kartikey Verma, Full Stack Development Using Java, KVCH and GLA University, June to July 2025, registration 410507" />
      </dialog>
    </section>
  )
}
