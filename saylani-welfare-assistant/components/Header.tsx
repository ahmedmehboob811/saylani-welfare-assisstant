
import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-md sticky top-0 z-40">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <a href="/" className="flex items-center space-x-2">
              <svg className="h-10 w-10 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
              <span className="text-2xl font-bold text-gray-800">Saylani Welfare</span>
            </a>
          </div>
          <nav className="hidden md:flex space-x-8">
            <a href="#" className="text-gray-600 hover:text-green-600 transition duration-150 ease-in-out">Home</a>
            <a href="#" className="text-gray-600 hover:text-green-600 transition duration-150 ease-in-out">About</a>
            <a href="#" className="text-gray-600 hover:text-green-600 transition duration-150 ease-in-out">Services</a>
            <a href="#" className="text-gray-600 hover:text-green-600 transition duration-150 ease-in-out">Contact</a>
          </nav>
        </div>
      </div>
    </header>
  );
};
