import React, { useState } from 'react';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { 
  FaReact, FaJs, FaHtml5, FaCss3Alt, FaBootstrap, 
  FaPython, FaNodeJs, FaGitAlt, FaGithub, FaDocker 
} from 'react-icons/fa';
import { 
  SiTypescript, SiTailwindcss, SiExpress, 
  SiMongodb, SiMysql, SiKeras, SiOpencv, SiPostman
} from 'react-icons/si';
import { DiVisualstudio } from 'react-icons/di';
import { FiCpu, FiSettings } from 'react-icons/fi';

interface Skill {
  name: string;
  level: number;
  icon: React.ReactNode;
}

interface SkillGroups {
  [key: string]: Skill[];
}

const skillData: SkillGroups = {
  Frontend: [
    { name: "React", level: 90, icon: <FaReact className="text-[#61DAFB]" /> },
    { name: "TypeScript", level: 85, icon: <SiTypescript className="text-[#3178C6]" /> },
    { name: "JavaScript", level: 90, icon: <FaJs className="text-[#F7DF1E]" /> },
    { name: "HTML5", level: 95, icon: <FaHtml5 className="text-[#E34C26]" /> },
    { name: "CSS3", level: 90, icon: <FaCss3Alt className="text-[#1572B6]" /> },
    { name: "Tailwind CSS", level: 90, icon: <SiTailwindcss className="text-[#06B6D4]" /> },
    { name: "Bootstrap", level: 80, icon: <FaBootstrap className="text-[#7952B3]" /> }
  ],
  Backend: [
    { name: "Python", level: 90, icon: <FaPython className="text-[#3776AB]" /> },
    { name: "Node.js", level: 85, icon: <FaNodeJs className="text-[#339933]" /> },
    { name: "Express.js", level: 85, icon: <SiExpress className="text-gray-500 dark:text-gray-400" /> }
  ],
  Database: [
    { name: "MongoDB", level: 88, icon: <SiMongodb className="text-[#47A248]" /> },
    { name: "MySQL", level: 85, icon: <SiMysql className="text-[#4479A1]" /> }
  ],
  "AI & ML": [
    { name: "Keras", level: 75, icon: <SiKeras className="text-[#D00000]" /> },
    { name: "OpenCV", level: 80, icon: <SiOpencv className="text-[#5C3EE8]" /> },
    { name: "FAISS", level: 78, icon: <FiCpu className="text-accent-indigo" /> }
  ],
  Tools: [
    { name: "Git", level: 90, icon: <FaGitAlt className="text-[#F05032]" /> },
    { name: "GitHub", level: 90, icon: <FaGithub className="text-gray-800 dark:text-white" /> },
    { name: "VS Code", level: 95, icon: <DiVisualstudio className="text-[#007ACC]" /> },
    { name: "Postman", level: 88, icon: <SiPostman className="text-[#FF6C37]" /> },
    { name: "Docker (Basics)", level: 65, icon: <FaDocker className="text-[#2496ED]" /> },
    { name: "CI/CD (Basics)", level: 60, icon: <FiSettings className="text-gray-500" /> }
  ]
};

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.05 }
  }
};

const skillItemVariants: Variants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { type: 'spring', stiffness: 100, damping: 15 }
  }
};

export const Skills: React.FC = () => {
  const [activeGroup, setActiveGroup] = useState<string>("Frontend");
  const categories = Object.keys(skillData);

  return (
    <section id="skills" className="py-24 relative z-10 bg-gray-50/50 dark:bg-gray-900/10">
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
            My <span className="text-gradient-primary">Skills</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "60px" }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-accent-indigo mx-auto mt-4 rounded-full"
          />
        </div>

        {/* Categories Tab selector */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveGroup(cat)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold tracking-wide transition-all duration-350 ${
                activeGroup === cat
                  ? 'bg-accent-indigo text-white shadow-lg shadow-indigo-500/20'
                  : 'bg-white dark:bg-gray-950 border border-gray-200/50 dark:border-gray-800/40 text-gray-650 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-900'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skills Track List */}
        <motion.div
          key={activeGroup}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto"
        >
          {skillData[activeGroup].map((skill) => (
            <motion.div
              key={skill.name}
              variants={skillItemVariants}
              className="glass-card p-5 rounded-2xl border border-gray-200/50 dark:border-gray-800/40 relative overflow-hidden group"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-gray-50 dark:bg-gray-950 rounded-lg text-xl shadow-inner">
                    {skill.icon}
                  </div>
                  <span className="font-display font-bold text-gray-800 dark:text-gray-200">
                    {skill.name}
                  </span>
                </div>
                <span className="text-sm font-semibold text-accent-indigo dark:text-accent-cyan">
                  {skill.level}%
                </span>
              </div>
              
              {/* Level track bar */}
              <div className="w-full h-2.5 bg-gray-150 dark:bg-gray-800 rounded-full overflow-hidden relative">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
                  className="h-full rounded-full bg-gradient-to-r from-accent-indigo via-accent-purple to-accent-cyan"
                />
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};
export default Skills;
