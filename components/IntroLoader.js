'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// ===========================
// INTRO LOADER — pixel boot screen
// ===========================
export default function IntroLoader({ onComplete }) {
  const [phase, setPhase] = useState('boot'); // boot | typing | done
  const [displayText, setDisplayText] = useState('');
  const [showTagline, setShowTagline] = useState(false);
  const [visible, setVisible] = useState(true);

  // EDIT DI SINI — teks yang diketik saat intro
  const BRAND_NAME = 'HaloSiber';
  const TAGLINE = '> Security Researcher';

  useEffect(() => {
    // Phase 1: boot delay
    const bootTimer = setTimeout(() => {
      setPhase('typing');
    }, 400);
    return () => clearTimeout(bootTimer);
  }, []);

  useEffect(() => {
    if (phase !== 'typing') return;
    let i = 0;
    const interval = setInterval(() => {
      setDisplayText(BRAND_NAME.slice(0, i + 1));
      i++;
      if (i >= BRAND_NAME.length) {
        clearInterval(interval);
        setTimeout(() => setShowTagline(true), 200);
        setTimeout(() => {
          setVisible(false);
          setTimeout(() => onComplete?.(), 600);
        }, 1400);
      }
    }, 90);
    return () => clearInterval(interval);
  }, [phase]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-black"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
        >
          {/* Pixel grid background */}
          <div className="absolute inset-0 pixel-grid-bg opacity-30" />

          {/* Corner decorations */}
          <div className="absolute top-6 left-6 text-cyber-cyan font-pixel text-[8px] opacity-40">
            SYS:BOOT
          </div>
          <div className="absolute top-6 right-6 text-cyber-cyan font-pixel text-[8px] opacity-40">
            v2.4.1
          </div>
          <div className="absolute bottom-6 left-6 text-cyber-cyan font-pixel text-[8px] opacity-40">
            [OK] LOADING MODULES
          </div>
          <div className="absolute bottom-6 right-6 text-cyber-cyan font-pixel text-[8px] opacity-40">
            ████████ 100%
          </div>

          {/* Main content */}
          <div className="relative flex flex-col items-center gap-6">
            {/* Pixel bracket decoration */}
            <div className="flex items-center gap-4 opacity-50">
              <div className="w-8 h-[2px] bg-cyber-cyan" />
              <span className="font-pixel text-cyber-cyan text-[8px]">INIT</span>
              <div className="w-8 h-[2px] bg-cyber-cyan" />
            </div>

            {/* Brand name with typing effect */}
            <div className="relative">
              <h1
                className="font-pixel text-4xl md:text-6xl text-white tracking-widest"
                style={{
                  textShadow: '0 0 20px #00FFFF, 0 0 40px rgba(0,255,255,0.5)',
                  letterSpacing: '0.15em',
                }}
              >
                {displayText}
                {phase === 'typing' && displayText.length < BRAND_NAME.length && (
                  <span className="text-cyber-cyan animate-blink">█</span>
                )}
              </h1>
            </div>

            {/* Tagline */}
            <motion.div
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: showTagline ? 1 : 0, y: showTagline ? 0 : 4 }}
              transition={{ duration: 0.3 }}
              className="font-vt text-2xl text-cyber-cyan tracking-widest"
            >
              {TAGLINE}
            </motion.div>

            {/* Progress bar */}
            <motion.div
              className="mt-4 w-48 h-[3px] bg-gray-900 overflow-hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <motion.div
                className="h-full bg-cyber-cyan"
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 2.0, ease: 'linear', delay: 0.2 }}
              />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
