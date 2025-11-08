
import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import CausesSection from './components/CausesSection';
import ImpactSection from './components/ImpactSection';
import AboutSection from './components/AboutSection';
import Footer from './components/Footer';
import DonationModal from './components/DonationModal';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <div className="min-h-screen font-sans text-slate-800">
      <Header onDonateClick={openModal} />
      <main>
        <Hero onDonateClick={openModal} />
        <CausesSection onDonateClick={openModal} />
        <ImpactSection />
        <AboutSection />
      </main>
      <Footer />
      <DonationModal isOpen={isModalOpen} onClose={closeModal} />
    </div>
  );
}

export default App;
