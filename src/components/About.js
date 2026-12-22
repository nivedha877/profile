import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.14 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section
      id="about"
      className="relative py-28 z-10 overflow-hidden"
      style={{
        background:
          'linear-gradient(180deg, rgba(23,25,35,0.65) 0%, rgba(27,32,52,0.45) 50%, rgba(21,25,41,0.55) 100%)',
      }}
    >
      {/* Smooth aurora-like flowing gradient waves */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <motion.div
          animate={{
            x: ['-8%', '8%', '-8%'],
            y: ['0%', '6%', '0%'],
            skewX: [-6, 6, -6],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-24 -left-1/4 w-[150%] h-[340px] opacity-30 blur-3xl will-change-transform"
          style={{
            background:
              'linear-gradient(105deg, transparent 10%, rgba(169, 154, 232, 0.35) 35%, rgba(141, 185, 216, 0.28) 65%, transparent 90%)',
          }}
        />
        <motion.div
          animate={{
            x: ['6%', '-6%', '6%'],
            y: ['0%', '-5%', '0%'],
            skewX: [5, -5, 5],
          }}
          transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-[-80px] -left-1/4 w-[150%] h-[300px] opacity-25 blur-3xl will-change-transform"
          style={{
            background:
              'linear-gradient(75deg, transparent 15%, rgba(141, 185, 216, 0.3) 40%, rgba(138, 121, 214, 0.32) 70%, transparent 90%)',
          }}
        />
      </div>

      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="text-xs uppercase tracking-[0.25em] text-sky font-semibold">
            Introduction
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-cream mt-2">
            About <span className="text-lavender">Me</span>
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid md:grid-cols-12 gap-6 items-stretch"
        >
          {/* Main About Me Narrative */}
          <motion.div
            variants={itemVariants}
            className="md:col-span-7 watercolor-card rounded-3xl p-8 sm:p-10 flex flex-col justify-between"
          >
            <div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-cream mb-5">
                Designing &amp; Building{' '}
                <span className="text-sky">Digital Experiences</span>
              </h3>
              <div className="space-y-4 text-cream/85 text-base sm:text-lg leading-relaxed">
                <p>
                  I am an aspiring Software Engineer currently pursuing my 3rd year in Computer Science
                  and gaining real-world industry experience through an internship at Arjava.
                </p>
                <p>
                  I enjoy exploring new technologies, solving problems, and transforming creative ideas
                  into meaningful digital experiences through code.
                </p>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-sky/15 flex flex-wrap gap-2.5">
              {['HTML', 'CSS', 'JavaScript', 'React.js', 'Tailwind CSS', 'C', 'C++'].map((tech) => (
                <span
                  key={tech}
                  className="px-3.5 py-1.5 rounded-full bg-midnight/80 border border-sky/20 text-sky text-xs font-semibold"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Verified Education Card */}
          <motion.div
            variants={itemVariants}
            whileHover={{ y: -4 }}
            className="md:col-span-5 watercolor-card rounded-3xl p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden"
          >
            <div className="absolute -right-8 -top-8 w-36 h-36 rounded-full bg-lavender/15 blur-2xl pointer-events-none" />
            <div>
              <span className="px-3.5 py-1 rounded-full bg-lavender/20 border border-lavender/35 text-lavender text-xs font-bold uppercase tracking-wider inline-block mb-5">
                Education
              </span>
              <h4 className="font-display text-2xl font-bold text-cream mb-2">
                B.Sc Computer Science
              </h4>
              <p className="text-sky text-base font-medium leading-relaxed">
                Nachiappa Swamigal Arts and Science College.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-sky/15">
              <p className="text-sm text-cream/75 leading-relaxed">
                Focused on frontend web development, user interface design, and core programming
                foundations in C and C++.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
