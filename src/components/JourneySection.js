import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { PROJECTS } from '../data/projects';

const CHAPTERS = [
  {
    number: '01',
    title: 'Where It Started',
    subtitle: 'Curiosity about technology & creativity',
    story:
      'Every journey begins with curiosity. Discovering how logic and visual design come together sparked my interest in Computer Science at Nachiappa Swamigal Arts and Science College and building foundational programs in C and C++.',
    tags: ['Curiosity', 'C', 'C++', 'B.Sc Computer Science'],
    accent: 'border-sky/35 text-sky bg-sky/15',
    glow: 'from-sky/15 via-twilight/70 to-midnight/95',
    projectIds: [],
  },
  {
    number: '02',
    title: 'The First Experiment',
    subtitle: 'HTML, CSS, JavaScript & first websites',
    story:
      'Learning HTML, CSS, and JavaScript turned static ideas into pages people could explore. Crafting my first structured websites taught me responsive layouts, visual hierarchy, and clean user navigation.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Responsive Design'],
    accent: 'border-lavender/35 text-lavender bg-lavender/15',
    glow: 'from-lavender/15 via-twilight/70 to-midnight/95',
    projectIds: ['college-pe-website'],
  },
  {
    number: '03',
    title: 'From Ideas to Reality',
    subtitle: 'Websites, dashboards & interactive games',
    story:
      'Moving from experiments to complete builds—creating the HOPE3 Website, Admin Dashboard, and classic strategy games like Tic Tac Toe, Connect Four, and Guess The Number.',
    tags: ['HOPE3 Website', 'Dashboards', 'Web Apps', 'Games'],
    accent: 'border-blush/35 text-blush bg-blush/15',
    glow: 'from-blush/15 via-twilight/70 to-midnight/95',
    projectIds: [
      'hope3-website',
      'arjava-cabs',
      'connect-four-game',
    ],
  },
  {
    number: '04',
    title: 'Beyond the Comfort Zone',
    subtitle: 'React.js, APIs & application development',
    story:
      'Stepping into modern frontend architecture with React.js and Tailwind CSS—building component-driven applications, interactive state flows, and API-connected experiences.',
    tags: ['React.js', 'Tailwind CSS', 'API Integration', 'State'],
    accent: 'border-sky/35 text-sky bg-sky/15',
    glow: 'from-sky/15 via-twilight/70 to-midnight/95',
    projectIds: ['react-quiz-game', 'guess-the-number-game', 'tic-tac-toe-game'],
  },
  {
    number: '05',
    title: "What's Next?",
    subtitle: 'Exploring AI & continuous growth',
    story:
      'Exploring how AI and thoughtful frontend engineering can work together, experimenting with new ideas, and continuing to grow as a Frontend Developer.',
    tags: ['Exploring AI', 'New Ideas', 'Frontend Craft', 'Continuous Learning'],
    accent: 'border-lavender/35 text-lavender bg-lavender/15',
    glow: 'from-lavender/20 via-twilight/70 to-midnight/95',
    projectIds: [],
  },
];

const JourneySection = () => {
  const containerRef = useRef(null);
  const [activeChapter, setActiveChapter] = useState('01');
  const [selectedProjectId, setSelectedProjectId] = useState(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 75%'],
  });

  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToChapter = (num) => {
    setActiveChapter(num);
    const el = document.getElementById(`chapter-${num}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const selectedProject = PROJECTS.find((p) => p.id === selectedProjectId) || null;

  return (
    <section
      id="education"
      ref={containerRef}
      className="relative py-28 z-10 overflow-hidden"
      style={{
        background:
          'linear-gradient(180deg, rgba(19,23,43,0.55) 0%, rgba(23,27,48,0.45) 50%, rgba(21,25,43,0.55) 100%)',
      }}
    >
      {/* Sequential constellation connections triggered by scrolling */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <svg className="w-full h-full opacity-35" viewBox="0 0 1200 1000" preserveAspectRatio="none">
          <g fill="none" stroke="#8DB9D8" strokeWidth="1.2" strokeOpacity="0.6">
            <motion.path
              d="M 120 140 L 260 220 L 180 360 L 290 520 L 140 680 L 290 760"
              style={{ pathLength }}
            />
            <motion.path
              d="M 980 180 L 1080 310 L 940 440 L 1050 580 L 960 700 L 1090 820"
              stroke="#A99AE8"
              style={{ pathLength }}
            />
          </g>
          <g fill="#E9E2D8">
            <circle cx="120" cy="140" r="2.6" />
            <circle cx="260" cy="220" r="3" fill="#A99AE8" />
            <circle cx="180" cy="360" r="2.2" />
            <circle cx="290" cy="520" r="2.6" fill="#8DB9D8" />
            <circle cx="140" cy="680" r="2.4" fill="#8DB9D8" />
            <circle cx="290" cy="760" r="2.2" />
            <circle cx="980" cy="180" r="2.8" fill="#8DB9D8" />
            <circle cx="1080" cy="310" r="2.4" />
            <circle cx="940" cy="440" r="3" fill="#E8A8C8" />
            <circle cx="1050" cy="580" r="2.4" fill="#A99AE8" />
            <circle cx="960" cy="700" r="2.8" fill="#A99AE8" />
            <circle cx="1090" cy="820" r="2.2" />
          </g>
        </svg>
      </div>

      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75 }}
          className="text-center mb-12"
        >
          <span className="text-xs uppercase tracking-[0.28em] text-blush font-semibold">
            Interactive Story
          </span>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-cream mt-3 mb-4">
            The Journey <span className="text-ghibli-gradient">Behind the Screen</span>
          </h2>
          <p className="text-cream/75 max-w-2xl mx-auto text-base sm:text-lg">
            Follow the glowing path from my first lines of code to the interactive web experiences I build today.
          </p>
        </motion.div>

        {/* Interactive Chapter Navigator */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-16">
          {CHAPTERS.map((ch) => {
            const isActive = activeChapter === ch.number;
            return (
              <button
                key={ch.number}
                onClick={() => scrollToChapter(ch.number)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all border flex items-center gap-2 ${
                  isActive
                    ? 'bg-cream text-midnight border-cream shadow-lg'
                    : 'bg-twilight/65 text-cream/85 border-sky/20 hover:border-lavender/55'
                }`}
              >
                <span className="font-mono text-[11px] opacity-75">{ch.number}</span>
                <span>{ch.title}</span>
              </button>
            );
          })}
        </div>

        {/* Glowing Winding Pathway + Story Chapters */}
        <div className="relative">
          {/* Center Glowing SVG Pathway (desktop) */}
          <div
            className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-24 pointer-events-none"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 100 1000"
              preserveAspectRatio="none"
              className="w-full h-full overflow-visible"
            >
              <defs>
                <linearGradient id="pathwayGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#8DB9D8" />
                  <stop offset="50%" stopColor="#A99AE8" />
                  <stop offset="100%" stopColor="#E8A8C8" />
                </linearGradient>
              </defs>
              {/* Faint guide path */}
              <path
                d="M50 0 C85 120, 15 240, 50 360 C85 480, 15 620, 50 750 C80 860, 35 940, 50 1000"
                fill="none"
                stroke="rgba(141, 185, 216, 0.16)"
                strokeWidth="3"
                strokeDasharray="6 8"
              />
              {/* Scroll-illuminated glowing pathway */}
              <motion.path
                d="M50 0 C85 120, 15 240, 50 360 C85 480, 15 620, 50 750 C80 860, 35 940, 50 1000"
                fill="none"
                stroke="url(#pathwayGrad)"
                strokeWidth="3.5"
                strokeLinecap="round"
                style={{
                  pathLength,
                  filter: 'drop-shadow(0 0 8px rgba(169, 154, 232, 0.65))',
                }}
              />
            </svg>
          </div>

          <div className="space-y-12 md:space-y-16 relative z-10">
            {CHAPTERS.map((chapter, idx) => {
              const isLeft = idx % 2 === 0;
              const linkedProjects = chapter.projectIds
                .map((id) => PROJECTS.find((p) => p.id === id))
                .filter(Boolean);

              return (
                <motion.div
                  id={`chapter-${chapter.number}`}
                  key={chapter.number}
                  initial={{ opacity: 0, y: 34 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  onViewportEnter={() => setActiveChapter(chapter.number)}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className={`grid grid-cols-1 md:grid-cols-12 items-center gap-6`}
                >
                  {/* Card positioned alternating left / right on desktop */}
                  <div
                    className={`${
                      isLeft ? 'md:col-span-5 md:col-start-1' : 'md:col-span-5 md:col-start-8'
                    }`}
                  >
                    <motion.div
                      whileHover={{ y: -5 }}
                      className={`rounded-3xl p-7 sm:p-8 bg-gradient-to-br ${chapter.glow} backdrop-blur-xl border border-sky/20 hover:border-lavender/45 shadow-[0_22px_50px_-15px_rgba(8,10,18,0.8)] transition-all`}
                    >
                      <div className="flex items-center justify-between gap-3 mb-4">
                        <span
                          className={`px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${chapter.accent}`}
                        >
                          Chapter {chapter.number}
                        </span>
                        <span className="text-xs text-cream/60 font-medium">
                          {chapter.subtitle}
                        </span>
                      </div>

                      <h3 className="font-display text-2xl sm:text-3xl font-bold text-cream mb-3">
                        {chapter.title}
                      </h3>

                      <p className="text-cream/85 text-sm sm:text-base leading-relaxed mb-5">
                        {chapter.story}
                      </p>

                      {/* Interactive Project Preview Chips */}
                      {linkedProjects.length > 0 && (
                        <div className="mb-5 pt-4 border-t border-sky/15">
                          <p className="text-[11px] uppercase tracking-wider text-sky/80 font-semibold mb-2.5">
                            Click to preview project
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {linkedProjects.map((proj) => {
                              const isSelected = selectedProjectId === proj.id;
                              return (
                                <button
                                  key={proj.id}
                                  onClick={() =>
                                    setSelectedProjectId(isSelected ? null : proj.id)
                                  }
                                  className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all border ${
                                    isSelected
                                      ? 'bg-cream text-midnight border-cream shadow-md'
                                      : 'bg-midnight/80 border-lavender/30 text-cream hover:border-sky'
                                  }`}
                                >
                                  {proj.title}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* Chapter Tags */}
                      <div className="flex flex-wrap gap-2">
                        {chapter.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 rounded-full bg-midnight/75 border border-sky/15 text-cream/75 text-xs"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  </div>

                  {/* Center Glowing Node */}
                  <div className="hidden md:flex md:col-span-2 md:col-start-6 justify-center">
                    <button
                      onClick={() => scrollToChapter(chapter.number)}
                      aria-label={`Focus Chapter ${chapter.number}: ${chapter.title}`}
                      className={`w-12 h-12 rounded-full border-2 flex items-center justify-center font-display font-bold text-sm transition-all ${
                        activeChapter === chapter.number
                          ? 'bg-cream text-midnight border-lavender shadow-[0_0_24px_rgba(169,154,232,0.7)] scale-110'
                          : 'bg-midnight text-cream border-sky/40 hover:border-lavender'
                      }`}
                    >
                      {chapter.number}
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Interactive Project Preview Drawer */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.35 }}
              className="mt-12 max-w-2xl mx-auto watercolor-card rounded-3xl p-6 sm:p-8 border border-lavender/40"
            >
              <div className="flex items-start justify-between gap-4 mb-3">
                <div>
                  <span className="text-xs uppercase tracking-wider text-sky font-semibold">
                    {selectedProject.category} · Project Preview
                  </span>
                  <h4 className="font-display text-2xl font-bold text-cream mt-1">
                    {selectedProject.title}
                  </h4>
                </div>
                <button
                  onClick={() => setSelectedProjectId(null)}
                  className="px-3 py-1 rounded-full bg-midnight/80 border border-sky/25 text-xs text-cream/80 hover:text-white"
                >
                  Close
                </button>
              </div>

              <p className="text-cream/85 text-sm sm:text-base leading-relaxed mb-5">
                {selectedProject.description}
              </p>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-sky/15">
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-full bg-midnight/85 border border-sky/20 text-sky text-xs font-medium"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {selectedProject.scrollTarget && (
                    <button
                      onClick={() => scrollToSection(selectedProject.scrollTarget)}
                      className="px-4 py-2 rounded-full bg-lavender text-midnight text-xs font-bold hover:bg-cream transition-colors"
                    >
                      Play in Playground
                    </button>
                  )}
                  <button
                    onClick={() => scrollToSection('projects')}
                    className="px-4 py-2 rounded-full bg-cream text-midnight text-xs font-bold hover:bg-white transition-colors"
                  >
                    View in Projects
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Cinematic Closing Text Reveal */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mt-20 text-center"
        >
          <div className="inline-block px-8 py-6 rounded-3xl bg-twilight/40 backdrop-blur-md border border-lavender/25 shadow-[0_20px_50px_-15px_rgba(169,154,232,0.2)]">
            <p className="font-display text-2xl sm:text-4xl font-bold text-ghibli-gradient tracking-tight">
              &ldquo;This is only the beginning.&rdquo;
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default JourneySection;
