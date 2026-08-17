import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutEducation from './components/AboutEducation';
import SkillsMatrix from './components/SkillsMatrix';
import ProjectsSection from './components/ProjectsSection';
import Achievements from './components/Achievements';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';
import TerminalPreview from './components/TerminalPreview';
import QuickCommandPalette from './components/QuickCommandPalette';
import CyberBackground3D from './components/canvas/CyberBackground3D';
import { Terminal, Command, FileText } from 'lucide-react';

export default function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsPaletteOpen((prev) => !prev);
      }
      if (e.key === '`' && !['INPUT', 'TEXTAREA'].includes(e.target.tagName)) {
        setIsTerminalOpen((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#080c14] text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-200">
      
      {/* 3D Cybernetic Background Canvas */}
      <CyberBackground3D />

      {/* Cyber Grid Overlay */}
      <div className="fixed inset-0 bg-grid-pattern opacity-40 pointer-events-none z-0" />

      {/* Main Content Flow */}
      <div className="relative z-10 flex flex-col min-h-screen">
        
        {/* Navigation Bar */}
        <Navbar
          onOpenResume={() => setIsResumeOpen(true)}
          onOpenTerminal={() => setIsTerminalOpen(true)}
        />

        {/* Sections */}
        <main className="flex-grow">
          <Hero
            onOpenResume={() => setIsResumeOpen(true)}
            onOpenTerminal={() => setIsTerminalOpen(true)}
          />
          <AboutEducation />
          <SkillsMatrix />
          <ProjectsSection />
          <Achievements />
          <ContactSection />
        </main>

        {/* Footer */}
        <Footer onOpenTerminal={() => setIsTerminalOpen(true)} />

      </div>

      {/* Floating Action Controls */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-2.5 items-end print:hidden">
        {/* Command Palette Trigger Pill */}
        <button
          onClick={() => setIsPaletteOpen(true)}
          className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-full bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 text-xs font-mono text-slate-300 shadow-xl backdrop-blur-md transition-all hover:border-cyan-500/60 hover:text-cyan-300 transform hover:-translate-y-0.5"
          title="Command Palette (Ctrl+K)"
        >
          <Command className="w-3.5 h-3.5 text-cyan-400" />
          <span>Quick Actions</span>
          <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-[10px] text-slate-400 border border-slate-700">
            Ctrl+K
          </kbd>
        </button>

        {/* Floating Terminal Trigger Button */}
        <button
          onClick={() => setIsTerminalOpen(true)}
          className="p-3 rounded-full bg-slate-900/95 hover:bg-slate-800 border border-cyan-500/40 text-cyan-400 shadow-lg shadow-cyan-500/20 transition-all hover:scale-110"
          title="Interactive Terminal (`)"
        >
          <Terminal className="w-5 h-5" />
        </button>
      </div>

      {/* Modals */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />

      {isTerminalOpen && (
        <TerminalPreview
          isModal={true}
          onClose={() => setIsTerminalOpen(false)}
        />
      )}

      <QuickCommandPalette
        isOpen={isPaletteOpen}
        onClose={() => setIsPaletteOpen(false)}
        onOpenResume={() => setIsResumeOpen(true)}
        onOpenTerminal={() => setIsTerminalOpen(true)}
      />

    </div>
  );
}
