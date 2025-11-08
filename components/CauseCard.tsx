
import React from 'react';

interface CauseCardProps {
  imageSrc: string;
  title: string;
  description: string;
  onDonateClick: () => void;
}

const CauseCard: React.FC<CauseCardProps> = ({ imageSrc, title, description, onDonateClick }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col transition-transform transform hover:-translate-y-2">
      <img className="h-56 w-full object-cover" src={imageSrc} alt={title} />
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-semibold text-blue-700 mb-2">{title}</h3>
        <p className="text-slate-600 flex-grow">{description}</p>
        <div className="mt-6">
          <button
            onClick={onDonateClick}
            className="w-full px-4 py-2 font-semibold text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
          >
            Donate to this Cause
          </button>
        </div>
      </div>
    </div>
  );
};

export default CauseCard;
