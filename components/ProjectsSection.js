'use client';
import { motion } from 'framer-motion';

// ===========================
// EDIT DI SINI — Data project kamu
// Tambah/hapus project di sini
// ===========================
const PROJECTS = [
  {
    id: 1,
    tag: 'SECURITY TOOL',
    name: 'HaloVirus',
    desc: 'Custom network security tool for analyzing packet behavior and detecting anomalous traffic patterns in local networks.',
    // EDIT DI SINI — Ganti dengan link repo kamu
    link: 'https://github.com/halosiber/coming-soon',
    tech: ['Python', 'Scapy', 'Network'],
    status: 'ACTIVE',
    color: '#00FFFF',
    year: '2024',
    icon: '⬡',
  },
  {
    id: 2,
    tag: 'BOT / AUTOMATION',
    name: 'Net-Commander',
    desc: 'Advanced Discord bot for server management and automation, featuring modular command system and real-time monitoring.',
    // EDIT DI SINI — Ganti dengan link repo kamu
    link: 'https://github.com/halosiber/wait-for-public',
    tech: ['Java', 'JDA', 'Discord API'],
    status: 'STABLE',
    color: '#0080FF',
    year: '2024',
    icon: '⬢',
  },
];

// ===========================
// PROJECT CARD
// ===========================
function ProjectCard({ project, index }) {
  return (
    <motion.div
      className="project-card relative overflow-hidden p-6"
      style={{ background: '#080808' }}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15 }}
    >
      {/* Background accent */}
      <div
        className="absolute top-0 right-0 w-32 h-32 opacity-5 pointer-events-none"
        style={{
          background: `radial-gradient(circle, ${project.color}, transparent 70%)`,
        }}
      />

      {/* Header row */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex flex-col gap-2">
          <span
            className="font-pixel text-[6px] px-2 py-1 w-fit"
            style={{
              border: `1px solid ${project.color}40`,
              color: project.color,
              background: `${project.color}08`,
            }}
          >
            {project.tag}
          </span>
          <div className="flex items-center gap-2">
            <div
              className="w-2 h-2 rounded-none"
              style={{
                background: project.status === 'ACTIVE' ? '#4ade80' : '#60a5fa',
                boxShadow: `0 0 6px ${project.status === 'ACTIVE' ? '#4ade80' : '#60a5fa'}`,
              }}
            />
            <span className="font-pixel text-[6px] text-gray-600">{project.status}</span>
          </div>
        </div>
        <div>
          <span className="font-pixel text-[6px] text-gray-700">{project.year}</span>
        </div>
      </div>

      {/* Project name */}
      <h3
        className="font-pixel text-xl mb-3"
        style={{ color: project.color, textShadow: `0 0 20px ${project.color}40` }}
      >
        {project.name}
      </h3>

      {/* Description */}
      <p className="font-pixel text-[8px] text-gray-500 leading-loose mb-5">
        {project.desc}
      </p>

      {/* Tech stack */}
      <div className="flex flex-wrap gap-2 mb-5">
        {project.tech.map((t) => (
          <span
            key={t}
            className="font-pixel text-[6px] px-2 py-1 text-gray-400"
            style={{ border: '1px solid #1a1a1a' }}
          >
            {t}
          </span>
        ))}
      </div>

      {/* CTA */}
      <div className="flex items-center justify-between">
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="pixel-btn text-[7px]"
          style={{
            borderColor: project.color,
            color: project.color,
          }}
        >
          VIEW SOURCE ▶
        </a>
        <span
          className="font-pixel text-4xl opacity-10"
          style={{ color: project.color }}
        >
          {project.icon}
        </span>
      </div>

      {/* Corner decorations */}
      <div className="absolute top-0 left-0 w-3 h-3" style={{ borderTop: `2px solid ${project.color}`, borderLeft: `2px solid ${project.color}` }} />
      <div className="absolute top-0 right-0 w-3 h-3" style={{ borderTop: `2px solid ${project.color}`, borderRight: `2px solid ${project.color}` }} />
      <div className="absolute bottom-0 left-0 w-3 h-3" style={{ borderBottom: `2px solid ${project.color}`, borderLeft: `2px solid ${project.color}` }} />
      <div className="absolute bottom-0 right-0 w-3 h-3" style={{ borderBottom: `2px solid ${project.color}`, borderRight: `2px solid ${project.color}` }} />
    </motion.div>
  );
}

export default function ProjectsSection() {
  return (
    <section className="px-6 md:px-12 py-16">
      {/* Section header */}
      <motion.div
        className="flex items-center gap-4 mb-10"
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
      >
        <div className="flex flex-col gap-1">
          <div className="w-6 h-[2px] bg-cyber-blue" />
          <div className="w-10 h-[2px] bg-cyber-blue opacity-50" />
        </div>
        <div>
          <span className="font-pixel text-[8px] text-gray-600">03 /</span>
          <h2 className="font-pixel text-lg text-white mt-1">
            PRO<span className="text-cyber-blue">JECTS</span>
          </h2>
        </div>
      </motion.div>

      {/* Projects grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {PROJECTS.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </div>

      {/* Footer note */}
      <motion.div
        className="mt-8 text-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4 }}
      >
        <span className="font-pixel text-[7px] text-gray-700">
          {/* EDIT DI SINI — Teks footer kecil */}
          MORE PROJECTS ON GITHUB ▸ github.com/halosiber
        </span>
      </motion.div>
    </section>
  );
}
