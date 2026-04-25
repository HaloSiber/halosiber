'use client';
import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import Head from 'next/head';
import HeroSection from '../components/HeroSection';
import ShowcaseSection from '../components/ShowcaseSection';
import ProjectsSection from '../components/ProjectsSection';
import Footer from '../components/Footer';

// Dynamic import for IntroLoader (client only)
const IntroLoader = dynamic(() => import('../components/IntroLoader'), { ssr: false });

export default function Home() {
  const [introDone, setIntrosDone] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <>
      <Head>
        {/* EDIT DI SINI — Page title */}
        <title>HaloSiber — Security Researcher</title>
      </Head>

      {/* Intro boot screen */}
      {mounted && !introDone && (
        <IntroLoader onComplete={() => setIntrosDone(true)} />
      )}

      {/* Main site — visible after intro */}
      <div
        className={`scanlines transition-opacity duration-700 ${
          introDone ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ background: '#000000', minHeight: '100vh' }}
      >
        {/* ── SECTION 1: Hero ── */}
        <HeroSection />

        {/* Divider */}
        <div className="mx-6 md:mx-12 h-[1px] bg-gradient-to-r from-transparent via-[#111111] to-transparent" />

        {/* ── SECTION 2: 3D Card + Skills ── */}
        <ShowcaseSection />

        {/* Divider */}
        <div className="mx-6 md:mx-12 h-[1px] bg-gradient-to-r from-transparent via-[#111111] to-transparent" />

        {/* ── SECTION 3: Projects ── */}
        <ProjectsSection />

        {/* Divider */}
        <div className="mx-6 md:mx-12 h-[1px] bg-gradient-to-r from-transparent via-[#111111] to-transparent" />

        {/* ── FOOTER ── */}
        <Footer />
      </div>
    </>
  );
}
