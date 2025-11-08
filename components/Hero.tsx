
import React from 'react';

interface HeroProps {
  onDonateClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onDonateClick }) => {
  return (
    <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center text-center text-white">
      <div className="absolute inset-0 bg-black opacity-50"></div>
      <img 
        src="https://picsum.photos/seed/hope/1600/900?grayscale&blur=2" 
        alt="People helping each other" 
        className="absolute inset-0 w-full h-full object-cover" 
      />
      <div className="relative z-10 px-4">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight mb-4">
          For Each Other
        </h1>
        <p className="text-lg md:text-2xl font-light mb-8 max-w-3xl mx-auto">
          Making the world a better place for everyone. Your contribution can change lives.
        </p>
        <button
          onClick={onDonateClick}
          className="px-8 py-4 text-lg font-bold text-white bg-orange-500 rounded-full shadow-lg hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-orange-500 transition-transform transform hover:scale-105"
        >
          Make a Difference
        </button>
      </div>
    </section>
  );
};

export default Hero;