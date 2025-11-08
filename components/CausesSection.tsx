
import React from 'react';
import CauseCard from './CauseCard';

interface CausesSectionProps {
  onDonateClick: () => void;
}

const causes = [
  {
    imageSrc: "https://picsum.photos/seed/children/400/300",
    title: "Save the Children",
    description: "Provide education, healthcare, and nutrition to children in need, ensuring a brighter future for the next generation.",
  },
  {
    imageSrc: "https://picsum.photos/seed/community/400/300",
    title: "Help The Poor",
    description: "Support underprivileged families with essential supplies, skill development, and opportunities to break the cycle of poverty.",
  },
  {
    imageSrc: "https://picsum.photos/seed/disaster/400/300",
    title: "Flood Relief",
    description: "Deliver immediate aid, shelter, and clean water to communities devastated by floods, helping them rebuild their lives.",
  },
];

const CausesSection: React.FC<CausesSectionProps> = ({ onDonateClick }) => {
  return (
    <section id="causes" className="py-16 bg-white sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-blue-700">Our Causes</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-600">
            We focus on critical areas where your help can make the most impact.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {causes.map((cause) => (
            <CauseCard
              key={cause.title}
              imageSrc={cause.imageSrc}
              title={cause.title}
              description={cause.description}
              onDonateClick={onDonateClick}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CausesSection;