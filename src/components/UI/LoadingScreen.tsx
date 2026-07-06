import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const LoadingScreen: React.FC = () => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    // Disable scrolling when loading
    document.body.style.overflow = 'hidden';
    
    const timer = setTimeout(() => {
      setVisible(false);
      document.body.style.overflow = 'unset';
    }, 1800);

    return () => {
      document.body.style.overflow = 'unset';
      clearTimeout(timer);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 bg-[#0A0E1A] z-[99999] flex flex-col items-center justify-center text-white"
          exit={{ 
            opacity: 0,
            y: -50,
            transition: { duration: 0.5, ease: [0.43, 0.13, 0.23, 0.96] } 
          }}
        >
          <div className="flex flex-col items-center px-4 text-center">
            {/* Spinning Abstract Cube or Ring */}
            <motion.div
              className="w-16 h-16 rounded-2xl border-4 border-accent-indigo border-t-accent-cyan mb-6"
              animate={{ rotate: 360, borderRadius: ["20%", "50%", "20%"] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: "linear" }}
            />
            
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-3xl md:text-5xl font-display font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-accent-indigo via-accent-purple to-accent-cyan mb-3"
            >
              PALLAPU MANIKANTASAI
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="text-sm tracking-[0.2em] font-medium text-gray-400 mb-8 uppercase"
            >
              Full Stack Developer | Python Developer
            </motion.p>
            
            {/* Loading Bar */}
            <div className="w-[200px] h-[3px] bg-gray-800/80 rounded-full overflow-hidden relative">
              <motion.div
                className="absolute top-0 bottom-0 left-0 w-[40%] bg-gradient-to-r from-accent-indigo via-accent-purple to-accent-cyan rounded-full"
                animate={{
                  left: ['-40%', '100%']
                }}
                transition={{
                  repeat: Infinity,
                  duration: 1.2,
                  ease: 'easeInOut'
                }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
export default LoadingScreen;
