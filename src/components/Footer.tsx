import React from 'react';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import { portfolioData } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-gray-200/50 dark:border-gray-800/40 bg-white/40 dark:bg-gray-950/20 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
        
        {/* Attribution / Signature */}
        <div>
          <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">
            Designed & Developed by <span className="font-semibold text-gray-800 dark:text-gray-100 hover:text-accent-indigo dark:hover:text-accent-cyan transition-colors">{portfolioData.name}</span>
          </p>
          <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
            &copy; {currentYear} PM.DEV. All rights reserved.
          </p>
        </div>

        {/* Quick Icon Links */}
        <div className="flex items-center space-x-5">
          <a
            href={portfolioData.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-full bg-gray-150 dark:bg-gray-900 text-gray-600 dark:text-gray-400 hover:text-accent-indigo dark:hover:text-accent-cyan hover:scale-110 active:scale-95 transition-all duration-300 shadow-md"
            aria-label="GitHub Profile"
          >
            <FaGithub className="w-5 h-5" />
          </a>
          <a
            href={portfolioData.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-full bg-gray-150 dark:bg-gray-900 text-gray-600 dark:text-gray-400 hover:text-accent-indigo dark:hover:text-accent-cyan hover:scale-110 active:scale-95 transition-all duration-300 shadow-md"
            aria-label="LinkedIn Profile"
          >
            <FaLinkedin className="w-5 h-5" />
          </a>
          <a
            href={`mailto:${portfolioData.email}`}
            className="p-2.5 rounded-full bg-gray-150 dark:bg-gray-900 text-gray-600 dark:text-gray-400 hover:text-accent-indigo dark:hover:text-accent-cyan hover:scale-110 active:scale-95 transition-all duration-300 shadow-md"
            aria-label="Email Link"
          >
            <FaEnvelope className="w-5 h-5" />
          </a>
        </div>
        
      </div>
    </footer>
  );
};
export default Footer;
