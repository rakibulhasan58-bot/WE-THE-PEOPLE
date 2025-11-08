import React from 'react';
import Logo from './Logo';

interface HeaderProps {
  onDonateClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onDonateClick }) => {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md shadow-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <a href="#" className="flex items-center space-x-2">
              <Logo className="h-8 w-8 text-blue-700" />
              <span className="text-2xl font-bold text-blue-700">WE THE PEOPLE</span>
            </a>
          </div>
          <div className="hidden md:block">
            {/* Future nav links could go here */}
          </div>
          <div className="flex items-center space-x-4">
            <button
              className="px-4 py-2 text-sm font-semibold text-blue-700 bg-transparent border border-blue-700 rounded-full hover:bg-blue-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
              aria-label="Sign in"
            >
              Sign In
            </button>
            <button
              onClick={onDonateClick}
              className="px-4 py-2 text-sm font-semibold text-white bg-orange-500 rounded-full shadow-md hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 transition-transform transform hover:scale-105"
            >
              Donate Now
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
