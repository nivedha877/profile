import React, { useRef, useState, useEffect, useCallback } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
} from 'framer-motion';

const FOREGROUND_PETALS = [
  { id: 1, top: '20%', left: '46%', delay: 0.2, duration: 10, color: '#E8A8C8', size: 16 },
  { id: 2, top: '44%', left: '14%', delay: 1.8, duration: 12, color: '#A99AE8', size: 14 },
  { id: 3, top: '68%', left: '42%', delay: 3.1, duration: 11, color: '#E8A8C8', size: 15 },
];

const SUBTLE_PARTICLES = [
  { id: 1, top: '18%', left: '54%', size: 4, delay: 0.2, color: '#8DB9D8' },
  { id: 2, top: '32%', left: '86%', size: 3.5, delay: 1.4, color: '#A99AE8' },
  { id: 3, top: '58%', left: '62%', size: 4, delay: 2.3, color: '#E9E2D8' },
  { id: 4, top: '74%', left: '88%', size: 3.5, delay: 0.9, color: '#8DB9D8' },
  { id: 5, top: '28%', left: '12%', size: 3, delay: 1.1, color: '#E9E2D8' },
];

const REVEAL_STREAM_PARTICLES = [
  { id: 1, startTop: '62%', startLeft: '-14%', dx: 110, dy: -36, size: 5, delay: 0.0, color: '#8DB9D8' },
  { id: 2, startTop: '54%', startLeft: '-10%', dx: 135, dy: -22, size: 4, delay: 0.08, color: '#A99AE8' },
  { id: 3, startTop: '68%', startLeft: '-8%', dx: 120, dy: -48, size: 6, delay: 0.14, color: '#E9E2D8' },
  { id: 4, startTop: '48%', startLeft: '-16%', dx: 150, dy: -16, size: 4.5, delay: 0.2, color: '#8DB9D8' },
  { id: 5, startTop: '58%', startLeft: '-6%', dx: 165, dy: -38, size: 5, delay: 0.26, color: '#A99AE8' },
  { id: 6, startTop: '42%', startLeft: '-12%', dx: 140, dy: -12, size: 3.5, delay: 0.32, color: '#8DB9D8' },
  { id: 7, startTop: '72%', startLeft: '-12%', dx: 145, dy: -56, size: 4, delay: 0.38, color: '#A99AE8' },
];

const Hero = () => {
  const heroRef = useRef(null);
  const lastBlinkRef = useRef(0);
  const blinkTimeoutRef = useRef(null);

  const [isBlinking, setIsBlinking] = useState(false);
  const [isPortraitActive, setIsPortraitActive] = useState(false);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Scroll parallax
  const bgScrollY = useTransform(scrollYProgress, [0, 1], ['0%', '8%']);
  const portraitScrollY = useTransform(scrollYProgress, [0, 1], ['0%', '4%']);

  // Normalized mouse coordinates (-0.5 to 0.5)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 75, damping: 22, mass: 0.6 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  // Layer 1 (Deep sky): subtle opposite drift
  const skyX = useTransform(smoothX, [-0.5, 0.5], [10, -10]);
  const skyY = useTransform(smoothY, [-0.5, 0.5], [8, -8]);

  // Layer 2 (2.5D Portrait pop-out): gentle 3D tilt + forward parallax
  const portraitX = useTransform(smoothX, [-0.5, 0.5], [-14, 14]);
  const portraitY = useTransform(smoothY, [-0.5, 0.5], [-10, 10]);
  const portraitRotateY = useTransform(smoothX, [-0.5, 0.5], [-3.2, 3.2]);
  const portraitRotateX = useTransform(smoothY, [-0.5, 0.5], [2.4, -2.4]);

  // Layer 3 (Foreground clouds & petals): stronger parallax
  const fgX = useTransform(smoothX, [-0.5, 0.5], [-24, 24]);
  const fgY = useTransform(smoothY, [-0.5, 0.5], [-16, 16]);

  // Subtle cinematic light shift
  const lightX = useTransform(smoothX, [-0.5, 0.5], ['22%', '36%']);
  const lightY = useTransform(smoothY, [-0.5, 0.5], ['26%', '40%']);

  const triggerBlink = useCallback((cooldownMs = 2600) => {
    const now = Date.now();
    if (now - lastBlinkRef.current < cooldownMs) return;
    lastBlinkRef.current = now;
    setIsBlinking(true);

    if (blinkTimeoutRef.current) clearTimeout(blinkTimeoutRef.current);
    blinkTimeoutRef.current = setTimeout(() => {
      setIsBlinking(false);
    }, 150);
  }, []);

  // Occasional automatic blinking (supports mobile & idle desktop)
  useEffect(() => {
    let timerId;
    const scheduleNextBlink = () => {
      const delay = 4400 + Math.random() * 3200;
      timerId = setTimeout(() => {
        triggerBlink(2000);
        scheduleNextBlink();
      }, delay);
    };

    scheduleNextBlink();
    return () => {
      clearTimeout(timerId);
      if (blinkTimeoutRef.current) clearTimeout(blinkTimeoutRef.current);
    };
  }, [triggerBlink]);

  const handleMouseMove = (e) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const rx = (e.clientX - rect.left) / rect.width;
    const ry = (e.clientY - rect.top) / rect.height;

    mouseX.set(rx - 0.5);
    mouseY.set(ry - 0.5);

    const nearEyes = rx >= 0.18 && rx <= 0.45 && ry >= 0.18 && ry <= 0.48;
    if (nearEyes) {
      triggerBlink(2800);
    }
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const handlePortraitPointerEnter = (e) => {
    if (e.pointerType === 'mouse') {
      setIsPortraitActive(true);
      triggerBlink(600);
    }
  };

  const handlePortraitPointerLeave = (e) => {
    if (e.pointerType === 'mouse') {
      setIsPortraitActive(false);
    }
  };

  const handlePortraitClick = () => {
    setIsPortraitActive((prev) => !prev);
    triggerBlink(500);
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: '1200px' }}
      className="relative min-h-screen flex items-center pt-28 pb-16 md:pt-32 md:pb-20 overflow-hidden z-10 bg-midnight"
    >
      {/* LAYER 1: Deep Sky & Environment Background */}
      <motion.div
        style={{ x: skyX, y: skyY, translateY: bgScrollY }}
        initial={{ opacity: 0, scale: 1.06 }}
        animate={{ opacity: 1, scale: 1.03 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 z-0 pointer-events-none will-change-transform"
      >
        <img
          src={`${process.env.PUBLIC_URL}/images/portfolio-hero.png`}
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover object-[28%_18%] md:object-left select-none brightness-95"
        />
      </motion.div>

      {/* LAYER 2: 2.5D Pop-Out Portrait Plane + Eyelid Blink Layer */}
      <motion.div
        style={{
          x: portraitX,
          y: portraitY,
          translateY: portraitScrollY,
          rotateX: portraitRotateX,
          rotateY: portraitRotateY,
          transformStyle: 'preserve-3d',
        }}
        initial={{ opacity: 0, scale: 1.02 }}
        animate={{
          opacity: 1,
          scale: isPortraitActive ? 1.05 : 1.035,
        }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 z-[2] pointer-events-none will-change-transform"
      >
        {/* Soft realistic depth shadow behind the left portrait */}
        <div
          className="hidden md:block absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 30% 56% at 29% 54%, rgba(10, 12, 20, 0.55) 0%, rgba(10, 12, 20, 0.22) 55%, transparent 80%)',
            transform: 'translate3d(14px, 16px, -20px)',
            filter: 'blur(22px)',
          }}
        />

        {/* Subtle glowing aura around portrait on hover / tap */}
        <motion.div
          aria-hidden="true"
          animate={{ opacity: isPortraitActive ? 0.85 : 0.18 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 36% 62% at 29% 50%, rgba(169, 154, 232, 0.34) 0%, rgba(141, 185, 216, 0.18) 52%, transparent 78%)',
            filter: 'blur(28px)',
          }}
        />

        {/* Open-eyes portrait layer */}
        <img
          src={`${process.env.PUBLIC_URL}/images/portfolio-hero.png`}
          alt="Nivedha — Ghibli-inspired 2.5D portrait"
          className="w-full h-full object-cover object-[28%_18%] md:object-left select-none"
          style={{
            WebkitMaskImage:
              'radial-gradient(ellipse 40% 72% at 29% 52%, #000 50%, rgba(0,0,0,0.65) 68%, transparent 88%)',
            maskImage:
              'radial-gradient(ellipse 40% 72% at 29% 52%, #000 50%, rgba(0,0,0,0.65) 68%, transparent 88%)',
          }}
        />

        {/* Closed-eyelid blink layer */}
        <motion.img
          src={`${process.env.PUBLIC_URL}/images/portfolio-hero-blink.png`}
          alt=""
          aria-hidden="true"
          initial={false}
          animate={{ opacity: isBlinking ? 1 : 0 }}
          transition={{ duration: isBlinking ? 0.065 : 0.095, ease: 'easeInOut' }}
          className="absolute inset-0 w-full h-full object-cover object-[28%_18%] md:object-left select-none"
          style={{
            WebkitMaskImage:
              'radial-gradient(ellipse 40% 72% at 29% 52%, #000 50%, rgba(0,0,0,0.65) 68%, transparent 88%)',
            maskImage:
              'radial-gradient(ellipse 40% 72% at 29% 52%, #000 50%, rgba(0,0,0,0.65) 68%, transparent 88%)',
          }}
        />
      </motion.div>

      {/* LAYER 2.5: Soft Cinematic Key & Rim Lighting */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 z-[3] pointer-events-none mix-blend-soft-light opacity-55"
        style={{
          background: useTransform(
            [lightX, lightY],
            ([lx, ly]) =>
              `radial-gradient(circle 420px at ${lx} ${ly}, rgba(233, 226, 216, 0.45) 0%, rgba(169, 154, 232, 0.18) 45%, transparent 75%)`
          ),
        }}
      />

      {/* Readability Gradient Overlays */}
      <div className="absolute inset-0 z-[4] pointer-events-none">
        <div
          className="hidden lg:block absolute inset-0 transition-opacity duration-500"
          style={{
            opacity: isPortraitActive ? 1 : 0.45,
            background:
              'linear-gradient(90deg, rgba(23,25,35,0.02) 0%, rgba(23,25,35,0.05) 40%, rgba(23,25,35,0.68) 56%, rgba(23,25,35,0.88) 100%)',
          }}
        />
        <div
          className="lg:hidden absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(23,25,35,0.08) 0%, rgba(23,25,35,0.28) 52%, rgba(23,25,35,0.82) 82%, rgba(23,25,35,0.96) 100%)',
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-28"
          style={{
            background: 'linear-gradient(to top, #171923 0%, transparent 100%)',
          }}
        />
      </div>

      {/* LAYER 3: Foreground Parallax Clouds, Petals & Particles */}
      <motion.div
        style={{ x: fgX, y: fgY }}
        className="absolute inset-0 pointer-events-none z-10 overflow-hidden will-change-transform"
        aria-hidden="true"
      >
        <motion.svg
          className="absolute top-24 right-[6%] w-56 opacity-15"
          viewBox="0 0 220 70"
          fill="none"
          animate={{ x: [0, -28, 0] }}
          transition={{ duration: 28, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path
            d="M25 56H188C202 56 213 46 213 34C213 23 204 14 192 13C184 5 172 1 159 1C141 1 125 11 119 26C113 23 106 21 98 21C79 21 63 34 61 50C56 48 49 47 43 47C30 47 20 51 25 56Z"
            fill="#E9E2D8"
          />
        </motion.svg>

        {SUBTLE_PARTICLES.map((particle) => (
          <motion.span
            key={particle.id}
            className="absolute rounded-full"
            style={{
              top: particle.top,
              left: particle.left,
              width: particle.size,
              height: particle.size,
              backgroundColor: particle.color,
            }}
            animate={{
              y: [0, -14, 0],
              opacity: [0.25, 0.75, 0.25],
            }}
            transition={{
              duration: 5.2,
              repeat: Infinity,
              delay: particle.delay,
              ease: 'easeInOut',
            }}
          />
        ))}

        {FOREGROUND_PETALS.map((petal) => (
          <motion.svg
            key={petal.id}
            className="absolute opacity-60"
            style={{
              top: petal.top,
              left: petal.left,
              width: petal.size,
              height: petal.size,
            }}
            viewBox="0 0 24 24"
            fill="none"
            animate={{
              y: [0, -18, 8, 0],
              x: [0, 12, -8, 0],
              rotate: [12, 38, 6, 12],
            }}
            transition={{
              duration: petal.duration,
              repeat: Infinity,
              delay: petal.delay,
              ease: 'easeInOut',
            }}
          >
            <path d="M19 5C12.5 5 7 9.5 6 17.5C13.5 18 19 12.5 19 5Z" fill={petal.color} />
          </motion.svg>
        ))}
      </motion.div>

      {/* Portrait Interaction + Sequential Thought-Cloud */}
      <div className="container mx-auto px-6 sm:px-8 relative z-20">
        <div className="flex flex-col lg:flex-row items-center lg:items-end justify-start min-h-[420px] sm:min-h-[480px] lg:min-h-[540px] pb-4">
          {/* Shared Hover/Tap Wrapper (Portrait + Cloud) to prevent cursor-transition flicker */}
          <div
            onPointerEnter={handlePortraitPointerEnter}
            onPointerLeave={handlePortraitPointerLeave}
            className="relative w-full lg:w-7/12 flex items-end justify-center lg:justify-start min-h-[340px] sm:min-h-[400px] lg:min-h-[480px]"
          >
            <button
              type="button"
              onClick={handlePortraitClick}
              aria-expanded={isPortraitActive}
              aria-label="Hover or tap portrait to reveal Nivedha thought cloud"
              className="group relative w-full h-full min-h-[340px] sm:min-h-[400px] lg:min-h-[480px] flex items-end justify-center lg:justify-start cursor-pointer focus:outline-none"
            >
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-midnight/60 backdrop-blur-md border border-lavender/25 text-cream/80 text-xs font-medium shadow-md group-hover:border-sky transition-colors">
                <span className="w-1.5 h-1.5 rounded-full bg-lavender animate-pulse" />
                <span className="hidden lg:inline">
                  {isPortraitActive ? 'Nivedha' : 'Hover portrait'}
                </span>
                <span className="lg:hidden">
                  {isPortraitActive ? 'Tap to hide' : 'Tap portrait'}
                </span>
              </span>
            </button>

            {/* Magical Particle-Based Reveal (directly over existing sky background) */}
            <AnimatePresence>
              {isPortraitActive && (
                <motion.div
                  key="particle-reveal-wrapper"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, transition: { duration: 0.35, ease: 'easeInOut' } }}
                  className="pointer-events-none lg:pointer-events-auto absolute bottom-14 left-1/2 -translate-x-1/2 lg:bottom-auto lg:top-20 lg:left-[84%] lg:translate-x-0 w-[92%] max-w-md z-30"
                >
                  {/* Soft-blue & lavender particles emerging near portrait and floating toward open sky */}
                  <div className="hidden lg:block absolute inset-0 pointer-events-none" aria-hidden="true">
                    {REVEAL_STREAM_PARTICLES.map((p) => (
                      <motion.span
                        key={p.id}
                        className="absolute rounded-full"
                        style={{
                          top: p.startTop,
                          left: p.startLeft,
                          width: p.size,
                          height: p.size,
                          backgroundColor: p.color,
                          boxShadow: `0 0 12px 2px ${p.color}`,
                        }}
                        initial={{ opacity: 0, scale: 0.4, x: 0, y: 0 }}
                        animate={{
                          opacity: [0, 0.9, 0.65, 0],
                          scale: [0.4, 1.15, 0.85, 0.5],
                          x: p.dx,
                          y: p.dy,
                        }}
                        exit={{ opacity: 0, scale: 0.3, transition: { duration: 0.25 } }}
                        transition={{
                          duration: 2.2,
                          delay: p.delay,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      />
                    ))}
                  </div>

                  {/* Very light radial atmospheric tint behind text — no box, no border, no cloud */}
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8, transition: { duration: 0.28, ease: 'easeInOut' } }}
                    transition={{ duration: 0.45, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="relative px-4 py-3 sm:px-6 sm:py-4 rounded-3xl"
                    style={{
                      background:
                        'radial-gradient(ellipse at 40% 50%, rgba(23, 25, 35, 0.52) 0%, rgba(23, 25, 35, 0.22) 65%, transparent 100%)',
                    }}
                  >
                    {/* Name Reveal */}
                    <motion.h1
                      initial={{ opacity: 0, y: 14, filter: 'blur(4px)' }}
                      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                      exit={{ opacity: 0, y: 8, transition: { duration: 0.2 } }}
                      transition={{ duration: 0.55, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-ghibli-gradient drop-shadow-[0_4px_18px_rgba(10,12,20,0.95)] mb-2"
                    >
                      Nivedha
                    </motion.h1>

                    {/* Short Introduction */}
                    <motion.p
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6, transition: { duration: 0.18 } }}
                      transition={{ duration: 0.5, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
                      className="text-sm sm:text-base font-medium text-sky tracking-wide drop-shadow-[0_2px_10px_rgba(10,12,20,0.9)] mb-2.5"
                    >
                      Aspiring Software Engineer · 3rd Year Computer Science Student
                    </motion.p>

                    {/* Short About Me */}
                    <motion.p
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6, transition: { duration: 0.16 } }}
                      transition={{ duration: 0.5, delay: 0.56, ease: [0.22, 1, 0.36, 1] }}
                      className="text-xs sm:text-sm text-cream/95 leading-relaxed max-w-sm drop-shadow-[0_2px_12px_rgba(10,12,20,0.95)]"
                    >
                      Interning at Arjava and exploring modern frontend technologies to turn creative ideas into meaningful digital experiences.
                    </motion.p>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
