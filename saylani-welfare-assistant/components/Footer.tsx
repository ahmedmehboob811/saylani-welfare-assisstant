
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="container mx-auto py-6 px-4 sm:px-6 lg:px-8 text-center text-gray-500">
        <p>&copy; {new Date().getFullYear()} Saylani Welfare Trust. All Rights Reserved.</p>
        <p className="mt-1">Designed with care for a better world.</p>
      </div>
    </footer>
  );
};
