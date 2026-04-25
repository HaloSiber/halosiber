'use client';
import { motion } from 'framer-motion';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="px-6 md:px-12 py-12 mt-8 border-t border-[#0d0d0d]">
      <motion.div
        className="flex flex-col md:flex-row items-center justify-between gap-4"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 bg-cyber-cyan" />
          <span className="font-pixel text-[8px] text-cyber-cyan">HaloSiber</span>
        </div>

        {/* Center */}
        <div className="font-pixel text-[7px] text-gray-700 text-center">
          {/* EDIT DI SINI — Footer text */}
          © {year} · SECURITY RESEARCHER · ALL RIGHTS RESERVED
        </div>

        {/* Right */}
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-green-500 animate-pulse" />
          <span className="font-pixel text-[7px] text-green-500">SYSTEMS ONLINE</span>
        </div>
      </motion.div>

      {/* Bottom pixel line */}
      <div className="mt-8 h-[2px] bg-gradient-to-r from-transparent via-[#111] to-transparent" />
      <div className="mt-1 flex justify-center">
        <span className="font-pixel text-[6px] text-gray-800">
          BUILT WITH NEXT.JS + R3F + PIXEL LOVE
        </span>
      </div>
    </footer>
  );
}
