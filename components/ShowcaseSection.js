'use client';
import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';
import SkillsSection from './SkillsSection';

// Dynamic import for 3D card (no SSR)
const InteractiveVoxelCard = dynamic(
  () => import('./InteractiveVoxelCard'),
  {
    ssr: false,
    loading: () => (
      <div className="flex flex-col items-center justify-center gap-4" style={{ width: 280, height: 420 }}>
        <div className="w-full h-full border border-[#1a1a1a] bg-[#080808] flex flex-col items-center justify-center gap-3">
          <div className="font-pixel text-[7px] text-gray-700">LOADING</div>
          <div className="flex gap-1">
            {[0,1,2,3].map(i => (
              <div
                key={i}
                className="w-2 h-2 bg-cyber-cyan"
                style={{
                  animation: `blink 1s ${i * 0.25}s ease-in-out infinite`,
                  opacity: 0.4,
                }}
              />
            ))}
          </div>
        </div>
      </div>
    ),
  }
);

export default function ShowcaseSection() {
  return (
    <section className="px-6 md:px-12 py-16">
      {/* Section header */}
      <motion.div
        className="flex items-center gap-4 mb-12"
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
      >
        <div className="flex flex-col gap-1">
          <div className="w-6 h-[2px] bg-cyber-cyan" />
          <div className="w-10 h-[2px] bg-cyber-cyan opacity-50" />
        </div>
        <div>
          <span className="font-pixel text-[8px] text-gray-600">01 /</span>
          <h2 className="font-pixel text-lg text-white mt-1">
            ID<span className="text-cyber-cyan">CARD</span>
            <span className="text-gray-600 ml-4">+</span>
            <span className="text-white ml-4">SKILL</span>
            <span className="text-cyber-cyan">_SET</span>
          </h2>
        </div>
      </motion.div>

      {/* Layout: Card left + Skills right */}
      <div className="flex flex-col xl:flex-row gap-12 items-start">
        {/* 3D Card */}
        <motion.div
          className="flex-shrink-0 flex flex-col items-center xl:items-start"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Label above card */}
          <div className="font-pixel text-[7px] text-gray-700 mb-4 tracking-widest">
            ◈ VOXEL ID CARD
          </div>
          <InteractiveVoxelCard />
        </motion.div>

        {/* Divider (desktop) */}
        <div className="hidden xl:flex flex-col items-center self-stretch gap-2 pt-8">
          <div className="w-[1px] flex-1 bg-gradient-to-b from-transparent via-[#1a1a1a] to-transparent" />
          <div className="w-2 h-2 border border-cyber-cyan rotate-45" />
          <div className="w-[1px] flex-1 bg-gradient-to-b from-transparent via-[#1a1a1a] to-transparent" />
        </div>

        {/* Skills */}
        <motion.div
          className="flex-1 min-w-0"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div className="font-pixel text-[7px] text-gray-700 mb-8 tracking-widest">
            ◈ CAPABILITIES
          </div>
          <SkillsSection />
        </motion.div>
      </div>
    </section>
  );
}
