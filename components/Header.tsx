
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-primary shadow-md w-full">
      <div className="container mx-auto px-4 md:px-8 py-4">
        <h1 className="text-3xl font-bold text-white">
          AI Resume Analyzer
        </h1>
        <p className="text-light text-opacity-90">Get instant feedback to land your dream job</p>
      </div>
    </header>
  );
};

export default Header;
