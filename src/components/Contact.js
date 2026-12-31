import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import ResumeModal from './ResumeModal';
import { downloadResumePdf } from '../utils/generateResumePdf';

const Contact = () => {
  const [resumeOpen, setResumeOpen] = useState(false);

  useEffect(() => {
    const checkResumeHash = () => {
      const params = new URLSearchParams(window.location.search);
      if (window.location.hash === '#resume' || params.get('resume') === '1') {
        setResumeOpen(true);
      }
    };
    checkResumeHash();
    window.addEventListener('hashchange', checkResumeHash);
    return () => window.removeEventListener('hashchange', checkResumeHash);
  }, []);
  const channels = [
    {
      label: 'Email',
      value: 'nivedha.dev@gmail.com',
      href: 'mailto:nivedha.dev@gmail.com',
      accent: 'text-sky border-sky/30',
    },
    {
      label: 'GitHub',
      value: 'github.com/nivedha877',
      href: 'https://github.com/nivedha877',
      accent: 'text-lavender border-lavender/30',
    },
    {
      label: 'LinkedIn',
      value: 'Connect on LinkedIn',
      href: 'https://www.linkedin.com',
      accent: 'text-blush border-blush/30',
    },
  ];

  return (
    <section
      id="contact"
      className="relative pt-28 pb-12 z-10 overflow-hidden"
      style={{
        background:
          'linear-gradient(180deg, rgba(21,25,43,0.55) 0%, rgba(28,33,59,0.45) 55%, rgba(23,25,35,0.65) 100%)',
      }}
    >
      {/* Smooth liquid gradient wave animation */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <motion.svg
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-[-10%] w-[120%] h-64 opacity-35 will-change-transform"
          animate={{ x: ['0%', '-6%', '0%'] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        >
          <defs>
            <linearGradient id="liquidWave1" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.25" />
              <stop offset="50%" stopColor="#A99AE8" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#8DB9D8" stopOpacity="0.22" />
            </linearGradient>
          </defs>
          <path
            fill="url(#liquidWave1)"
            d="M0,192 C240,120 480,260 720,192 C960,124 1200,250 1440,180 L1440,320 L0,320 Z"
          />
        </motion.svg>

        <motion.svg
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-[-5%] w-[115%] h-52 opacity-30 will-change-transform"
          animate={{ x: ['-4%', '4%', '-4%'] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        >
          <defs>
            <linearGradient id="liquidWave2" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#A99AE8" stopOpacity="0.3" />
              <stop offset="50%" stopColor="#E8A8C8" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.28" />
            </linearGradient>
          </defs>
          <path
            fill="url(#liquidWave2)"
            d="M0,224 C320,280 620,140 960,210 C1180,255 1320,190 1440,220 L1440,320 L0,320 Z"
          />
        </motion.svg>
      </div>

      <div className="container mx-auto px-6 max-w-5xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="watercolor-card rounded-[2.25rem] p-8 sm:p-12 text-center relative overflow-hidden"
        >
          <div
            className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full opacity-20 blur-3xl pointer-events-none"
            style={{
              background: 'radial-gradient(circle, #8DB9D8, #A99AE8 50%, transparent 75%)',
            }}
          />

          <span className="text-xs uppercase tracking-[0.25em] text-blush font-semibold">
            Get In Touch
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-cream mt-2 mb-4">
            Let&apos;s <span className="text-sky">Connect</span>
          </h2>
          <p className="text-cream/80 max-w-xl mx-auto text-base sm:text-lg mb-10">
            Open to frontend development opportunities, collaborations, and building thoughtful web experiences.
          </p>

          <div className="grid sm:grid-cols-3 gap-5 mb-10">
            {channels.map((item) => (
              <motion.a
                key={item.label}
                href={item.href}
                target={item.href.startsWith('http') ? '_blank' : undefined}
                rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                whileHover={{ y: -4, scale: 1.02 }}
                className={`p-5 rounded-2xl bg-midnight/80 border ${item.accent} transition-all block`}
              >
                <p className="text-xs uppercase tracking-widest text-cream/60 mb-1.5">
                  {item.label}
                </p>
                <p className="font-semibold text-sm sm:text-base text-cream break-all">
                  {item.value}
                </p>
              </motion.a>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="mailto:nivedha.dev@gmail.com?subject=Portfolio%20Inquiry"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-cream text-midnight font-bold text-sm sm:text-base hover:bg-white transition-colors shadow-lg"
            >
              Send a Message
            </a>

            <button
              type="button"
              onClick={() => setResumeOpen(true)}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-twilight/85 border border-sky/40 text-cream font-semibold text-sm sm:text-base hover:border-lavender hover:bg-twilight transition-colors"
            >
              View Resume
            </button>

            <button
              type="button"
              onClick={downloadResumePdf}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-lavender text-midnight font-bold text-sm sm:text-base hover:bg-cream transition-colors shadow-lg"
            >
              Download Resume
            </button>
          </div>
        </motion.div>

        <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />

        <footer className="mt-12 pt-6 border-t border-sky/15 text-center text-cream/60 text-sm">
          <p>&copy; {new Date().getFullYear()} Nivedha S · Frontend Developer</p>
        </footer>
      </div>
    </section>
  );
};

export default Contact;
