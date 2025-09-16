
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 text-white w-full mt-12 py-4">
      <div className="container mx-auto px-4 md:px-8 text-center">
        <p>&copy; {new Date().getFullYear()} AI Resume Analyzer. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
