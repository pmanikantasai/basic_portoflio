import React from 'react';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { FiCode, FiLayout, FiServer, FiBookOpen, FiCpu, FiTrendingUp } from 'react-icons/fi';
import { FaPython, FaReact } from 'react-icons/fa';

const pillars = [
  {
    icon: <FiLayout className="w-6 h-6 text-accent-indigo" />,
    title: "Full Stack Development",
    description: "End-to-end development of interactive applications using JavaScript, TypeScript, and modern ecosystem engines."
  },
  {
    icon: <FaPython className="w-6 h-6 text-accent-purple" />,
    title: "Python Development",
    description: "Deep automation script engineering, robust scraper structures, and scientific algorithm execution."
  },
  {
    icon: <FaReact className="w-6 h-6 text-accent-cyan" />,
    title: "MERN Stack",
    description: "Developing responsive frontends with React and scaling backends powered by Express, Node, and MongoDB."
  },
  {
    icon: <FiServer className="w-6 h-6 text-accent-emerald" />,
    title: "REST APIs",
    description: "Writing highly documented, secure APIs with fast routing, data validation, and database orchestration."
  },
  {
    icon: <FiCpu className="w-6 h-6 text-accent-purple" />,
    title: "AI & Machine Learning",
    description: "Integrating smart cognitive workflows using Keras, computer vision filters, and high-dimensional search indices."
  },
  {
    icon: <FiTrendingUp className="w-6 h-6 text-accent-indigo" />,
    title: "Problem Solving",
    description: "Analytical design approaches, structural algorithmic debugging, and optimization of resource pipelines."
  },
  {
    icon: <FiBookOpen className="w-6 h-6 text-accent-cyan" />,
    title: "Continuous Learning",
    description: "Proactive tracking of cutting-edge libraries, software engineering methodologies, and developer stacks."
  },
  {
    icon: <FiCode className="w-6 h-6 text-accent-emerald" />,
    title: "Clean Code Practices",
    description: "Strict alignment with DRY principles, descriptive structures, code linting guidelines, and optimization."
  }
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 100, damping: 15 }
  }
};

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 relative z-10">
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
            About <span className="text-gradient-primary">Me</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "60px" }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-accent-indigo mx-auto mt-4 rounded-full"
          />
        </div>

        {/* Bio Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 relative group"
          >
            {/* Visual Frame */}
            <div className="absolute -inset-2 bg-gradient-to-r from-accent-indigo to-accent-purple rounded-3xl blur opacity-30 group-hover:opacity-50 transition duration-1000" />
            <div className="relative glass-card rounded-2xl p-6 overflow-hidden flex justify-center items-center">
              <img
                src="https://github.com/pmanikantasai.png"
                alt="Pallapu Manikantasai"
                className="w-full max-w-[280px] h-auto rounded-xl shadow-lg border border-gray-200/50 dark:border-gray-800/40 hover:scale-105 transition-transform duration-500"
                onError={(e) => {
                  // fallback placeholder if git profile load fails
                  (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=60";
                }}
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 space-y-6"
          >
            <h3 className="text-2xl font-display font-semibold text-gray-800 dark:text-gray-100">
              Transforming Ideas into High-Performance Digital Solutions
            </h3>
            
            <p className="text-gray-650 dark:text-gray-400 leading-relaxed font-light">
              I am a Software Engineer based in India, with a robust toolkit across both frontend and backend development. Having solid foundations in Computer Science, my goal is always to design applications that are optimized, scalable, and highly interactive.
            </p>
            
            <p className="text-gray-650 dark:text-gray-400 leading-relaxed font-light">
              My core capability spans modern React workflows on the client, fast RESTful architectures on the server, and automation tasks built in Python. I also have a keen interest in Artificial Intelligence, utilizing computer vision filters and similarity lookup datasets to embed smart logic into standard web platforms.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4">
              <div>
                <span className="block text-xs uppercase tracking-wider text-gray-400 dark:text-gray-500 font-semibold">Location</span>
                <span className="text-sm font-medium text-gray-800 dark:text-gray-200">Andhra Pradesh, India</span>
              </div>
              <div>
                <span className="block text-xs uppercase tracking-wider text-gray-400 dark:text-gray-500 font-semibold">Interests</span>
                <span className="text-sm font-medium text-gray-800 dark:text-gray-200">AI/ML, Automation, Open Source</span>
              </div>
            </div>
          </motion.div>

        </div>

        {/* Technical Focus Grid */}
        <h4 className="text-lg uppercase tracking-wider font-semibold text-gray-400 dark:text-gray-500 mb-8 text-center">
          Core Technical Pillars
        </h4>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {pillars.map((pillar, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="glass-card p-6 rounded-2xl border border-gray-200/50 dark:border-gray-800/40 relative overflow-hidden group"
            >
              {/* Highlight bar */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent-indigo to-accent-purple transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              
              <div className="p-3 bg-gray-50 dark:bg-gray-900 rounded-xl w-fit mb-5 shadow-sm">
                {pillar.icon}
              </div>
              
              <h5 className="font-display font-semibold text-base text-gray-900 dark:text-white mb-2">
                {pillar.title}
              </h5>
              
              <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed font-light">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};
export default About;
