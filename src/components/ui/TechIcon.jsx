import React from 'react'
import { FiCode, FiCoffee, FiLayers, FiDatabase, FiCpu, FiGitBranch, FiGlobe, FiSearch, FiShield, FiBox, FiZap, FiMessageSquare } from 'react-icons/fi'
import { SiHtml5, SiCss, SiJavascript, SiReact, SiBootstrap, SiTailwindcss, SiSpringboot, SiNodedotjs, SiExpress, SiMysql, SiMongodb, SiGit, SiGithub, SiPostman } from 'react-icons/si'

const logos = {
  HTML5: SiHtml5, CSS3: SiCss, JavaScript: SiJavascript, 'React.js': SiReact,
  Bootstrap: SiBootstrap, 'Tailwind CSS': SiTailwindcss, Java: FiCoffee,
  'Spring Boot': SiSpringboot, 'Node.js': SiNodedotjs, 'Express.js': SiExpress,
  'REST APIs': FiGlobe, 'Spring Security': FiShield, MySQL: SiMysql, MongoDB: SiMongodb,
  Git: SiGit, GitHub: SiGithub, Postman: SiPostman,
  'Data Structures & Algorithms': FiGitBranch, 'Object-Oriented Programming': FiLayers,
  'Database Management Systems': FiDatabase, 'Operating Systems': FiCpu,
  Maven: FiBox, Vite: FiZap, 'Google Gemini API': FiCpu, 'LLM integration': FiMessageSquare,
  'Retrieval-augmented generation (RAG)': FiSearch,
}
const brandColors = {
  HTML5: '#f06529', CSS3: '#4898ef', JavaScript: '#f7df1e', 'React.js': '#61dafb',
  Bootstrap: '#ae86ff', 'Tailwind CSS': '#38bdf8', Java: '#ef8c42',
  'Spring Boot': '#6db33f', 'Node.js': '#83cd29', 'Express.js': '#ffffff',
  MySQL: '#55a6c5', MongoDB: '#47a248', Git: '#f05032', GitHub: '#ffffff', Postman: '#ff6c37',
}
export default function TechIcon({ name }) {
  const Icon = logos[name] ?? FiCode
  return <Icon size={18} aria-hidden="true" style={{ '--brand-color': brandColors[name] }} />
}
