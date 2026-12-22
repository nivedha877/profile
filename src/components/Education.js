import React from 'react';
import { motion } from 'framer-motion';

const Education = () => {
  const milestones = [
    {
      badge: 'Education',
      title: 'B.Sc Computer Science',
      place: 'Nachiappa Swamigal Arts and Science College',
      description:
        'Building strong foundations in computer science, programming logic in C and C++, and modern web development.',
      tags: ['Computer Science', 'C & C++', 'Problem Solving'],
      accent: 'border-sky/35 text-sky bg-sky/15',
    },
    {
      badge: 'Focus',
      title: 'Frontend Development & UI Craft',
      place: 'Interactive Web Applications',
      description:
        'Creating responsive, accessible websites, analytics dashboards, and interactive React applications with Tailwind CSS.',
      tags: ['HTML & CSS', 'JavaScript', 'React.js', 'Tailwind CSS'],
      accent: 'border-lavender/35 text-lavender bg-lavender/15',
    },
  ];

  return (
    <section id="education" className="relative py-24 z-10">
      <div className="container mx-auto px-6 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="text-xs uppercase tracking-[0.25em] text-lavender font-semibold">
            Background
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-cream mt-2">
            My <span className="text-sky">Journey</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {milestones.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: idx * 0.14 }}
              whileHover={{ y: -5 }}
              className="watercolor-card rounded-3xl p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className={`px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${item.accent}`}>
                    {item.badge}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-bold text-cream mb-1.5">
                  {item.title}
                </h3>
                <p className="text-sky font-medium text-sm mb-4">{item.place}</p>
                <p className="text-cream/80 text-sm sm:text-base leading-relaxed mb-6">
                  {item.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-4 border-t border-sky/15">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full bg-midnight/80 border border-sky/15 text-cream/85 text-xs font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
