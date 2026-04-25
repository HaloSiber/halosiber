'use client';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

// ===========================
// PIXEL ICON: WhatsApp
// ===========================
const IconWA = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="image-render-pixelated">
    <rect x="2" y="1" width="12" height="14" fill="currentColor" opacity="0.1"/>
    <rect x="1" y="3" width="14" height="10" fill="currentColor" opacity="0.1"/>
    <path d="M8 2C4.69 2 2 4.69 2 8C2 9.1 2.3 10.13 2.81 11L2 14L5.07 13.2C5.93 13.7 6.93 14 8 14C11.31 14 14 11.31 14 8C14 4.69 11.31 2 8 2ZM10.5 9.5C10.37 9.86 9.75 10.19 9.43 10.22C9.14 10.25 8.77 10.38 7.16 9.72C5.19 8.93 4 6.9 3.91 6.78C3.82 6.66 3.17 5.8 3.17 4.91C3.17 4.02 3.63 3.59 3.8 3.41C3.97 3.23 4.17 3.19 4.3 3.19C4.43 3.19 4.56 3.19 4.67 3.2C4.81 3.21 4.97 3.22 5.12 3.57C5.3 3.99 5.65 4.88 5.7 4.97C5.75 5.07 5.78 5.19 5.72 5.31C5.66 5.44 5.6 5.5 5.5 5.62C5.41 5.74 5.3 5.88 5.21 5.97C5.11 6.07 5.01 6.17 5.12 6.36C5.23 6.55 5.64 7.23 6.24 7.76C7.01 8.44 7.65 8.66 7.84 8.76C8.03 8.86 8.14 8.84 8.25 8.71C8.36 8.58 8.76 8.11 8.88 7.92C9 7.73 9.13 7.76 9.3 7.82C9.47 7.88 10.36 8.32 10.55 8.42C10.74 8.52 10.87 8.57 10.92 8.65C10.97 8.73 10.97 9.14 10.5 9.5Z" fill="currentColor"/>
  </svg>
);

// ===========================
// PIXEL ICON: TikTok
// ===========================
const IconTikTok = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="image-render-pixelated">
    <path d="M11 2C11 2 11.2 4 13 4V6C13 6 11.8 6 11 5.4V10C11 12.2 9.2 14 7 14C4.8 14 3 12.2 3 10C3 7.8 4.8 6 7 6C7.4 6 7.7 6.06 8 6.16V8.24C7.7 8.1 7.36 8 7 8C5.9 8 5 8.9 5 10C5 11.1 5.9 12 7 12C8.1 12 9 11.1 9 10V2H11Z" fill="currentColor"/>
  </svg>
);

// ===========================
// PIXEL ICON: GitHub
// ===========================
const IconGitHub = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M8 1C4.13 1 1 4.13 1 8C1 11.12 3.07 13.74 5.92 14.65C6.27 14.71 6.4 14.5 6.4 14.32C6.4 14.16 6.39 13.62 6.39 13.01C4.67 13.37 4.27 12.23 4.27 12.23C3.95 11.43 3.49 11.22 3.49 11.22C2.86 10.79 3.54 10.8 3.54 10.8C4.24 10.85 4.61 11.52 4.61 11.52C5.23 12.57 6.24 12.27 6.42 12.09C6.48 11.65 6.66 11.35 6.85 11.18C5.5 11.01 4.08 10.47 4.08 8.08C4.08 7.32 4.36 6.71 4.77 6.23C4.7 6.06 4.46 5.36 4.84 4.41C4.84 4.41 5.43 4.23 6.4 4.9C6.9 4.76 7.45 4.69 8 4.69C8.55 4.69 9.1 4.76 9.6 4.9C10.57 4.23 11.16 4.41 11.16 4.41C11.54 5.36 11.3 6.06 11.23 6.23C11.64 6.71 11.92 7.32 11.92 8.08C11.92 10.48 10.5 11.01 9.14 11.17C9.37 11.38 9.57 11.79 9.57 12.42C9.57 13.33 9.56 14.07 9.56 14.32C9.56 14.5 9.68 14.72 10.04 14.65C12.93 13.74 15 11.11 15 8C15 4.13 11.87 1 8 1Z" fill="currentColor"/>
  </svg>
);

// ===========================
// PIXEL ICON: Discord
// ===========================
const IconDiscord = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M12.18 3.37C11.29 2.97 10.33 2.68 9.34 2.52C9.21 2.76 9.07 3.09 8.97 3.35C7.91 3.2 6.86 3.2 5.82 3.35C5.72 3.09 5.57 2.76 5.44 2.52C4.44 2.68 3.48 2.97 2.59 3.37C0.79 6.06 0.3 8.68 0.55 11.27C1.73 12.15 2.88 12.68 4.01 13.03C4.3 12.63 4.56 12.2 4.78 11.75C4.35 11.59 3.93 11.38 3.55 11.13C3.65 11.06 3.74 10.99 3.83 10.92C6.08 11.97 8.55 11.97 10.77 10.92C10.86 10.99 10.95 11.06 11.05 11.13C10.66 11.38 10.24 11.59 9.81 11.75C10.03 12.2 10.28 12.63 10.58 13.03C11.72 12.68 12.87 12.15 14.05 11.27C14.35 8.26 13.55 5.66 12.18 3.37ZM5.35 9.67C4.68 9.67 4.13 9.05 4.13 8.3C4.13 7.55 4.67 6.93 5.35 6.93C6.03 6.93 6.59 7.55 6.57 8.3C6.57 9.05 6.03 9.67 5.35 9.67ZM10.25 9.67C9.58 9.67 9.03 9.05 9.03 8.3C9.03 7.55 9.57 6.93 10.25 6.93C10.93 6.93 11.49 7.55 11.47 8.3C11.47 9.05 10.93 9.67 10.25 9.67Z" fill="currentColor"/>
  </svg>
);

const stagger = {
  container: {
    hidden: {},
    show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
  },
  item: {
    hidden: { opacity: 0, y: 16 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
  },
};

export default function HeroSection() {
  const [lang, setLang] = useState('EN');
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);
  if (!mounted) return null;

  // ===========================
  // EDIT DI SINI — Konten Hero
  // ===========================
  const content = {
    EN: {
      role: '> Security Researcher',
      sub: 'Junior Cyber Security Engineer',
      desc: 'Exploring the digital frontier. Building tools. Breaking limits.',
      status: '[STATUS: ONLINE]',
    },
    ID: {
      role: '> Peneliti Keamanan',
      sub: 'Junior Cyber Security Engineer',
      desc: 'Menjelajahi batas digital. Membangun tools. Menembus limit.',
      status: '[STATUS: ONLINE]',
    },
  };

  const c = content[lang];

  // EDIT DI SINI — Link sosial media
  const SOCIAL_LINKS = {
    wa: 'https://wa.me/belum-ada',       // Ganti dengan nomor WA kamu
    tiktok: 'https://tiktok.com/@halosiber',    // Ganti dengan TikTok kamu
    github: 'https://github.com/halosiber',     // Ganti dengan GitHub kamu
    discord: 'https://discord.gg/belum-ada',   // Ganti dengan Discord kamu
  };

  return (
    <section className="relative min-h-screen flex flex-col px-6 md:px-12 pt-8 pb-0 overflow-hidden">
      {/* Background pixel grid */}
      <div className="absolute inset-0 pixel-grid-bg opacity-20 pointer-events-none" />

      {/* ── TOP NAV ── */}
      <motion.nav
        className="relative z-10 flex items-center justify-between mb-16"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        {/* Brand mark */}
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 bg-cyber-cyan" style={{ imageRendering: 'pixelated' }} />
          <span
            className="font-pixel text-sm text-cyber-cyan"
            style={{ textShadow: '0 0 10px #00FFFF' }}
          >
            HS
          </span>
        </div>

        {/* Language switcher - minimal pixel style */}
        <div className="flex items-center gap-1 border border-[#1a1a1a] p-1">
          {['EN', 'ID'].map((l) => (
            <button
              key={l}
              onClick={() => setLang(l)}
              className={`font-pixel text-[8px] px-3 py-2 transition-all duration-150 ${
                lang === l
                  ? 'bg-cyber-cyan text-black'
                  : 'text-gray-500 hover:text-cyber-cyan'
              }`}
            >
              {l}
            </button>
          ))}
        </div>
      </motion.nav>

      {/* ── HERO CONTENT ── */}
      <motion.div
        className="relative z-10 flex-1 flex flex-col justify-center max-w-3xl"
        variants={stagger.container}
        initial="hidden"
        animate="show"
      >
        {/* Status pill */}
        <motion.div variants={stagger.item} className="flex items-center gap-2 mb-6">
          <div className="w-2 h-2 bg-green-400 animate-pulse" />
          <span className="font-pixel text-[8px] text-green-400">{c.status}</span>
        </motion.div>

        {/* Brand name */}
        <motion.h1
          variants={stagger.item}
          className="font-pixel text-5xl md:text-7xl text-white mb-2 leading-tight"
          style={{ textShadow: '0 0 30px rgba(0,255,255,0.3)' }}
        >
          Halo
          <span className="text-cyber-cyan cyan-glow">Siber</span>
        </motion.h1>

        {/* Role */}
        <motion.div variants={stagger.item} className="font-vt text-3xl text-cyber-cyan mb-1 tracking-widest">
          {c.role}
        </motion.div>

        {/* Sub-role */}
        <motion.div variants={stagger.item} className="font-pixel text-[9px] text-gray-500 mb-8 tracking-wider">
          {c.sub}
        </motion.div>

        {/* Description */}
        <motion.p variants={stagger.item} className="font-pixel text-[9px] text-gray-400 mb-10 leading-loose max-w-md">
          {c.desc}
        </motion.p>

        {/* Social icon buttons */}
        <motion.div variants={stagger.item} className="flex items-center gap-3 flex-wrap">
          {/* WhatsApp */}
          <a
            href={SOCIAL_LINKS.wa}
            target="_blank"
            rel="noopener noreferrer"
            className="pixel-btn text-green-400 border-green-400"
            style={{ '--hover-color': '#4ade80' }}
            title="WhatsApp"
          >
            <IconWA />
            <span>WA</span>
          </a>

          {/* TikTok */}
          <a
            href={SOCIAL_LINKS.tiktok}
            target="_blank"
            rel="noopener noreferrer"
            className="pixel-btn text-pink-400 border-pink-400"
            title="TikTok"
          >
            <IconTikTok />
            <span>TT</span>
          </a>

          {/* GitHub */}
          <a
            href={SOCIAL_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="pixel-btn"
            title="GitHub"
          >
            <IconGitHub />
            <span>GH</span>
          </a>

          {/* Discord */}
          <a
            href={SOCIAL_LINKS.discord}
            target="_blank"
            rel="noopener noreferrer"
            className="pixel-btn text-indigo-400 border-indigo-400"
            title="Discord"
          >
            <IconDiscord />
            <span>DC</span>
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="relative z-10 flex flex-col items-center gap-2 pb-8 mt-16"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <span className="font-pixel text-[7px] text-gray-600">SCROLL</span>
        <div className="flex flex-col gap-1 items-center">
          <div className="w-[2px] h-6 bg-gradient-to-b from-cyber-cyan to-transparent" />
          <div className="w-2 h-2 border border-cyber-cyan rotate-45 animate-bounce" />
        </div>
      </motion.div>
    </section>
  );
}
