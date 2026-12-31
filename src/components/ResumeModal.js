import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RESUME_DATA } from '../data/resumeData';
import { downloadResumePdf } from '../utils/generateResumePdf';

const RESUME_SHARE_URL = 'https://nivedha877.github.io/profile/#resume';

const ResumeModal = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(RESUME_SHARE_URL).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      });
    }
  };
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] bg-midnight/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[90vh] flex flex-col rounded-3xl bg-[#181D30] border border-sky/25 shadow-2xl overflow-hidden my-auto"
          >
            {/* Modal Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 bg-midnight/85 border-b border-sky/15 shrink-0">
              <div className="flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-sky" />
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-cream/80">
                  Resume Preview · ATS Format
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="px-4 py-2 rounded-full bg-twilight/85 border border-lavender/35 text-xs font-semibold text-lavender hover:text-white transition-colors"
                >
                  {copied ? 'Link Copied!' : 'Copy Resume Link'}
                </button>
                <button
                  type="button"
                  onClick={downloadResumePdf}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cream text-midnight text-xs font-bold hover:bg-white transition-colors shadow-md"
                >
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2.2}
                      d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5 5-5M12 15V3"
                    />
                  </svg>
                  <span>Download PDF</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-full bg-twilight/85 border border-sky/25 text-xs text-cream/85 hover:text-white transition-colors"
                >
                  Close
                </button>
              </div>
            </div>

            {/* Scrollable ATS-Friendly Resume Document */}
            <div className="overflow-y-auto p-6 sm:p-10 space-y-8 text-left">
              {/* Header */}
              <header className="pb-6 border-b border-sky/20">
                <h1 className="font-display text-3xl sm:text-4xl font-bold text-cream">
                  {RESUME_DATA.name}
                </h1>
                <p className="text-sky text-base sm:text-lg font-medium mt-1">
                  {RESUME_DATA.title}
                </p>

                <div className="flex flex-wrap gap-x-5 gap-y-2 mt-4 text-xs sm:text-sm text-cream/80">
                  <a
                    href={`mailto:${RESUME_DATA.contact.email}`}
                    className="hover:text-sky transition-colors"
                  >
                    {RESUME_DATA.contact.email}
                  </a>
                  <a
                    href={RESUME_DATA.contact.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-sky transition-colors"
                  >
                    {RESUME_DATA.contact.github}
                  </a>
                  <a
                    href={RESUME_DATA.contact.portfolioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-sky transition-colors"
                  >
                    {RESUME_DATA.contact.portfolio}
                  </a>
                </div>
              </header>

              {/* Professional Summary */}
              <section>
                <h2 className="text-xs font-mono uppercase tracking-[0.22em] text-lavender font-semibold mb-2.5">
                  Professional Summary
                </h2>
                <p className="text-sm sm:text-base text-cream/90 leading-relaxed">
                  {RESUME_DATA.summary}
                </p>
              </section>

              {/* Work Experience */}
              <section>
                <h2 className="text-xs font-mono uppercase tracking-[0.22em] text-lavender font-semibold mb-3">
                  Work Experience
                </h2>
                <div className="space-y-4">
                  {RESUME_DATA.experience.map((exp) => (
                    <div key={`${exp.company}-${exp.role}`} className="rounded-2xl p-5 bg-midnight/65 border border-sky/15">
                      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                        <h3 className="font-display text-lg font-bold text-cream">
                          {exp.role} <span className="text-sky font-normal">— {exp.company}</span>
                        </h3>
                        <span className="text-xs font-mono text-cream/65">{exp.period}</span>
                      </div>
                      <ul className="space-y-1.5 text-sm text-cream/85 list-disc list-inside">
                        {exp.highlights.map((h, i) => (
                          <li key={i} className="leading-relaxed">
                            {h}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              {/* Key Projects */}
              <section>
                <h2 className="text-xs font-mono uppercase tracking-[0.22em] text-lavender font-semibold mb-3">
                  Key Projects
                </h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {RESUME_DATA.projects.map((proj) => (
                    <div
                      key={proj.name}
                      className="rounded-2xl p-4 sm:p-5 bg-midnight/65 border border-sky/15 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2 mb-1">
                          <h3 className="font-display text-base font-bold text-cream">
                            {proj.name}
                          </h3>
                          {proj.link && (
                            <a
                              href={proj.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-xs text-sky hover:underline shrink-0"
                            >
                              Live ↗
                            </a>
                          )}
                        </div>
                        <p className="text-[11px] font-mono text-lavender/90 mb-2">
                          {proj.tech}
                        </p>
                        <p className="text-xs sm:text-sm text-cream/80 leading-relaxed">
                          {proj.bullets[0]}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Technical Skills & Education */}
              <div className="grid sm:grid-cols-2 gap-6 pt-2">
                <section>
                  <h2 className="text-xs font-mono uppercase tracking-[0.22em] text-lavender font-semibold mb-3">
                    Technical Skills
                  </h2>
                  <div className="space-y-2.5 text-sm">
                    {RESUME_DATA.skills.map((group) => (
                      <div key={group.category}>
                        <span className="font-semibold text-cream">{group.category}: </span>
                        <span className="text-cream/80">{group.items.join(', ')}</span>
                      </div>
                    ))}
                  </div>
                </section>

                <section>
                  <h2 className="text-xs font-mono uppercase tracking-[0.22em] text-lavender font-semibold mb-3">
                    Education
                  </h2>
                  {RESUME_DATA.education.map((edu) => (
                    <div key={edu.degree}>
                      <h3 className="font-display text-base font-bold text-cream">
                        {edu.degree}
                      </h3>
                      <p className="text-sm text-sky mt-0.5">{edu.institution}</p>
                    </div>
                  ))}
                </section>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ResumeModal;
