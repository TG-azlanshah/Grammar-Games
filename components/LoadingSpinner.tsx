
import React from 'react';

const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center">
        <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-yellow-400"></div>
        <p className="mt-4 text-yellow-300">Summoning the Block Master...</p>
    </div>
  );
};

export default LoadingSpinner;
