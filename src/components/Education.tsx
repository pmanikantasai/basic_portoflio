import React from 'react';
import { motion } from 'framer-motion';
import { FiBookOpen } from 'react-icons/fi';
import { portfolioData } from '../data/portfolioData';

export const Education: React.FC = () => {
  return (
    <section id="education" className="py-24 relative z-10 bg-gray-50/20 dark:bg-gray-900/10">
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
            My <span className="text-gradient-primary">Education</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "60px" }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-accent-indigo mx-auto mt-4 rounded-full"
          />
        </div>

        {/* Education Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Track Line */}
          <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-2 bottom-2 w-0.5 bg-gray-200 dark:bg-gray-800" />

          <div className="space-y-12">
            {portfolioData.education.map((edu, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <div
                  key={idx}
                  className={`relative flex flex-col md:flex-row items-stretch ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline Dot */}
                  <div className="timeline-dot top-6" />

                  {/* Spacer block */}
                  <div className="hidden md:block w-1/2" />

                  {/* Card Block */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? 40 : -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ type: 'spring', stiffness: 80, damping: 15 }}
                    className="w-full md:w-1/2 pl-12 pr-4 md:px-8 relative"
                  >
                    <div className="glass-card p-6 md:p-8 rounded-2xl border border-gray-200/50 dark:border-gray-800/40 relative hover:shadow-2xl transition-all duration-300">
                      
                      {/* Header block with degree & duration */}
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-4">
                        <div>
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-accent-indigo dark:text-accent-cyan uppercase tracking-wider mb-1">
                            <FiBookOpen className="w-3.5 h-3.5" />
                            {edu.institution}
                          </span>
                          <h3 className="text-lg md:text-xl font-display font-bold text-gray-900 dark:text-white leading-tight">
                            {edu.degree}
                          </h3>
                        </div>
                        <div className="flex flex-col items-end gap-1.5 shrink-0">
                          <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 px-3 py-1 rounded-full">
                            {edu.duration}
                          </span>
                          {edu.score && (
                            <span className="text-xs font-extrabold text-white bg-gradient-to-r from-accent-indigo to-accent-purple px-2.5 py-0.5 rounded-md">
                              {edu.score}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Detail overview */}
                      <p className="text-sm text-gray-650 dark:text-gray-450 leading-relaxed font-light">
                        {edu.details}
                      </p>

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
export default Education;
