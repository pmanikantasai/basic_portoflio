import React from 'react';
import { motion } from 'framer-motion';
import { FiBriefcase } from 'react-icons/fi';
import { portfolioData } from '../data/portfolioData';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 relative z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight text-gray-900 dark:text-white"
          >
            Work <span className="text-gradient-primary">Experience</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "60px" }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-accent-indigo mx-auto mt-4 rounded-full"
          />
        </div>

        {/* Timeline body */}
        <div className="relative max-w-5xl mx-auto">
          {/* Vertical alignment track line */}
          <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-2 bottom-2 w-0.5 bg-gray-200 dark:bg-gray-800" />

          {/* Timeline Items */}
          <div className="space-y-12">
            {portfolioData.experiences.map((exp, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <div
                  key={idx}
                  className={`relative flex flex-col md:flex-row items-stretch ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Anchor timeline dot */}
                  <div className="timeline-dot top-6" />

                  {/* Empty space block for desktop grid balance */}
                  <div className="hidden md:block w-1/2" />

                  {/* Experience Card */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? 40 : -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ type: 'spring', stiffness: 80, damping: 15 }}
                    className="w-full md:w-1/2 pl-12 pr-4 md:px-8 relative"
                  >
                    <div className="glass-card p-6 md:p-8 rounded-2xl border border-gray-200/50 dark:border-gray-800/40 relative hover:shadow-2xl transition-shadow duration-300">
                      
                      {/* Company & duration header */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                        <div>
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-accent-indigo dark:text-accent-cyan uppercase tracking-wider mb-1">
                            <FiBriefcase className="w-3.5 h-3.5" />
                            {exp.company}
                          </span>
                          <h3 className="text-xl font-display font-bold text-gray-900 dark:text-white">
                            {exp.role}
                          </h3>
                        </div>
                        <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 px-3 py-1 rounded-full w-fit">
                          {exp.duration}
                        </span>
                      </div>

                      {/* Detail points */}
                      <ul className="space-y-2 mb-6">
                        {exp.description.map((bullet, bIdx) => (
                          <li
                            key={bIdx}
                            className="text-sm text-gray-600 dark:text-gray-400 font-light flex items-start gap-2.5"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-accent-indigo dark:bg-accent-cyan mt-2 shrink-0" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Skills badge container */}
                      <div className="flex flex-wrap gap-2 pt-3 border-t border-gray-155 dark:border-gray-800/50">
                        {exp.skills.map((skill) => (
                          <span
                            key={skill}
                            className="text-xs font-medium text-gray-700 dark:text-gray-300 bg-gray-50 dark:bg-gray-950 border border-gray-200/50 dark:border-gray-800/40 px-2.5 py-1 rounded-lg"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>

                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
export default Experience;
