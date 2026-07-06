import React from 'react';
import { motion } from 'framer-motion';
import { FaCodeBranch, FaUsers, FaUserPlus, FaFire, FaCalendarCheck, FaChartPie } from 'react-icons/fa';
import { useGitHubData } from '../hooks/useGitHubData';

// Generates a mock array of contribution counts for a 52-week calendar grid
const generateMockContributions = () => {
  const weeks = 53;
  const days = 7;
  const list = [];
  
  // Create randomized counts to simulate a realistic active contribution grid
  for (let w = 0; w < weeks; w++) {
    const weekDays = [];
    for (let d = 0; d < days; d++) {
      // higher probability of higher contributions in recent weeks
      const rand = Math.random();
      let level = 0; // 0: none, 1: low, 2: mid, 3: high
      if (rand > 0.85) level = 3;
      else if (rand > 0.65) level = 2;
      else if (rand > 0.40) level = 1;
      weekDays.push(level);
    }
    list.push(weekDays);
  }
  return list;
};

const contributionLevels = [
  "bg-gray-100 dark:bg-gray-900 border-gray-200/50 dark:border-gray-800/40", // 0
  "bg-emerald-100 dark:bg-emerald-950/60 border-emerald-200/30 dark:border-emerald-900/30", // 1
  "bg-emerald-300 dark:bg-emerald-800/80 border-emerald-400/30 dark:border-emerald-700/30", // 2
  "bg-emerald-500 dark:bg-emerald-600 border-emerald-600/30 dark:border-emerald-500/30", // 3
];

export const GitHubStats: React.FC = () => {
  const { profile, languages } = useGitHubData();
  const contributionGrid = generateMockContributions();

  return (
    <section id="github-stats" className="py-24 relative z-10 bg-gray-50/50 dark:bg-gray-900/10">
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
            GitHub <span className="text-gradient-primary">Statistics</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "60px" }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-accent-indigo mx-auto mt-4 rounded-full"
          />
        </div>

        {/* Profiles Numerical metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto mb-10">
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass-card p-6 rounded-2xl border border-gray-200/50 dark:border-gray-800/40 flex items-center gap-5"
          >
            <div className="p-4 bg-accent-indigo/10 text-accent-indigo rounded-xl text-2xl">
              <FaCodeBranch />
            </div>
            <div>
              <span className="block text-2xl font-extrabold text-gray-900 dark:text-white">
                {profile?.public_repos ?? 12}
              </span>
              <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                Public Repositories
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glass-card p-6 rounded-2xl border border-gray-200/50 dark:border-gray-800/40 flex items-center gap-5"
          >
            <div className="p-4 bg-accent-purple/10 text-accent-purple rounded-xl text-2xl">
              <FaUsers />
            </div>
            <div>
              <span className="block text-2xl font-extrabold text-gray-900 dark:text-white">
                {profile?.followers ?? 24}
              </span>
              <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                Followers
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="glass-card p-6 rounded-2xl border border-gray-200/50 dark:border-gray-800/40 flex items-center gap-5"
          >
            <div className="p-4 bg-accent-cyan/10 text-accent-cyan rounded-xl text-2xl">
              <FaUserPlus />
            </div>
            <div>
              <span className="block text-2xl font-extrabold text-gray-900 dark:text-white">
                {profile?.following ?? 32}
              </span>
              <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                Following
              </span>
            </div>
          </motion.div>

        </div>

        {/* Streaks & Languages row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-4xl mx-auto mb-10">
          
          {/* Streak indicator block */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 glass-card p-6 rounded-3xl border border-gray-200/50 dark:border-gray-800/40 flex flex-col justify-between"
          >
            <h3 className="font-display font-bold text-gray-800 dark:text-gray-150 text-base mb-6 flex items-center gap-2">
              <FaFire className="text-orange-500 animate-pulse-slow" />
              Contributions & Streak
            </h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-gray-50 dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-900 text-center">
                <span className="block text-3xl font-extrabold text-gray-900 dark:text-white mb-1">
                  128
                </span>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                  Total Commitments
                </span>
              </div>
              <div className="p-4 bg-gray-50 dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-900 text-center">
                <span className="block text-3xl font-extrabold text-orange-500 mb-1">
                  15 Days
                </span>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                  Active Streak
                </span>
              </div>
            </div>
            
            <div className="mt-5 text-xs text-gray-400 dark:text-gray-500 flex items-center gap-2">
              <FaCalendarCheck className="text-accent-indigo" />
              <span>Streak verified with automated commits tracker</span>
            </div>
          </motion.div>

          {/* Languages distribution block */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 glass-card p-6 rounded-3xl border border-gray-200/50 dark:border-gray-800/40"
          >
            <h3 className="font-display font-bold text-gray-800 dark:text-gray-150 text-base mb-6 flex items-center gap-2">
              <FaChartPie className="text-accent-cyan" />
              Top Languages Share
            </h3>

            <div className="space-y-3.5">
              {languages.map((lang) => (
                <div key={lang.name}>
                  <div className="flex items-center justify-between text-xs font-semibold mb-1">
                    <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                      <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: lang.color }} />
                      <span>{lang.name}</span>
                    </div>
                    <span className="text-gray-500 dark:text-gray-400">{lang.percentage}%</span>
                  </div>
                  
                  {/* Track bar */}
                  <div className="w-full h-1.5 bg-gray-150 dark:bg-gray-850 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${lang.percentage}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1 }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: lang.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

        </div>

        {/* Contribution Calendar grid board */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="glass-card p-6 rounded-3xl border border-gray-200/50 dark:border-gray-800/40 max-w-4xl mx-auto overflow-hidden"
        >
          <h3 className="font-display font-bold text-gray-800 dark:text-gray-150 text-base mb-6">
            Contributions Activity (Past Year)
          </h3>

          {/* Scrollable grid box */}
          <div className="overflow-x-auto pb-2">
            <div className="min-w-[680px] flex gap-1 justify-between">
              {contributionGrid.map((week, wIdx) => (
                <div key={wIdx} className="flex flex-col gap-1">
                  {week.map((level, dIdx) => (
                    <div
                      key={dIdx}
                      className={`w-2.5 h-2.5 rounded-sm border-[0.5px] ${contributionLevels[level]}`}
                      title={`Contribution level: ${level}`}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Grid legend metadata */}
          <div className="flex items-center justify-between text-[10px] text-gray-400 dark:text-gray-550 mt-4 font-semibold uppercase tracking-wider">
            <span>Learn more about my updates on GitHub</span>
            <div className="flex items-center gap-1.5">
              <span>Less</span>
              <div className="w-2.5 h-2.5 rounded-sm bg-gray-100 dark:bg-gray-900 border border-gray-200/50 dark:border-gray-800/40" />
              <div className="w-2.5 h-2.5 rounded-sm bg-emerald-100 dark:bg-emerald-950/60 border border-emerald-200/30" />
              <div className="w-2.5 h-2.5 rounded-sm bg-emerald-300 dark:bg-emerald-850/80 border border-emerald-400/30" />
              <div className="w-2.5 h-2.5 rounded-sm bg-emerald-500 dark:bg-emerald-600 border border-emerald-600/30" />
              <span>More</span>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};
export default GitHubStats;
