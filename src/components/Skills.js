import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const TechIcon = ({ id }) => {
  switch (id) {
    case 'html':
      return (
        <svg viewBox="0 0 24 24" className="w-9 h-9 sm:w-10 sm:h-10" fill="none">
          <path d="M4 3l1.5 16.5L12 21.5l6.5-2L20 3H4z" fill="#E44D26" />
          <path d="M12 4.5v15.4l5.2-1.6L18.4 4.5H12z" fill="#F16529" />
          <path d="M7.5 7.5h9l-.3 2.5H10l.2 2h5.7l-.5 5.2L12 18.2l-3.4-1-.2-2.4h2.1l.1 1.1 1.4.4 1.4-.4.2-2.1H8.1L7.5 7.5z" fill="#FFF" />
        </svg>
      );
    case 'css':
      return (
        <svg viewBox="0 0 24 24" className="w-9 h-9 sm:w-10 sm:h-10" fill="none">
          <path d="M4 3l1.5 16.5L12 21.5l6.5-2L20 3H4z" fill="#1572B6" />
          <path d="M12 4.5v15.4l5.2-1.6L18.4 4.5H12z" fill="#33A9DC" />
          <path d="M7.5 7.5h9l-.3 2.3H12l-.1.1 4 .1-.5 5.2L12 16.3l-3.4-1-.2-2.1h2.1l.1.9 1.4.4 1.4-.4.2-1.9H8.1l-.2-2.2h6.1l.2-1.1H7.7L7.5 7.5z" fill="#FFF" />
        </svg>
      );
    case 'js':
      return (
        <svg viewBox="0 0 24 24" className="w-9 h-9 sm:w-10 sm:h-10" fill="none">
          <rect x="3" y="3" width="18" height="18" rx="3" fill="#F7DF1E" />
          <path d="M13.3 17.2c.4.7 1 1.2 1.9 1.2.8 0 1.3-.4 1.3-1 0-.7-.5-.9-1.5-1.3l-.5-.2c-1.4-.6-2.3-1.3-2.3-2.9 0-1.4 1.1-2.5 2.8-2.5 1.2 0 2.1.4 2.7 1.5l-1.5.9c-.3-.6-.7-.8-1.2-.8-.6 0-.9.4-.9.8 0 .6.4.8 1.2 1.2l.5.2c1.7.7 2.6 1.4 2.6 3.1 0 1.8-1.4 2.7-3.3 2.7-1.8 0-3-.8-3.6-2l1.8-.9zm-6.1.1c.3.5.6.9 1.2.9.6 0 1-.2 1-1.2V10.7h1.9v6.4c0 1.9-1.1 2.8-2.8 2.8-1.5 0-2.4-.8-2.8-1.7l1.5-.9z" fill="#171923" />
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 24 24" className="w-9 h-9 sm:w-10 sm:h-10" fill="none">
          <circle cx="12" cy="12" r="2.2" fill="#61DAFB" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#61DAFB" strokeWidth="1.4" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#61DAFB" strokeWidth="1.4" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#61DAFB" strokeWidth="1.4" transform="rotate(120 12 12)" />
        </svg>
      );
    case 'c':
      return (
        <svg viewBox="0 0 24 24" className="w-9 h-9 sm:w-10 sm:h-10" fill="none">
          <polygon points="12,2 20.5,7 20.5,17 12,22 3.5,17 3.5,7" fill="#5C8DBC" />
          <path d="M15.4 14.3a4.2 4.2 0 110-4.6l-1.9 1.1a2 2 0 100 2.4l1.9 1.1z" fill="#FFF" />
        </svg>
      );
    case 'cpp':
      return (
        <svg viewBox="0 0 24 24" className="w-9 h-9 sm:w-10 sm:h-10" fill="none">
          <polygon points="12,2 20.5,7 20.5,17 12,22 3.5,17 3.5,7" fill="#00599C" />
          <path d="M13 14.3a4 4 0 110-4.6l-1.7 1a2 2 0 100 2.6l1.7 1z" fill="#FFF" />
          <path d="M15.2 11.4h1.1v-1.1h1v1.1h1.1v1h-1.1v1.1h-1v-1.1h-1.1v-1zm3.4 0h1.1v-1.1h1v1.1h1.1v1h-1.1v1.1h-1v-1.1h-1.1v-1z" fill="#FFF" />
        </svg>
      );
    case 'tailwind':
      return (
        <svg viewBox="0 0 24 24" className="w-9 h-9 sm:w-10 sm:h-10" fill="none">
          <path
            d="M12 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.8 1.9 1.4 1 1 2.1 2.1 4.6 2.1 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.8-1.9-1.4C15.6 7.1 14.5 6 12 6zM7 12c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.8 1.9 1.4 1 1 2.1 2.1 4.6 2.1 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.8-1.9-1.4C10.6 13.1 9.5 12 7 12z"
            fill="#38BDF8"
          />
        </svg>
      );
    case 'git':
      return (
        <svg viewBox="0 0 24 24" className="w-9 h-9 sm:w-10 sm:h-10" fill="none">
          <rect x="4" y="4" width="16" height="16" rx="3" transform="rotate(45 12 12)" fill="#F05032" />
          <circle cx="12" cy="8.5" r="1.5" fill="#FFF" />
          <circle cx="12" cy="15.5" r="1.5" fill="#FFF" />
          <circle cx="15.5" cy="12" r="1.5" fill="#FFF" />
          <path d="M12 8.5v7M12 9.5l3.5 2.5" stroke="#FFF" strokeWidth="1.4" />
        </svg>
      );
    case 'github':
      return (
        <svg viewBox="0 0 24 24" className="w-9 h-9 sm:w-10 sm:h-10" fill="#E9E2D8">
          <path d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.49.5.09.68-.22.68-.48 0-.24-.01-.87-.01-1.71-2.78.6-3.37-1.34-3.37-1.34-.45-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.64-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 015 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85 0 1.34-.01 2.42-.01 2.75 0 .27.18.58.69.48A10.01 10.01 0 0022 12c0-5.52-4.48-10-10-10z" />
        </svg>
      );
    case 'vscode':
    default:
      return (
        <svg viewBox="0 0 24 24" className="w-9 h-9 sm:w-10 sm:h-10" fill="none">
          <path d="M17.5 3L9.5 10.5 5.2 7.2 3.5 8.2v7.6l1.7 1 4.3-3.3 8 7.5 3-1.4V4.4L17.5 3z" fill="#007ACC" />
          <path d="M17.5 6.8v10.4L12.2 12l5.3-5.2z" fill="#1F9CF0" />
        </svg>
      );
  }
};

const SKILL_CATEGORIES = [
  'All',
  'Frontend Development',
  'Programming Languages',
  'Styling',
  'Development Tools',
];

const SKILLS = [
  { id: 'html', name: 'HTML', category: 'Frontend Development', glow: 'rgba(228, 77, 38, 0.45)' },
  { id: 'css', name: 'CSS', category: 'Frontend Development', glow: 'rgba(51, 169, 220, 0.45)' },
  { id: 'js', name: 'JavaScript', category: 'Frontend Development', glow: 'rgba(247, 223, 30, 0.4)' },
  { id: 'react', name: 'React.js', category: 'Frontend Development', glow: 'rgba(97, 218, 251, 0.45)' },
  { id: 'tailwind', name: 'Tailwind CSS', category: 'Styling', glow: 'rgba(56, 189, 248, 0.45)' },
  { id: 'c', name: 'C', category: 'Programming Languages', glow: 'rgba(92, 141, 188, 0.45)' },
  { id: 'cpp', name: 'C++', category: 'Programming Languages', glow: 'rgba(59, 130, 246, 0.5)' },
  { id: 'git', name: 'Git', category: 'Development Tools', glow: 'rgba(240, 80, 50, 0.45)' },
  { id: 'github', name: 'GitHub', category: 'Development Tools', glow: 'rgba(169, 154, 232, 0.5)' },
  { id: 'vscode', name: 'VS Code', category: 'Development Tools', glow: 'rgba(31, 156, 240, 0.45)' },
];

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [hoveredSkill, setHoveredSkill] = useState(null);

  const visibleSkills =
    activeCategory === 'All'
      ? SKILLS
      : SKILLS.filter((s) => s.category === activeCategory);

  return (
    <section
      id="skills"
      className="relative py-28 z-10 overflow-hidden"
      style={{
        background:
          'linear-gradient(180deg, rgba(21,25,41,0.45) 0%, rgba(18,24,43,0.40) 50%, rgba(22,27,48,0.45) 100%)',
      }}
    >
      {/* Electric pulse & animated circuit pathways */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <svg
          viewBox="0 0 1200 700"
          preserveAspectRatio="none"
          className="w-full h-full opacity-40"
        >
          <defs>
            <linearGradient id="circuitPulseBlue" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#3B82F6" stopOpacity="0" />
              <stop offset="50%" stopColor="#60A5FA" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#A99AE8" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="circuitPulsePurple" x1="1" y1="0" x2="0" y2="0">
              <stop offset="0%" stopColor="#A99AE8" stopOpacity="0" />
              <stop offset="50%" stopColor="#A99AE8" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
            </linearGradient>
          </defs>

          <g fill="none" stroke="rgba(141, 185, 216, 0.14)" strokeWidth="1.5">
            <path d="M 0 140 H 240 L 300 200 H 620 L 680 140 H 1200" />
            <path d="M 0 520 H 320 L 390 450 H 780 L 850 520 H 1200" />
            <path d="M 180 0 V 140 M 920 700 V 520" />
          </g>

          <motion.path
            d="M 0 140 H 240 L 300 200 H 620 L 680 140 H 1200"
            fill="none"
            stroke="url(#circuitPulseBlue)"
            strokeWidth="2.2"
            strokeDasharray="160 1100"
            animate={{ strokeDashoffset: [1260, -160] }}
            transition={{ duration: 6.5, repeat: Infinity, ease: 'linear' }}
          />
          <motion.path
            d="M 0 520 H 320 L 390 450 H 780 L 850 520 H 1200"
            fill="none"
            stroke="url(#circuitPulsePurple)"
            strokeWidth="2.2"
            strokeDasharray="140 1100"
            animate={{ strokeDashoffset: [-140, 1240] }}
            transition={{ duration: 7.5, repeat: Infinity, ease: 'linear' }}
          />
        </svg>
      </div>

      <div className="container mx-auto px-6 max-w-5xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-10"
        >
          <span className="text-xs uppercase tracking-[0.25em] text-sky font-semibold">
            Tech Stack
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-cream mt-2 mb-4">
            Skills &amp; <span className="text-lavender">Technologies</span>
          </h2>
        </motion.div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-14">
          {SKILL_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors border ${
                  isActive
                    ? 'text-midnight border-cream'
                    : 'text-cream/85 border-sky/20 bg-twilight/50 hover:border-lavender/50'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeSkillTab"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-cream -z-10 shadow-lg"
                  />
                )}
                {category}
              </button>
            );
          })}
        </div>

        {/* Card-Free Floating Icon Constellation */}
        <motion.div
          layout
          className="flex flex-wrap items-center justify-center gap-8 sm:gap-11 py-4 max-w-3xl mx-auto"
        >
          <AnimatePresence mode="popLayout">
            {visibleSkills.map((skill, idx) => {
              const isHovered = hoveredSkill?.id === skill.id;
              return (
                <motion.div
                  key={skill.id}
                  layout
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    y: [0, -7, 0],
                  }}
                  exit={{ opacity: 0, scale: 0.7 }}
                  transition={{
                    opacity: { duration: 0.35 },
                    scale: { duration: 0.35 },
                    y: {
                      duration: 3.4 + (idx % 4) * 0.55,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      delay: idx * 0.2,
                    },
                  }}
                  whileHover={{ scale: 1.25, y: -10 }}
                  onMouseEnter={() => setHoveredSkill(skill)}
                  onMouseLeave={() => setHoveredSkill(null)}
                  onClick={() => setHoveredSkill(isHovered ? null : skill)}
                  className="relative flex flex-col items-center cursor-pointer group"
                >
                  {/* Soft glowing aura behind icon */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full blur-xl transition-opacity duration-300 pointer-events-none"
                    style={{
                      opacity: isHovered ? 0.95 : 0.28,
                      background: `radial-gradient(circle, ${skill.glow} 0%, transparent 72%)`,
                    }}
                  />

                  <div className="relative z-10 w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center bg-midnight/60 backdrop-blur-md border border-sky/20 group-hover:border-lavender/70 transition-colors shadow-[0_10px_28px_-8px_rgba(8,10,18,0.85)]">
                    <TechIcon id={skill.id} />
                  </div>

                  <span className="mt-3 text-xs font-mono tracking-wide text-cream/80 group-hover:text-sky transition-colors">
                    {skill.name}
                  </span>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Minimal Single-Line Active Tech Indicator */}
        <div className="mt-10 h-6 text-center">
          <AnimatePresence mode="wait">
            {hoveredSkill ? (
              <motion.p
                key={hoveredSkill.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2 }}
                className="text-xs font-mono uppercase tracking-[0.2em] text-sky"
              >
                {hoveredSkill.name} · {hoveredSkill.category}
              </motion.p>
            ) : (
              <motion.p
                key="hint"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.6 }}
                className="text-xs font-mono uppercase tracking-[0.2em] text-cream/60"
              >
                Hover or tap any icon
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Skills;
