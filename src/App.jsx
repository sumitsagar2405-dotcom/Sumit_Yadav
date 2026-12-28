import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import MultiAgentSystem from './components/MultiAgentSystem';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';

export default function App() {
  const [selectedInquiry, setSelectedInquiry] = useState('hire');

  return (
    <div className="min-h-screen bg-[#0B0B0D] text-[#F4F1EC]">
      <div className="film-grain" aria-hidden="true" />
      <Navbar />
      <main>
        <Hero onSelectInquiry={setSelectedInquiry} />
        <About />
        <MultiAgentSystem />
        <Projects />
        <Skills />
        <Contact
          selectedInquiry={selectedInquiry}
          onSelectInquiry={setSelectedInquiry}
        />
      </main>
    </div>
  );
}
