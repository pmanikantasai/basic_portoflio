import React from 'react';

export const BackgroundBlobs: React.FC = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {/* Blob 1: Purple-Indigo */}
      <div className="absolute top-[10%] -left-[10%] w-[250px] md:w-[600px] h-[250px] md:h-[600px] rounded-full bg-accent-purple/10 dark:bg-accent-purple/5 blur-[80px] md:blur-[130px] animate-blob" />
      
      {/* Blob 2: Indigo-Cyan */}
      <div className="absolute top-[40%] -right-[10%] w-[200px] md:w-[500px] h-[200px] md:h-[500px] rounded-full bg-accent-indigo/10 dark:bg-accent-indigo/5 blur-[85px] md:blur-[140px] animate-blob" style={{ animationDelay: '2.5s' }} />
      
      {/* Blob 3: Cyan-Emerald */}
      <div className="absolute bottom-[10%] left-[15%] w-[250px] md:w-[550px] h-[250px] md:h-[550px] rounded-full bg-accent-cyan/10 dark:bg-accent-cyan/5 blur-[80px] md:blur-[120px] animate-blob" style={{ animationDelay: '5s' }} />
    </div>
  );
};
export default BackgroundBlobs;
