
import React from 'react';

const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-16 bg-white sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <img 
              src="https://picsum.photos/seed/people/600/400" 
              alt="Our team" 
              className="rounded-lg shadow-xl"
            />
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-blue-700 mb-4">About WE THE PEOPLE</h2>
            <p className="text-slate-600 text-lg mb-4">
              We are a collective of passionate individuals dedicated to creating a tangible, positive impact on the world. Our mission is to bridge the gap between those who want to help and those who need it most.
            </p>
            <p className="text-slate-600 text-lg">
              Transparency, efficiency, and compassion are the cornerstones of our work. We ensure that every donation directly reaches the intended beneficiaries, empowering communities and fostering hope for a better tomorrow. Join us in making the world a better place, one act of kindness at a time.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
