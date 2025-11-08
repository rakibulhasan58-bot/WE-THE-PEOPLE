import React from 'react';
import Logo from './Logo';

const Footer: React.FC = () => {
  return (
    <footer className="bg-blue-800 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col items-center text-center">
          <Logo className="h-12 w-12 text-white mb-3" />
          <p className="text-2xl font-bold mb-2">WE THE PEOPLE</p>
          <p className="mb-4">Thank you for your support and generosity.</p>
          <p className="text-sm text-blue-200">
            &copy; {new Date().getFullYear()} WE THE PEOPLE. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
