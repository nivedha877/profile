import React, { useState, useRef } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';

const HeroArtwork = () => {
  const [hasCustomArtwork, setHasCustomArtwork] = useState(true);
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, 60]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 90, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 90, damping: 20 });

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 18;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 14;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ y: parallaxY }}
      initial={{ opacity: 0, scale: 0.94, y: 24 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      className="relative w-full max-w-2xl mx-auto"
    >
      {/* Magical outer aura */}
      <div
        className="absolute -inset-6 rounded-[2.5rem] opacity-75 blur-2xl pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 30% 25%, rgba(142, 197, 232, 0.38), rgba(185, 167, 232, 0.24) 45%, rgba(168, 207, 168, 0.16) 80%)',
        }}
      />

      {/* Storybook illustrated frame */}
      <motion.div
        style={{ x: smoothX, y: smoothY }}
        className="relative rounded-[2rem] overflow-hidden border border-sky/30 bg-twilight/80 shadow-[0_30px_80px_-15px_rgba(8,14,26,0.85)]"
      >
        {/* Warm sunlight beam overlay */}
        <div
          className="absolute inset-0 pointer-events-none z-20 mix-blend-screen opacity-50 animate-sunbeam"
          style={{
            background:
              'linear-gradient(125deg, rgba(255, 243, 223, 0.28) 0%, rgba(243, 189, 165, 0.1) 36%, transparent 68%)',
          }}
        />

        {/* Animated drifting foreground clouds */}
        <motion.svg
          className="absolute top-3 left-[-10%] w-48 opacity-45 pointer-events-none z-20"
          viewBox="0 0 220 70"
          fill="none"
          animate={{ x: [0, 42, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path
            d="M25 56H188C202 56 213 46 213 34C213 23 204 14 192 13C184 5 172 1 159 1C141 1 125 11 119 26C113 23 106 21 98 21C79 21 63 34 61 50C56 48 49 47 43 47C30 47 20 51 25 56Z"
            fill="#FFF3DF"
            fillOpacity="0.65"
          />
        </motion.svg>

        <motion.svg
          className="absolute top-12 right-[-6%] w-40 opacity-35 pointer-events-none z-20"
          viewBox="0 0 220 70"
          fill="none"
          animate={{ x: [0, -34, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path
            d="M20 55H190C203 55 212 45 212 34C212 24 203 16 192 15C184 6 172 2 158 2C140 2 124 12 118 26C112 23 104 22 97 22C78 22 62 35 60 51L20 55Z"
            fill="#8EC5E8"
            fillOpacity="0.55"
          />
        </motion.svg>

        {/* Floating glowing particles inside artwork */}
        {[
          { top: '22%', left: '24%', delay: 0.2, color: '#FFF3DF' },
          { top: '40%', left: '72%', delay: 1.1, color: '#A8CFA8' },
          { top: '64%', left: '36%', delay: 1.9, color: '#F3BDA5' },
          { top: '74%', left: '80%', delay: 0.7, color: '#8EC5E8' },
        ].map((p, idx) => (
          <motion.span
            key={idx}
            className="absolute w-2 h-2 rounded-full z-20 pointer-events-none"
            style={{
              top: p.top,
              left: p.left,
              backgroundColor: p.color,
              boxShadow: `0 0 12px 3px ${p.color}`,
            }}
            animate={{
              y: [0, -16, 0],
              opacity: [0.3, 1, 0.3],
              scale: [0.8, 1.3, 0.8],
            }}
            transition={{
              duration: 4.5 + idx * 0.6,
              repeat: Infinity,
              delay: p.delay,
              ease: 'easeInOut',
            }}
          />
        ))}

        {/* Personal Artwork Image (or Ghibli-inspired SVG landscape fallback) */}
        {hasCustomArtwork ? (
          <div className="relative aspect-[4/3] w-full bg-midnight">
            <img
              src="/artwork/hero.png"
              alt="Personal anime-inspired artwork by Nivedha S"
              onError={() => setHasCustomArtwork(false)}
              className="w-full h-full object-cover select-none"
            />
          </div>
        ) : (
          <div className="relative aspect-[4/3] w-full">
            <svg
              viewBox="0 0 800 600"
              className="w-full h-full block"
              xmlns="http://www.w3.org/2000/svg"
              role="img"
              aria-label="Dreamy anime-inspired illustrated landscape"
            >
              <defs>
                <linearGradient id="ghibliSky" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#17243A" />
                  <stop offset="35%" stopColor="#263B55" />
                  <stop offset="68%" stopColor="#8EC5E8" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#F3BDA5" stopOpacity="0.9" />
                </linearGradient>
                <radialGradient id="warmSun" cx="72%" cy="32%" r="34%">
                  <stop offset="0%" stopColor="#FFF3DF" stopOpacity="0.95" />
                  <stop offset="38%" stopColor="#F3BDA5" stopOpacity="0.55" />
                  <stop offset="100%" stopColor="#F3BDA5" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="farHill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#9273D6" stopOpacity="0.65" />
                  <stop offset="100%" stopColor="#263B55" />
                </linearGradient>
                <linearGradient id="midHill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#496D59" />
                  <stop offset="100%" stopColor="#263B55" />
                </linearGradient>
                <linearGradient id="meadow" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#A8CFA8" />
                  <stop offset="55%" stopColor="#496D59" />
                  <stop offset="100%" stopColor="#17243A" />
                </linearGradient>
              </defs>

              {/* Twilight-to-peach watercolor sky */}
              <rect width="800" height="600" fill="url(#ghibliSky)" />
              <rect width="800" height="600" fill="url(#warmSun)" />

              {/* Twinkling stars in upper twilight sky */}
              <circle cx="115" cy="78" r="2" fill="#FFF3DF" opacity="0.85" />
              <circle cx="235" cy="52" r="1.5" fill="#B9A7E8" opacity="0.8" />
              <circle cx="380" cy="92" r="2.2" fill="#FFF3DF" opacity="0.7" />
              <circle cx="515" cy="64" r="1.8" fill="#8EC5E8" opacity="0.85" />
              <circle cx="670" cy="88" r="1.6" fill="#FFF3DF" opacity="0.75" />

              {/* Soft distant clouds */}
              <path
                d="M80 210 C120 175, 195 170, 235 198 C265 182, 320 188, 340 212 L80 212 Z"
                fill="#FFF3DF"
                opacity="0.45"
              />
              <path
                d="M440 165 C485 130, 565 128, 608 158 C645 144, 695 154, 718 175 L440 175 Z"
                fill="#FFF3DF"
                opacity="0.52"
              />

              {/* Distant lavender mountains */}
              <path
                d="M0 370 Q170 265 360 335 T720 295 L800 320 L800 600 L0 600 Z"
                fill="url(#farHill)"
              />

              {/* Midground forest hills */}
              <path
                d="M0 420 Q220 335 450 395 T800 360 L800 600 L0 600 Z"
                fill="url(#midHill)"
              />

              {/* Cozy sunlit hilltop cottage silhouette */}
              <g transform="translate(540, 325)">
                <rect x="12" y="22" width="54" height="36" rx="3" fill="#263B55" />
                <polygon points="4,24 39,2 74,24" fill="#9273D6" />
                <rect x="28" y="34" width="14" height="14" rx="2" fill="#FFF3DF" />
                <rect x="52" y="6" width="8" height="14" fill="#263B55" />
                <circle cx="58" cy="-4" r="5" fill="#FFF3DF" opacity="0.45" />
                <circle cx="64" cy="-14" r="7" fill="#FFF3DF" opacity="0.3" />
              </g>

              {/* Foreground lush green meadow */}
              <path
                d="M0 465 Q240 415 480 465 T800 445 L800 600 L0 600 Z"
                fill="url(#meadow)"
              />

              {/* Stylized tree on the left */}
              <g transform="translate(65, 290)">
                <path d="M52 175 Q58 120 48 80" stroke="#17243A" strokeWidth="14" strokeLinecap="round" fill="none" />
                <circle cx="48" cy="68" r="52" fill="#496D59" />
                <circle cx="20" cy="85" r="36" fill="#A8CFA8" opacity="0.85" />
                <circle cx="76" cy="82" r="38" fill="#496D59" />
                <circle cx="50" cy="46" r="34" fill="#A8CFA8" opacity="0.7" />
              </g>

              {/* Wildflowers & glowing lanterns in meadow */}
              <circle cx="195" cy="512" r="4" fill="#FFF3DF" />
              <circle cx="215" cy="524" r="3" fill="#F3BDA5" />
              <circle cx="242" cy="505" r="3.5" fill="#B9A7E8" />
              <circle cx="385" cy="530" r="4" fill="#FFF3DF" />
              <circle cx="410" cy="518" r="3" fill="#F3BDA5" />
              <circle cx="640" cy="512" r="4.5" fill="#FFF3DF" />
              <circle cx="668" cy="525" r="3" fill="#8EC5E8" />
            </svg>
          </div>
        )}

        {/* Subtle bottom caption bar inside frame */}
        <div className="relative z-20 flex items-center justify-between px-5 py-3 bg-midnight/80 backdrop-blur-md border-t border-sky/15 text-xs sm:text-sm text-cream/90">
          <span className="flex items-center gap-2 font-medium">
            <span className="w-2 h-2 rounded-full bg-mint animate-pulse" />
            Hand-Painted World · Interactive Portfolio
          </span>
          <span className="text-sky/80 font-mono text-xs">
            {hasCustomArtwork ? 'Original Artwork' : 'Illustrated Scene'}
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default HeroArtwork;
