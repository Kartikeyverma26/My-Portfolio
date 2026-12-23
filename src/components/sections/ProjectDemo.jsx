import React, { useLayoutEffect, useRef, useState } from 'react'
import { FiX } from 'react-icons/fi'

const examples = {
  loans: {
    records: ['The Hobbit / J.R.R. Tolkien', 'Little Women / Louisa May Alcott', 'The Time Machine / H.G. Wells'],
    statuses: ['Available', 'On loan'],
    actions: ['Check out', 'Return'],
    prompt: 'Search by title or author',
  },
  results: {
    records: ['Aarav / Computer Science / 86%', 'Mira / Mathematics / 92%', 'Dev / Physics / 78%'],
    statuses: ['Draft', 'Published'],
    actions: ['Publish', 'Unpublish'],
    prompt: 'Search by student or course',
  },
  orders: {
    records: ['EX-101 / Cotton fabric', 'EX-102 / Ceramic tiles', 'EX-103 / Tea'],
    statuses: ['Processing', 'In transit', 'Delivered'],
    actions: ['Ship order', 'Deliver', 'Reset'],
    prompt: 'Search orders',
  },
}

function SampleRecords({ type }) {
  const { records, statuses, actions, prompt } = examples[type]
  const [states, setStates] = useState([0, 1, 0])
  const [query, setQuery] = useState('')
  const matches = records.map((name, index) => ({ name, index }))
    .filter(({ name }) => name.toLowerCase().includes(query.trim().toLowerCase()))

  return (
    <div className="sample-records">
      <p>Sample data only. Changes reset when you close this preview.</p>
      <input type="search" placeholder={prompt} aria-label={prompt} value={query}
        onChange={event => setQuery(event.target.value)} />
      {matches.length === 0 && <p>No matching records.</p>}
      {matches.map(({ name, index }) => (
        <div className="sample-row" key={name}>
          <div>
            <strong>{name}</strong>
            <p aria-live="polite">{statuses[states[index]]}</p>
          </div>
          <button type="button" className="btn-secondary" onClick={() =>
            setStates(current => current.map((value, i) => i === index ? (value + 1) % statuses.length : value))
          }>{actions[states[index]]}</button>
        </div>
      ))}
    </div>
  )
}

export default function ProjectDemo({ project, onClose }) {
  const dialog = useRef(null)
  useLayoutEffect(() => { dialog.current.showModal() }, [])

  return (
    <dialog ref={dialog} className="project-demo" aria-labelledby="demo-title" onClose={onClose}
      onClick={event => { if (event.target === dialog.current) dialog.current.close() }}>
      <header>
        <h3 id="demo-title">{project.title}</h3>
        <button type="button" className="icon-button shrink-0" aria-label="Close demo"
          onClick={() => dialog.current.close()}><FiX /></button>
      </header>
      <SampleRecords type={project.sample} />
    </dialog>
  )
}
