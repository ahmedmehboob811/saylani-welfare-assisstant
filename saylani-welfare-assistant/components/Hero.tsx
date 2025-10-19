
import React from 'react';

interface HeroProps {
  onRegisterClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onRegisterClick }) => {
  return (
    <section className="relative bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 flex flex-col md:flex-row items-center">
        <div className="md:w-1/2 text-center md:text-left">
          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-4">
            Serving Humanity, <span className="text-green-600">One Meal at a Time.</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-8">
            Join Saylani Welfare in our mission to eradicate hunger and empower communities through education and support.
          </p>
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 justify-center md:justify-start">
            <button 
              onClick={onRegisterClick}
              className="bg-green-600 text-white font-bold py-3 px-8 rounded-full hover:bg-green-700 transition duration-300 ease-in-out transform hover:scale-105 shadow-lg">
              Register for IT Course
            </button>
            <a href="https://www.saylaniwelfare.com/en/donate" target="_blank" rel="noopener noreferrer"
              className="bg-gray-200 text-gray-800 font-bold py-3 px-8 rounded-full hover:bg-gray-300 transition duration-300 ease-in-out transform hover:scale-105 shadow-lg">
              Donate Now
            </a>
          </div>
        </div>
        <div className="md:w-1/2 mt-12 md:mt-0 flex justify-center">
          <img src="https://picsum.photos/seed/saylani/600/500" alt="Saylani Welfare" className="rounded-lg shadow-2xl" />
        </div>
      </div>
    </section>
  );
};
