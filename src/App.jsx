import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HideoutFaqScene from './components/HideoutFaqScene';
import ClasificadoDossierStage from './components/ClasificadoDossierStage';
import TimeGreaterThanMoney from './components/TimeGreaterThanMoney';
import Footer from './components/Footer';
import RegisterModal from './components/RegisterModal';

export default function App() {
  const [caseFileOpen, setCaseFileOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [registerOpen, setRegisterOpen] = useState(false);

  const scrollToFile = () => {
    const el = document.getElementById('clasificado-file');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-[#040405] text-[#f6f3ee] relative">
      <Navbar onOpenRegister={() => setRegisterOpen(true)} />

      <main className="relative z-10">
        <HideoutFaqScene
          onOpenRegister={() => setRegisterOpen(true)}
          onScrollToCaseFiles={scrollToFile}
        />

        <ClasificadoDossierStage
          caseFileOpen={caseFileOpen}
          onSetCaseFileOpen={setCaseFileOpen}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onOpenRegister={() => setRegisterOpen(true)}
        />

        <TimeGreaterThanMoney
          onOpenBookFromFooter={() => {
            setCaseFileOpen(true);
            setTimeout(scrollToFile, 60);
          }}
        />
      </main>

      <Footer />

      <RegisterModal
        open={registerOpen}
        onClose={() => setRegisterOpen(false)}
      />
    </div>
  );
}
