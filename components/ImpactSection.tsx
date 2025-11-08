
import React from 'react';

const ImpactItem = ({ icon, value, label }: { icon: string, value: string, label: string }) => (
  <div className="text-center">
    <div className="flex items-center justify-center h-20 w-20 mx-auto bg-blue-100 rounded-full mb-4">
      <span className="text-4xl">{icon}</span>
    </div>
    <p className="text-4xl font-bold text-blue-700">{value}</p>
    <p className="text-slate-600">{label}</p>
  </div>
);

const ImpactSection: React.FC = () => {
  return (
    <section className="py-16 bg-gray-50 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-blue-700">How Your Donation Helps</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-600">
            Every contribution, no matter the size, creates a ripple of positive change.
          </p>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <ImpactItem icon="🍲" value="$10" label="Provides a week of nutritious meals for a family." />
          <ImpactItem icon="📚" value="$25" label="Sends a child to school with books and supplies." />
          <ImpactItem icon="💧" value="$50" label="Gives 10 families access to clean drinking water." />
          <ImpactItem icon="🏠" value="$100" label="Provides emergency shelter for a displaced family." />
        </div>
      </div>
    </section>
  );
};

export default ImpactSection;
