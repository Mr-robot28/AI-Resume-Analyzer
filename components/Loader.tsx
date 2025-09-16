
import React from 'react';

interface LoaderProps {
  message: string;
}

const Loader: React.FC<LoaderProps> = ({ message }) => {
  return (
    <div className="flex flex-col items-center justify-center h-full min-h-[400px] text-center">
      <div className="w-16 h-16 border-4 border-accent border-t-transparent rounded-full animate-spin mb-6"></div>
      <h3 className="text-xl font-bold text-primary mb-2">Analyzing Your Resume...</h3>
      <p className="text-gray-600 animate-pulse">{message}</p>
    </div>
  );
};

export default Loader;
