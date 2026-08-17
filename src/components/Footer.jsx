import React, { useState, useEffect } from 'react';
import { ArrowUp, Heart, Code2, Sparkles, Terminal } from 'lucide-react';
import { Github, Linkedin } from './common/BrandIcons';
import { personalInfo } from '../data/portfolioData';

export default function Footer({ onOpenTerminal }) {
  const [localTime, setLocalTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const options = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      };
      setLocalTime(new Intl.DateTimeFormat([], options).format(new Date()));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#060910] border-t border-slate-800/80 pt-16 pb-12 overflow-hidden text-slate-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          
          {/* Col 1: Bio & Status */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2">
              <span className="font-mono font-bold text-lg text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400">
                &lt;Tarun Chatrath/&gt;
              </span>
            </div>
            <p className="text-slate-400 text-xs sm:text-sm max-w-md leading-relaxed">
              Full Stack Software Engineer & Systems Builder from Thapar Institute of Engineering and Technology (COE, 8.08 CGPA). Focused on distributed systems, clean architectures, and algorithmic rigor.
            </p>
            
            <div className="flex items-center gap-4 pt-1">
              <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Patiala, India (IST): </span>
                <span className="text-cyan-400 font-semibold">{localTime || 'Loading...'}</span>
              </div>
              
              <div className="flex items-center gap-2">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-cyan-500 text-slate-400 hover:text-cyan-400 transition-colors"
                  title="GitHub Profile"
                >
                  <Github className="w-3.5 h-3.5" />
                </a>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-indigo-500 text-slate-400 hover:text-indigo-400 transition-colors"
                  title="LinkedIn Profile"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-2">
            <h4 className="text-slate-200 font-bold uppercase tracking-wider text-xs font-mono">
              Quick Navigation
            </h4>
            <ul className="space-y-1.5 font-sans">
              <li><a href="#about" className="hover:text-cyan-400 transition-colors">About & Academics</a></li>
              <li><a href="#skills" className="hover:text-cyan-400 transition-colors">Skills Matrix</a></li>
              <li><a href="#projects" className="hover:text-cyan-400 transition-colors">Production Projects</a></li>
              <li><a href="#achievements" className="hover:text-cyan-400 transition-colors">Achievements & LeetCode</a></li>
              <li><a href="#contact" className="hover:text-cyan-400 transition-colors">Contact Information</a></li>
            </ul>
          </div>

          {/* Col 3: Terminal & Interactive */}
          <div className="space-y-2">
            <h4 className="text-slate-200 font-bold uppercase tracking-wider text-xs font-mono">
              Interactive Tools
            </h4>
            <div className="space-y-2">
              <button
                onClick={onOpenTerminal}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-cyan-500/50 text-cyan-300 text-xs font-mono transition-all"
              >
                <Terminal className="w-3.5 h-3.5" />
                <span>Launch CLI Console</span>
              </button>
              <p className="text-[11px] text-slate-500">
                Press <kbd className="px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700 text-slate-300 font-mono">Ctrl+K</kbd> to open command palette.
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800/60 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-1 text-slate-500 text-xs">
            <span>Designed & Engineered by</span>
            <span className="text-slate-300 font-semibold">Tarun Chatrath</span>
            <span>• © {new Date().getFullYear()}</span>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-[11px] text-slate-500 font-mono">
              React + Three.js + Tailwind CSS
            </span>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-lg bg-slate-900 border border-slate-800 hover:border-cyan-500 text-slate-400 hover:text-white transition-all"
              title="Scroll to Top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
