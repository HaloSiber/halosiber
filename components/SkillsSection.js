'use client';
import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

// ===========================
// PIXEL SKILL ICONS (SVG)
// ===========================
const IconPython = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" style={{ imageRendering: 'pixelated' }}>
    <rect x="10" y="2" width="12" height="4" fill="#4A90D9"/>
    <rect x="8" y="6" width="16" height="8" fill="#4A90D9"/>
    <rect x="8" y="14" width="6" height="2" fill="#4A90D9"/>
    <rect x="10" y="4" width="2" height="2" fill="white" opacity="0.6"/>
    <rect x="18" y="18" width="6" height="2" fill="#FFD43B"/>
    <rect x="8" y="18" width="16" height="8" fill="#FFD43B"/>
    <rect x="10" y="26" width="12" height="4" fill="#FFD43B"/>
    <rect x="20" y="26" width="2" height="2" fill="white" opacity="0.6"/>
  </svg>
);

const IconJava = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" style={{ imageRendering: 'pixelated' }}>
    <rect x="12" y="2" width="4" height="10" fill="#E76F00"/>
    <rect x="10" y="8" width="8" height="4" fill="#E76F00"/>
    <rect x="8" y="12" width="12" height="2" fill="#E76F00"/>
    <rect x="10" y="16" width="12" height="10" fill="#5382A1"/>
    <rect x="8" y="20" width="16" height="4" fill="#5382A1"/>
    <rect x="10" y="26" width="12" height="4" fill="#5382A1"/>
    <rect x="12" y="24" width="8" height="2" fill="#5382A1"/>
  </svg>
);

const IconBlender = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" style={{ imageRendering: 'pixelated' }}>
    <rect x="14" y="2" width="4" height="4" fill="#EA7600"/>
    <rect x="10" y="6" width="12" height="4" fill="#EA7600"/>
    <rect x="8" y="10" width="16" height="4" fill="#EA7600"/>
    <rect x="4" y="14" width="20" height="6" fill="#265787"/>
    <rect x="6" y="20" width="16" height="6" fill="#265787"/>
    <rect x="10" y="26" width="8" height="4" fill="#265787"/>
    <rect x="20" y="16" width="8" height="4" fill="#EA7600" opacity="0.6"/>
    <rect x="14" y="14" width="4" height="4" fill="white" opacity="0.4"/>
  </svg>
);

const IconNetwork = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" style={{ imageRendering: 'pixelated' }}>
    <rect x="8" y="1" width="4" height="4" fill="currentColor"/>
    <rect x="1" y="14" width="4" height="4" fill="currentColor"/>
    <rect x="15" y="14" width="4" height="4" fill="currentColor"/>
    <rect x="9" y="5" width="2" height="4" fill="currentColor" opacity="0.5"/>
    <rect x="5" y="10" width="4" height="2" fill="currentColor" opacity="0.5"/>
    <rect x="11" y="10" width="4" height="2" fill="currentColor" opacity="0.5"/>
    <rect x="3" y="11" width="2" height="4" fill="currentColor" opacity="0.5"/>
    <rect x="15" y="11" width="2" height="4" fill="currentColor" opacity="0.5"/>
    <rect x="9" y="9" width="2" height="2" fill="currentColor"/>
  </svg>
);

// ===========================
// EDIT DI SINI — Skills data
// Tambah/hapus skill di sini
// ===========================
const SKILLS = [
  {
    id: 1,
    icon: <IconPython />,
    name: 'Python',
    sub: 'Network Security',
    level: 80,
    color: '#4A90D9',
    tags: ['Scripting', 'Automation', 'Pentest'],
  },
  {
    id: 2,
    icon: <IconJava />,
    name: 'Java',
    sub: 'Discord Bot',
    level: 65,
    color: '#E76F00',
    tags: ['JDA', 'Bot Dev', 'OOP'],
  },
  {
    id: 3,
    icon: <IconBlender />,
    name: 'Blender',
    sub: '3D Modeling',
    level: 70,
    color: '#EA7600',
    tags: ['Voxel', 'Animation', 'Render'],
  },
  {
    id: 4,
    icon: <IconNetwork />,
    name: 'Net-Sec',
    sub: 'Network Analysis',
    level: 75,
    color: '#00FFFF',
    tags: ['Wireshark', 'Nmap', 'OSINT'],
  },
];

// ===========================
// PIXEL BAR PROGRESS
// ===========================
function PixelBar({ value, color }) {
  const [width, setWidth] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setTimeout(() => setWidth(value), 200);
      }
    }, { threshold: 0.3 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [value]);

  const blocks = 10;
  const filled = Math.round((width / 100) * blocks);

  return (
    <div ref={ref} className="flex gap-[3px] items-center">
      {Array.from({ length: blocks }).map((_, i) => (
        <div
          key={i}
          className="w-4 h-3 transition-all duration-300"
          style={{
            background: i < filled ? color : '#1a1a1a',
            boxShadow: i < filled ? `0 0 4px ${color}80` : 'none',
            transitionDelay: `${i * 50}ms`,
          }}
        />
      ))}
      <span className="font-pixel text-[7px] text-gray-600 ml-2">{value}%</span>
    </div>
  );
}

// ===========================
// SINGLE SKILL CARD
// ===========================
function SkillCard({ skill, index }) {
  return (
    <motion.div
      className="skill-card p-5 relative overflow-hidden"
      style={{ background: '#080808' }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
    >
      {/* Top row */}
      <div className="flex items-start justify-between mb-4">
        <div
          className="p-2"
          style={{ background: `${skill.color}15`, border: `1px solid ${skill.color}30` }}
        >
          {skill.icon}
        </div>
        <div
          className="w-2 h-2"
          style={{ background: skill.color, boxShadow: `0 0 6px ${skill.color}` }}
        />
      </div>

      {/* Name */}
      <div className="font-pixel text-[10px] text-white mb-1">{skill.name}</div>
      <div className="font-vt text-xl mb-4" style={{ color: skill.color }}>{skill.sub}</div>

      {/* Progress */}
      <PixelBar value={skill.level} color={skill.color} />

      {/* Tags */}
      <div className="flex flex-wrap gap-1 mt-4">
        {skill.tags.map((tag) => (
          <span
            key={tag}
            className="font-pixel text-[6px] px-2 py-1"
            style={{ border: `1px solid ${skill.color}30`, color: skill.color, opacity: 0.7 }}
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Corner accent */}
      <div
        className="absolute bottom-0 right-0 w-8 h-8"
        style={{
          background: `linear-gradient(225deg, ${skill.color}20, transparent)`,
        }}
      />
    </motion.div>
  );
}

export default function SkillsSection() {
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
          <div className="w-6 h-[2px] bg-cyber-cyan" />
          <div className="w-10 h-[2px] bg-cyber-cyan opacity-50" />
        </div>
        <div>
          <span className="font-pixel text-[8px] text-gray-600">02 /</span>
          <h2 className="font-pixel text-lg text-white mt-1">
            SKILL<span className="text-cyber-cyan">_SET</span>
          </h2>
        </div>
      </motion.div>

      {/* Skills grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {SKILLS.map((skill, i) => (
          <SkillCard key={skill.id} skill={skill} index={i} />
        ))}
      </div>
    </section>
  );
}
