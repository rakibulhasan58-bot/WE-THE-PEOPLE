
import React, { useState, useEffect } from 'react';

interface DonationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const DONATION_NUMBER = "+8801726859915";

const CopyIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
    </svg>
);

const CheckIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
);


const DonationModal: React.FC<DonationModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(DONATION_NUMBER).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  useEffect(() => {
    if (!isOpen) {
      setCopied(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div 
        className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center p-4"
        onClick={onClose}
    >
      <div 
        className="bg-white rounded-lg shadow-2xl p-6 md:p-8 w-full max-w-md relative animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        <h2 className="text-2xl font-bold text-center text-blue-700 mb-4">Make a Direct Donation</h2>
        <p className="text-center text-slate-600 mb-6">
          You can send your donation directly to us using your preferred mobile money service.
        </p>
        
        <div className="space-y-4 text-center">
            <p className="font-semibold">Supported Services:</p>
            <div className="flex justify-center space-x-4">
                <span className="font-bold text-lg text-pink-500">bKash</span>
                <span className="font-bold text-lg text-purple-600">Rocket</span>
            </div>
        </div>

        <div className="my-8 p-4 bg-blue-50 border-2 border-dashed border-blue-200 rounded-lg text-center">
          <p className="text-sm text-slate-500 mb-1">Use 'Send Money' to this number:</p>
          <p className="text-2xl md:text-3xl font-mono font-bold text-blue-800 tracking-wider">
            {DONATION_NUMBER}
          </p>
        </div>

        <button
          onClick={handleCopy}
          className={`w-full flex items-center justify-center py-3 px-4 text-white font-semibold rounded-lg shadow-md transition-colors ${
            copied ? 'bg-green-500 hover:bg-green-600' : 'bg-orange-500 hover:bg-orange-600'
          }`}
        >
          {copied ? <CheckIcon /> : <CopyIcon />}
          {copied ? 'Number Copied!' : 'Copy Number'}
        </button>
        
        <p className="text-xs text-center text-slate-400 mt-6">
          Your direct contribution ensures that 100% of your donation reaches those in need. Thank you!
        </p>
      </div>
       <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default DonationModal;
