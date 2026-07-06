import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { FiSun, FiMoon } from 'react-icons/fi';

export const ThemeToggle: React.FC = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="p-2.5 rounded-full border border-gray-200/60 dark:border-gray-850/60 bg-white/50 dark:bg-gray-900/50 backdrop-blur-md shadow-lg hover:scale-110 active:scale-95 transition-all duration-300 text-gray-800 dark:text-gray-100"
      aria-label="Toggle theme"
    >
      {theme === 'light' ? <FiMoon className="w-5 h-5" /> : <FiSun className="w-5 h-5" />}
    </button>
  );
};
export default ThemeToggle;
