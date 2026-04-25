'use client';
import { useRef, useState, useEffect, useCallback } from 'react';

// ===========================
// CHAIN LINK — satu mata rantai pixel
// ===========================
function ChainLink({ index }) {
  const isEven = index % 2 === 0;
  return (
    <div
      style={{
        width: isEven ? 14 : 10,
        height: 18,
        margin: '0 auto',
        position: 'relative',
        flexShrink: 0,
      }}
    >
      <div style={{
        position: 'absolute', inset: 0,
        border: '3px solid #777',
        borderRadius: isEven ? '35%' : '50%',
        background: 'linear-gradient(135deg, #bbb 0%, #555 45%, #999 100%)',
        boxShadow: '1px 1px 0 #222, -1px -1px 0 #444, inset 0 1px 0 rgba(255,255,255,0.25)',
        imageRendering: 'pixelated',
      }} />
      <div style={{
        position: 'absolute',
        top: '28%', left: '24%', right: '24%', bottom: '28%',
        background: '#111',
        borderRadius: isEven ? '25%' : '50%',
      }} />
    </div>
  );
}

// ===========================
// BADGE FRONT FACE
// ===========================
function BadgeFront() {
  return (
    <div style={{
      position: 'absolute', inset: 0,
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'space-between',
      padding: 16,
      backfaceVisibility: 'hidden',
      WebkitBackfaceVisibility: 'hidden',
    }}>
      {/* Top bar */}
      <div style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: 3 }}>
          {['#00FFFF', '#333', '#333'].map((c, i) => (
            <div key={i} style={{ width: 6, height: 6, background: c, imageRendering: 'pixelated' }} />
          ))}
        </div>
        <span style={{ fontFamily: '"Press Start 2P"', fontSize: 5, color: '#444', letterSpacing: 1 }}>ID·001</span>
      </div>

      {/* Center emblem */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
        {/* Hexagon emblem */}
        <div style={{ position: 'relative', width: 80, height: 80, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {/* Outer hex glow ring */}
          <div style={{
            position: 'absolute', inset: -4,
            clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
            background: 'rgba(0,255,255,0.08)',
            filter: 'blur(2px)',
          }} />
          {/* Main hex */}
          <div style={{
            width: 76, height: 76,
            clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
            background: 'linear-gradient(160deg, #001a1a 0%, #000d0d 100%)',
            border: 'none',
            position: 'absolute',
            boxShadow: '0 0 0 2px #00FFFF, 0 0 20px rgba(0,255,255,0.5), 0 0 40px rgba(0,255,255,0.15)',
          }} />
          {/* Inner hex border */}
          <div style={{
            width: 62, height: 62,
            clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
            border: '1px solid rgba(0,255,255,0.2)',
            position: 'absolute',
            background: 'transparent',
          }} />
          {/* HS Text */}
          <div style={{
            position: 'relative', zIndex: 2,
            fontFamily: '"Press Start 2P"', fontSize: 15,
            color: '#00FFFF',
            textShadow: '0 0 12px #00FFFF, 0 0 24px rgba(0,255,255,0.6)',
            letterSpacing: 2,
          }}>HS</div>
        </div>

        {/* Brand name */}
        <div style={{ textAlign: 'center' }}>
          <div style={{
            fontFamily: '"Press Start 2P"', fontSize: 10,
            color: '#fff', letterSpacing: 3, lineHeight: 2,
          }}>
            HALO
          </div>
          <div style={{
            fontFamily: '"Press Start 2P"', fontSize: 10,
            color: '#00FFFF', letterSpacing: 3,
            textShadow: '0 0 10px #00FFFF',
          }}>
            SIBER
          </div>
        </div>

        {/* Divider line */}
        <div style={{
          width: '100%', height: 1,
          background: 'linear-gradient(90deg, transparent, rgba(0,255,255,0.4), transparent)',
        }} />

        {/* Role */}
        <div style={{
          fontFamily: '"VT323"', fontSize: 18,
          color: '#00CCCC', letterSpacing: 4,
          textShadow: '0 0 8px rgba(0,255,255,0.4)',
        }}>
          SEC · RESEARCHER
        </div>
      </div>

      {/* Bottom pixel barcode strip */}
      <div style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div style={{ display: 'flex', gap: 1, alignItems: 'flex-end' }}>
          {[5,9,4,7,5,9,3,8,4,6,3,9,5,7,4].map((h, i) => (
            <div key={i} style={{
              width: 2, height: h,
              background: i % 3 === 0 ? '#00FFFF' : (i % 2 === 0 ? '#333' : '#222'),
            }} />
          ))}
        </div>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 4,
          fontFamily: '"Press Start 2P"', fontSize: 5, color: '#2a2a2a',
        }}>
          <div style={{ width: 5, height: 5, borderRadius: '50%', background: '#00FF44', boxShadow: '0 0 4px #00FF44' }} />
          ONLINE
        </div>
      </div>

      {/* Corner accents */}
      {[
        { top: 0, left: 0, borderTop: '2px solid #00FFFF', borderLeft: '2px solid #00FFFF' },
        { top: 0, right: 0, borderTop: '2px solid #00FFFF', borderRight: '2px solid #00FFFF' },
        { bottom: 0, left: 0, borderBottom: '2px solid #00FFFF', borderLeft: '2px solid #00FFFF' },
        { bottom: 0, right: 0, borderBottom: '2px solid #00FFFF', borderRight: '2px solid #00FFFF' },
      ].map((s, i) => (
        <div key={i} style={{ position: 'absolute', width: 14, height: 14, ...s }} />
      ))}

      {/* Scanline overlay */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: 'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,255,255,0.012) 3px, rgba(0,255,255,0.012) 4px)',
      }} />
    </div>
  );
}

// ===========================
// BADGE BACK FACE
// ===========================
function BadgeBack() {
  return (
    <div style={{
      position: 'absolute', inset: 0,
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      gap: 12, padding: 20,
      backfaceVisibility: 'hidden',
      WebkitBackfaceVisibility: 'hidden',
      transform: 'rotateY(180deg)',
    }}>
      {/* Corner accents - blue */}
      {[
        { top: 0, left: 0, borderTop: '2px solid #0080FF', borderLeft: '2px solid #0080FF' },
        { top: 0, right: 0, borderTop: '2px solid #0080FF', borderRight: '2px solid #0080FF' },
        { bottom: 0, left: 0, borderBottom: '2px solid #0080FF', borderLeft: '2px solid #0080FF' },
        { bottom: 0, right: 0, borderBottom: '2px solid #0080FF', borderRight: '2px solid #0080FF' },
      ].map((s, i) => (
        <div key={i} style={{ position: 'absolute', width: 14, height: 14, ...s }} />
      ))}

      <div style={{ fontFamily: '"Press Start 2P"', fontSize: 6, color: '#0080FF', letterSpacing: 2 }}>
        ◈ CONTACT
      </div>

      {/* EDIT DI SINI — Ganti div ini dengan:
          <img src="/images/qr-code.png" width={100} height={100} style={{imageRendering:'pixelated'}} />
      */}
      <div style={{
        width: 100, height: 100,
        background: '#fff',
        padding: 6,
        boxShadow: '0 0 0 2px #0080FF, 0 0 16px rgba(0,128,255,0.3)',
        position: 'relative',
      }}>
        {/* Pixel QR pattern */}
        <div style={{ width: '100%', height: '100%', display: 'grid', gridTemplateColumns: 'repeat(9,1fr)', gap: 0 }}>
          {[1,1,1,1,0,1,1,1,1, 1,0,0,1,0,1,0,0,1, 1,0,1,1,0,1,1,0,1,
            1,1,1,0,0,0,1,1,1, 0,0,0,0,1,0,0,0,0, 1,1,1,0,0,0,1,1,1,
            1,0,1,1,0,1,1,0,1, 1,0,0,1,0,1,0,0,1, 1,1,1,1,0,1,1,1,1,
          ].map((v, i) => (
            <div key={i} style={{ background: v ? '#000' : '#fff' }} />
          ))}
        </div>
        {/* Corner finder squares */}
        {[[2,2],[2,72],[72,2]].map(([t,l],i)=>(
          <div key={i} style={{position:'absolute',top:t,left:l,width:22,height:22,border:'3px solid #000',background:'#fff',boxSizing:'border-box'}}>
            <div style={{position:'absolute',inset:4,background:'#000'}} />
          </div>
        ))}
      </div>

      <div style={{ width: '100%', height: 1, background: 'linear-gradient(90deg, transparent, rgba(0,128,255,0.4), transparent)' }} />

      {/* EDIT DI SINI — teks kontak belakang kartu */}
      <div style={{ fontFamily: '"VT323"', fontSize: 17, color: '#888', textAlign: 'center', lineHeight: 1.7 }}>
        github.com/halosiber<br />
        discord.gg/halosiber
      </div>

      <div style={{ fontFamily: '"Press Start 2P"', fontSize: 5, color: '#2a2a2a', letterSpacing: 1 }}>
        SCAN TO CONNECT
      </div>
    </div>
  );
}

// ===========================
// MAIN — HANGING BADGE WITH PENDULUM PHYSICS
// ===========================
export default function InteractiveVoxelCard() {
  const assemblyRef = useRef(null);
  const shadowRef = useRef(null);
  const [flipped, setFlipped] = useState(false);
  const isDragging = useRef(false);

  const state = useRef({
    angle: 0,
    velocity: 0,
    dragStartX: 0,
    dragStartAngle: 0,
    lastVelocity: 0,
    raf: null,
  });

  const GRAVITY = 0.0045;
  const DAMPING = 0.87;
  const MAX_ANGLE = 0.68;

  // ── Physics tick ──
  const tick = useCallback(() => {
    const s = state.current;
    if (!isDragging.current) {
      s.velocity += -GRAVITY * s.angle;
      s.velocity *= DAMPING;
      s.angle += s.velocity;
      if (Math.abs(s.angle) < 0.0004 && Math.abs(s.velocity) < 0.0004) {
        s.angle = 0; s.velocity = 0;
      }
    }

    if (assemblyRef.current) {
      const deg = (s.angle * 180) / Math.PI;
      assemblyRef.current.style.transform = `rotate(${deg}deg)`;
      // Shadow skews opposite
      if (shadowRef.current) {
        const shadowDeg = deg * 0.4;
        shadowRef.current.style.transform = `skewX(${shadowDeg}deg) scaleY(0.3)`;
        shadowRef.current.style.opacity = String(0.15 - Math.abs(s.angle) * 0.05);
      }
    }
    s.raf = requestAnimationFrame(tick);
  }, []);

  useEffect(() => {
    state.current.raf = requestAnimationFrame(tick);
    // Gentle initial swing
    setTimeout(() => { state.current.velocity = 0.022; }, 700);
    return () => cancelAnimationFrame(state.current.raf);
  }, [tick]);

  // ── Drag ──
  const getX = (e) => e.touches ? e.touches[0].clientX : e.clientX;

  const onDown = useCallback((e) => {
    e.preventDefault();
    const s = state.current;
    isDragging.current = true;
    s.dragStartX = getX(e);
    s.dragStartAngle = s.angle;
    s.lastVelocity = 0;
  }, []);

  const onMove = useCallback((e) => {
    if (!isDragging.current) return;
    const s = state.current;
    const dx = getX(e) - s.dragStartX;
    const target = Math.max(-MAX_ANGLE, Math.min(MAX_ANGLE, s.dragStartAngle + dx * 0.006));
    s.lastVelocity = (target - s.angle) * 0.55;
    s.angle = target;
  }, []);

  const onUp = useCallback(() => {
    if (!isDragging.current) return;
    isDragging.current = false;
    state.current.velocity = state.current.lastVelocity;
  }, []);

  useEffect(() => {
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    window.addEventListener('touchmove', onMove, { passive: false });
    window.addEventListener('touchend', onUp);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
      window.removeEventListener('touchmove', onMove);
      window.removeEventListener('touchend', onUp);
    };
  }, [onMove, onUp]);

  const BADGE_W = 220;
  const BADGE_H = 280;
  const CHAIN_COUNT = 11;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', userSelect: 'none' }}>

      {/* Ceiling mount bolt */}
      <div style={{ zIndex: 10, position: 'relative' }}>
        <div style={{
          width: 28, height: 28, margin: '0 auto',
          background: 'linear-gradient(135deg, #ccc 0%, #555 50%, #aaa 100%)',
          border: '3px solid #2a2a2a',
          boxShadow: '2px 2px 0 #111, inset 0 1px 0 rgba(255,255,255,0.3)',
          imageRendering: 'pixelated',
          position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <div style={{ position: 'absolute', width: 12, height: 2, background: '#2a2a2a' }} />
          <div style={{ position: 'absolute', width: 2, height: 12, background: '#2a2a2a' }} />
          {/* Screw shine */}
          <div style={{ position: 'absolute', top: 3, left: 4, width: 4, height: 2, background: 'rgba(255,255,255,0.4)', borderRadius: 1 }} />
        </div>
        {/* Bolt shadow */}
        <div style={{ width: 20, height: 4, margin: '0 auto', background: 'radial-gradient(ellipse, rgba(0,0,0,0.5), transparent)', filter: 'blur(2px)' }} />
      </div>

      {/* Swinging assembly — pivot at top center */}
      <div
        ref={assemblyRef}
        style={{
          display: 'flex', flexDirection: 'column', alignItems: 'center',
          transformOrigin: 'top center',
          cursor: 'grab',
          willChange: 'transform',
        }}
        onMouseDown={onDown}
        onTouchStart={onDown}
      >
        {/* Chain */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1 }}>
          {Array.from({ length: CHAIN_COUNT }).map((_, i) => (
            <ChainLink key={i} index={i} />
          ))}
        </div>

        {/* Badge */}
        <div
          style={{
            width: BADGE_W, height: BADGE_H,
            position: 'relative',
            transformStyle: 'preserve-3d',
            transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
            transition: 'transform 0.75s cubic-bezier(0.23,1,0.32,1)',
            background: 'linear-gradient(160deg, #0c0c0c 0%, #050505 100%)',
            border: '2px solid #181818',
            boxShadow: `
              0 0 0 1px #0d0d0d,
              0 0 30px rgba(0,255,255,0.12),
              0 0 60px rgba(0,255,255,0.04),
              0 24px 80px rgba(0,0,0,0.9),
              inset 0 0 40px rgba(0,255,255,0.015)
            `,
            cursor: 'pointer',
          }}
          onClick={() => setFlipped(f => !f)}
        >
          <BadgeFront />
          <BadgeBack />
        </div>

        {/* Cast shadow on floor */}
        <div
          ref={shadowRef}
          style={{
            width: BADGE_W * 0.8, height: 20,
            marginTop: 12,
            background: 'radial-gradient(ellipse, rgba(0,255,255,0.12) 0%, transparent 70%)',
            filter: 'blur(6px)',
            transition: 'none',
            willChange: 'transform, opacity',
          }}
        />
      </div>

      {/* Hint text */}
      <div style={{
        marginTop: 20,
        fontFamily: '"Press Start 2P"', fontSize: 6,
        color: '#2a2a2a', textAlign: 'center', lineHeight: 2.2,
        letterSpacing: 1,
      }}>
        DRAG TO SWING · CLICK TO FLIP
      </div>
    </div>
  );
}
