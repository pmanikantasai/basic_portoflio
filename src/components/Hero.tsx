import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaFileDownload } from 'react-icons/fa';
import { FiArrowRight } from 'react-icons/fi';
import { portfolioData } from '../data/portfolioData';

const roles = ["Full Stack Developer", "Python Developer", "AI Enthusiast"];

export const Hero: React.FC = () => {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const fullText = roles[currentRoleIndex];
    let timer: number;
    
    const tick = () => {
      if (!isDeleting) {
        setCurrentText(fullText.substring(0, currentText.length + 1));
        if (currentText === fullText) {
          timer = setTimeout(() => setIsDeleting(true), 2000);
          return;
        }
      } else {
        setCurrentText(fullText.substring(0, currentText.length - 1));
        if (currentText === '') {
          setIsDeleting(false);
          setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
          return;
        }
      }
      
      const speed = isDeleting ? 40 : 80;
      timer = setTimeout(tick, speed);
    };

    timer = setTimeout(tick, 100);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentRoleIndex]);

  const handleDownloadResume = () => {
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(`
        <!DOCTYPE html>
        <html>
          <head>
            <title>Resume - ${portfolioData.name}</title>
            <style>
              body { font-family: 'Inter', system-ui, -apple-system, sans-serif; color: #1F2937; margin: 40px; line-height: 1.6; }
              .header { border-bottom: 2px solid #E5E7EB; padding-bottom: 20px; margin-bottom: 25px; }
              h1 { font-size: 28px; margin: 0 0 5px 0; color: #111827; font-weight: 700; letter-spacing: -0.025em; }
              .subtitle { font-size: 15px; color: #4B5563; margin-bottom: 10px; font-weight: 500; text-transform: uppercase; letter-spacing: 0.05em; }
              .contact-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; font-size: 13px; color: #4B5563; }
              .contact-grid a { color: #6366F1; text-decoration: none; }
              h2 { font-size: 16px; border-bottom: 1.5px solid #1F2937; padding-bottom: 4px; margin-top: 25px; text-transform: uppercase; letter-spacing: 0.05em; font-weight: 600; color: #111827; }
              .summary { font-size: 13.5px; color: #374151; }
              .item { margin-bottom: 18px; page-break-inside: avoid; }
              .item-header { display: flex; justify-content: space-between; font-weight: 600; font-size: 14.5px; color: #111827; margin-bottom: 2px; }
              .item-comp { font-size: 13.5px; color: #4B5563; font-style: italic; margin-bottom: 6px; }
              ul { margin: 0 0 0 16px; padding: 0; }
              li { margin-bottom: 4px; font-size: 13px; color: #374151; }
              .skills-section { font-size: 13px; color: #374151; }
              .skills-section strong { color: #111827; }
              @media print {
                body { margin: 20px; font-size: 12px; }
                h2 { margin-top: 15px; }
              }
            </style>
          </head>
          <body>
            <div class="header">
              <h1>${portfolioData.name}</h1>
              <div class="subtitle">${portfolioData.title}</div>
              <div class="contact-grid">
                <div>Email: <a href="mailto:${portfolioData.email}">${portfolioData.email}</a></div>
                <div>Phone: ${portfolioData.phone}</div>
                <div>GitHub: <a href="${portfolioData.github}" target="_blank">${portfolioData.github}</a></div>
                <div>LinkedIn: <a href="${portfolioData.linkedin}" target="_blank">${portfolioData.linkedin}</a></div>
              </div>
            </div>
            
            <h2>Professional Summary</h2>
            <p class="summary">${portfolioData.summary}</p>
            
            <h2>Work Experience</h2>
            ${portfolioData.experiences.map(exp => `
              <div class="item">
                <div class="item-header">
                  <span>${exp.role}</span>
                  <span>${exp.duration}</span>
                </div>
                <div class="item-comp">${exp.company}</div>
                <ul>
                  ${exp.description.map(desc => `<li>${desc}</li>`).join('')}
                </ul>
              </div>
            `).join('')}
            
            <h2>Education</h2>
            ${portfolioData.education.map(edu => `
              <div class="item">
                <div class="item-header">
                  <span>${edu.degree}</span>
                  <span>${edu.duration}</span>
                </div>
                <div class="item-comp">${edu.institution} — ${edu.score || ''}</div>
                <p style="font-size: 13px; margin: 4px 0 0 0; color: #4B5563;">${edu.details}</p>
              </div>
            `).join('')}

            <h2>Technical Skills</h2>
            <div class="skills-section">
              <p><strong>Frontend Development:</strong> React, JavaScript (ES6+), TypeScript, HTML5, CSS3, Tailwind CSS, Bootstrap</p>
              <p style="margin: 6px 0;"><strong>Backend Development & Databases:</strong> Python, Node.js, Express.js, MongoDB, MySQL, REST APIs</p>
              <p><strong>AI & Tools:</strong> Keras, OpenCV, FAISS, Git, GitHub, VS Code, Postman, Docker (Basics), CI/CD (Basics)</p>
            </div>
            
            <script>
              window.onload = function() {
                setTimeout(function() {
                  window.print();
                }, 300);
              };
            </script>
          </body>
        </html>
      `);
      printWindow.document.close();
    }
  };

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center text-center">
        
        {/* Entrance Intro tag */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent-indigo/20 bg-accent-indigo/5 text-accent-indigo dark:text-accent-cyan text-xs font-semibold uppercase tracking-wider mb-6 backdrop-blur-sm"
        >
          <span className="w-2 h-2 rounded-full bg-accent-emerald animate-pulse-slow" />
          Available for Opportunities
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-4xl sm:text-6xl md:text-7xl font-display font-extrabold tracking-tight mb-4"
        >
          Hi, I'm <span className="text-gradient-primary">{portfolioData.name}</span>
        </motion.h1>

        {/* Role Typewriter */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-xl sm:text-3xl md:text-4xl font-display font-medium text-gray-700 dark:text-gray-200 mb-6 min-h-[40px] md:min-h-[50px] flex items-center justify-center"
        >
          <span>I'm a&nbsp;</span>
          <span className="text-accent-indigo dark:text-accent-cyan border-r-2 border-accent-indigo dark:border-accent-cyan pr-1 animate-pulse-slow">
            {currentText}
          </span>
        </motion.div>

        {/* Professional Summary */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="max-w-2xl text-base sm:text-lg text-gray-600 dark:text-gray-400 mb-10 leading-relaxed font-light"
        >
          "{portfolioData.summary}"
        </motion.p>

        {/* Buttons / Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-12"
        >
          <button
            onClick={() => handleScrollTo('projects')}
            className="btn-gradient"
          >
            View Projects <FiArrowRight className="w-4 h-4" />
          </button>
          
          <button
            onClick={handleDownloadResume}
            className="btn-outline text-gray-700 dark:text-gray-200"
          >
            Download Resume <FaFileDownload className="w-4 h-4" />
          </button>

          <button
            onClick={() => handleScrollTo('contact')}
            className="btn-outline text-gray-700 dark:text-gray-200 hover:text-accent-indigo dark:hover:text-accent-cyan"
          >
            Contact Me
          </button>
        </motion.div>

        {/* Social Icons Links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex items-center gap-6"
        >
          <a
            href={portfolioData.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-xl border border-gray-200/50 dark:border-gray-800/40 bg-white/40 dark:bg-gray-950/20 text-gray-600 dark:text-gray-400 hover:text-accent-indigo dark:hover:text-accent-cyan hover:-translate-y-1 active:scale-95 transition-all duration-300 shadow-md"
            aria-label="GitHub Profile"
          >
            <FaGithub className="w-6 h-6" />
          </a>
          <a
            href={portfolioData.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-xl border border-gray-200/50 dark:border-gray-800/40 bg-white/40 dark:bg-gray-950/20 text-gray-600 dark:text-gray-400 hover:text-accent-indigo dark:hover:text-accent-cyan hover:-translate-y-1 active:scale-95 transition-all duration-300 shadow-md"
            aria-label="LinkedIn Profile"
          >
            <FaLinkedin className="w-6 h-6" />
          </a>
        </motion.div>

      </div>
    </section>
  );
};
export default Hero;
