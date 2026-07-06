import React from 'react';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { FiAward, FiExternalLink } from 'react-icons/fi';
import { portfolioData } from '../data/portfolioData';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const cardVariants: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { type: 'spring', stiffness: 100, damping: 15 }
  }
};

export const Certifications: React.FC = () => {
  return (
    <section id="certifications" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight text-gray-900 dark:text-white"
          >
            My <span className="text-gradient-primary">Certifications</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "60px" }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-accent-indigo mx-auto mt-4 rounded-full"
          />
        </div>

        {/* Certifications Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {portfolioData.certifications.map((cert, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="glass-card p-6 rounded-2xl border border-gray-200/50 dark:border-gray-800/40 relative overflow-hidden group flex flex-col justify-between"
            >
              {/* Decorative top right badge border */}
              <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-accent-indigo to-accent-purple opacity-5 dark:opacity-10 rounded-bl-full pointer-events-none" />

              <div>
                {/* Award icon badge */}
                <div className="p-3 bg-gray-50 dark:bg-gray-950 rounded-xl text-accent-indigo dark:text-accent-cyan w-fit mb-5 shadow-sm text-2xl group-hover:scale-110 transition-transform duration-300">
                  <FiAward />
                </div>

                <h3 className="font-display font-bold text-gray-900 dark:text-white text-base leading-snug mb-1 group-hover:text-accent-indigo dark:group-hover:text-accent-cyan transition-colors">
                  {cert.title}
                </h3>
                
                <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-4">
                  {cert.issuer}
                </p>
              </div>

              <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-155 dark:border-gray-800/50 text-xs text-gray-400 dark:text-gray-500 font-medium">
                <span>{cert.date}</span>
                {cert.link && cert.link !== '#' && (
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-accent-indigo dark:text-accent-cyan hover:underline"
                  >
                    Verify <FiExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};
export default Certifications;
