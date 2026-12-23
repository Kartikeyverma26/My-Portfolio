import React from 'react'
import { SiReact, SiSpringboot } from 'react-icons/si'

import { FiDatabase } from 'react-icons/fi'

const layers = [
  { y: 370, name: 'MySQL', role: 'Database', Icon: FiDatabase, right: true },
  { y: 244, name: 'Spring Boot', role: 'API', Icon: SiSpringboot, right: false },
  { y: 118, name: 'React', role: 'Interface', Icon: SiReact, right: true },
]

const traces = [
  'M185 130H153L119 164H36',
  'M185 144H156L124 176H66L36 206H12',
  'M184 179H143L112 210H72',
  'M180 220H121L98 243H16',
  'M172 277H112L91 256H42',
  'M183 300H133L106 273H81L44 310H8',
  'M172 341H128L94 307H78L44 341',
  'M208 380H118L83 415H44',
  'M223 399H119L82 436',
]

function CircuitBoard() {
  return (
    <g className="circuit-board" aria-hidden="true" fill="none" strokeLinecap="round">
      {['translate(0 0)', 'translate(544 488) rotate(180)'].map((transform, side) => (
        <g key={transform} transform={transform}>
          {traces.map((d, i) => (
            <g key={d} stroke={i % 3 === 0 ? '#efc47e' : '#69e5b7'}>
              <path d={d} opacity=".23" markerEnd="url(#terminal)" />
              <path className="circuit-current" d={d} pathLength="100" strokeWidth="2"
                style={{ animationDelay: -(i * 1.7 + side * 2.1) + 's' }} />
            </g>
          ))}
        </g>
      ))}
    </g>
  )
}

export default function StackDiagram() {
  return (
    <figure className="stack-diagram">
      <div className="stack-stage">
      <svg className="stack-scene" viewBox="0 0 560 490" role="img" aria-label="React interface, Spring Boot API and MySQL database">
        <defs>
          <marker id="terminal" markerWidth="6" markerHeight="6" refX="3" refY="3">
            <rect x="1" y="1" width="4" height="4" rx="1" fill="#ade6cf" />
          </marker>
          <linearGradient id="layer-face" x2="1" y2="1">
            <stop stopColor="#487161" />
            <stop offset=".52" stopColor="#224538" />
            <stop offset="1" stopColor="#102920" />
          </linearGradient>
          <linearGradient id="layer-edge">
            <stop stopColor="#15342c" />
            <stop offset=".5" stopColor="#39624b" />
            <stop offset=".501" stopColor="#18372d" />
            <stop offset="1" stopColor="#091b14" />
          </linearGradient>
          <pattern id="layer-grid" width="44" height="22" patternUnits="userSpaceOnUse">
            <path d="M0 11 22 0 44 11 22 22Z" fill="none" stroke="#ecd5a5" opacity=".14" />
          </pattern>
          <path id="layer" d="M-144 -7 -14 -72 Q0 -79 14 -72 L144 -7 Q158 0 144 7 L14 72 Q0 79 -14 72 L-144 7 Q-158 0 -144 -7Z" />
        </defs>
        <CircuitBoard />
        <g fill="none" strokeLinecap="round" aria-hidden="true">
          {[
            'M384 108 C502 108 502 244 384 244 C502 244 502 380 384 380',
            'M160 380 C42 380 42 244 160 244 C42 244 42 108 160 108',
          ].map((path, index) => (
            <g key={path} stroke={index ? '#84ffda' : '#ffda88'}>
              <path d={path} opacity=".55" strokeWidth="1.5" />
              <path className="stack-signal" d={path} pathLength="100" strokeWidth="4" />
            </g>
          ))}
        </g>
        {layers.map(({y, name, role, Icon, right}, index) => (
          <g key={name} className="stack-tier"
            style={{ "--lift": (1 - index) * 18 + "px", "--layer-delay": (120 + index * 85) + "ms" }}
            transform={`translate(272 ${y})`}>
            <g className="stack-layer">
              <path d="M-151 0v16q0 4 7 7l130 65q14 7 28 0l130-65q7-3 7-7V0Z" fill="url(#layer-edge)" stroke="#9b885f" />
              <use href="#layer" fill="url(#layer-face)" stroke="#e1bd7d" strokeWidth="1.7" />
              <use href="#layer" fill="url(#layer-grid)" />
              <use href="#layer" transform="scale(.9)" fill="none" stroke="#eddbad" opacity=".32" />
              <Icon x="-30" y="-24" size={60} color="#f1d6a2" />
              {[0,1,2].map(i => <circle key={i} cx={32+i*10} cy={72-i*5} r="2.6" fill="#f6d69a" />)}
            </g>
            <g transform={right ? undefined : 'scale(-1 1)'}>
              <path className="stack-connector" pathLength="1" d={right ? 'M98 -25l65-57h104' : 'M98 -25L166 -95V-140H268'} fill="none" stroke="#c5a572" strokeWidth="1.4" />
              <circle cx="98" cy="-25" r="4.5" fill="#ffde9e" />
            </g>
            <g className="stack-label" transform={right ? 'translate(170 -92)' : 'translate(-268 -150)'}>
              <text fontSize="19" fontWeight="600" fill="#f3efe4">{name}</text>
              <text y="32" fontSize="16" fill="#c5b795">{role}</text>
            </g>
          </g>
        ))}
      </svg>
      </div>
    </figure>
  )
}
