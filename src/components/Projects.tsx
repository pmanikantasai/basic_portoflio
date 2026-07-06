import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaStar, FaCalendarAlt, FaSearch } from 'react-icons/fa';
import { useGitHubData } from '../hooks/useGitHubData';
import type { Project } from '../data/portfolioData';

const categories = ["All", "Python", "React/Web", "AI/ML", "Backend"];

export const Projects: React.FC = () => {
  const { projects, loading } = useGitHubData();
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filterProject = (project: Project) => {
    // 1. Text Search Filter
    const matchesSearch = project.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          project.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (!matchesSearch) return false;

    // 2. Category Tab Filter
    if (activeCategory === "All") return true;

    const topics = project.topics;
    
    if (activeCategory === "Python") {
      return topics.includes("python") || topics.includes("django") || topics.includes("flask");
    }
    if (activeCategory === "React/Web") {
      return topics.includes("react") || topics.includes("javascript") || topics.includes("typescript") || topics.includes("html") || topics.includes("css") || topics.includes("tailwind-css");
    }
    if (activeCategory === "AI/ML") {
      return topics.includes("keras") || topics.includes("opencv") || topics.includes("faiss") || topics.includes("nlp") || topics.includes("computer-vision") || topics.includes("data-science");
    }
    if (activeCategory === "Backend") {
      return topics.includes("nodejs") || topics.includes("node") || topics.includes("express") || topics.includes("mongodb") || topics.includes("mysql") || topics.includes("postgresql") || topics.includes("rest-api");
    }

    return true;
  };

  const filteredProjects = projects.filter(filterProject);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  };

  return (
    <section id="projects" className="py-24 relative z-10">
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
            Featured <span className="text-gradient-primary">Projects</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "60px" }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-accent-indigo mx-auto mt-4 rounded-full"
          />
        </div>

        {/* Filter and Search Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12 max-w-5xl mx-auto">
          {/* Categories Tab selectors */}
          <div className="flex flex-wrap items-center gap-2 order-2 md:order-1">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
                  activeCategory === cat
                    ? 'bg-accent-indigo text-white shadow-md'
                    : 'bg-white dark:bg-gray-950 border border-gray-200/50 dark:border-gray-800/40 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search box input */}
          <div className="relative w-full md:w-72 order-1 md:order-2">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
              <FaSearch className="w-4 h-4" />
            </span>
            <input
              type="text"
              placeholder="Search projects..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-sm bg-white dark:bg-gray-950 border border-gray-200/50 dark:border-gray-800/40 rounded-full focus:outline-none focus:ring-2 focus:ring-accent-indigo text-gray-800 dark:text-gray-100 shadow-inner"
            />
          </div>
        </div>

        {/* Loading Spinner */}
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="w-10 h-10 border-4 border-accent-indigo border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          /* Projects grid list */
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  key={project.id}
                  className="glass-card rounded-3xl overflow-hidden border border-gray-200/50 dark:border-gray-800/40 flex flex-col justify-between group hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300"
                >
                  {/* Project thumbnail */}
                  <div className="relative h-44 overflow-hidden bg-gray-100 dark:bg-gray-950">
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 to-transparent z-10" />
                    {project.image && (
                      <img
                        src={project.image}
                        alt={project.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        loading="lazy"
                      />
                    )}
                    {/* Stars count indicator */}
                    {project.stargazers_count > 0 && (
                      <span className="absolute top-4 right-4 z-20 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/50 text-yellow-400 text-xs font-bold backdrop-blur-sm border border-white/10">
                        <FaStar className="w-3.5 h-3.5" />
                        {project.stargazers_count}
                      </span>
                    )}
                  </div>

                  {/* Card descriptions */}
                  <div className="p-6 flex-grow flex flex-col justify-between">
                    <div>
                      <h3 className="font-display font-extrabold text-lg text-gray-900 dark:text-white mb-2 leading-snug group-hover:text-accent-indigo dark:group-hover:text-accent-cyan transition-colors">
                        {project.name.replace(/-/g, ' ')}
                      </h3>
                      <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed mb-6 font-light line-clamp-3">
                        {project.description}
                      </p>
                    </div>

                    <div>
                      {/* Topics/Skills tags */}
                      <div className="flex flex-wrap gap-1.5 mb-6">
                        {project.topics.slice(0, 4).map((topic) => (
                          <span
                            key={topic}
                            className="text-[10px] font-bold uppercase tracking-wider text-accent-indigo dark:text-accent-cyan bg-accent-indigo/5 px-2.5 py-0.5 rounded-md"
                          >
                            {topic}
                          </span>
                        ))}
                      </div>

                      {/* Footer detail and navigation anchors */}
                      <div className="flex items-center justify-between pt-4 border-t border-gray-155 dark:border-gray-800/40">
                        <div className="flex items-center gap-1.5 text-xs text-gray-400 dark:text-gray-500">
                          <FaCalendarAlt className="w-3 h-3" />
                          <span>{formatDate(project.updated_at)}</span>
                        </div>

                        <div className="flex items-center gap-3">
                          <a
                            href={project.html_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 rounded-xl text-gray-600 dark:text-gray-400 hover:text-accent-indigo dark:hover:text-accent-cyan hover:bg-gray-100 dark:hover:bg-gray-900 transition-colors"
                            title="View GitHub Repository"
                          >
                            <FaGithub className="w-5 h-5" />
                          </a>
                          {project.homepage && (
                            <a
                              href={project.homepage}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-2 rounded-xl text-gray-600 dark:text-gray-400 hover:text-accent-indigo dark:hover:text-accent-cyan hover:bg-gray-100 dark:hover:bg-gray-900 transition-colors"
                              title="Live Demo"
                            >
                              <FaExternalLinkAlt className="w-4 h-4" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
              
              {/* Empty state placeholder */}
              {filteredProjects.length === 0 && (
                <div className="col-span-full text-center py-12">
                  <p className="text-gray-400 dark:text-gray-500 font-medium">No projects found matching the criteria.</p>
                </div>
              )}
            </AnimatePresence>
          </motion.div>
        )}

      </div>
    </section>
  );
};
export default Projects;
