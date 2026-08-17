import React, { useState, useEffect } from 'react';
import { Search, FileText, Terminal, Mail, Phone, Code2, Trophy, FolderGit2, X, Sparkles, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';
import { personalInfo } from '../data/portfolioData';

export default function QuickCommandPalette({ isOpen, onClose, onOpenResume, onOpenTerminal }) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) {
          onClose();
        } else {
          // Open
          // Triggered from parent
        }
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const actions = [
    {
      id: 'projects',
      label: 'View Flagship Systems (HouseCare, WhatsApp Chatbot, CodeTrack)',
      icon: FolderGit2,
      action: () => {
        onClose();
        window.location.hash = '#projects';
      },
    },
    {
      id: 'skills',
      label: 'Inspect Skills Matrix & Architecture Patterns',
      icon: Code2,
      action: () => {
        onClose();
        window.location.hash = '#skills';
      },
    },
    {
      id: 'resume',
      label: 'Open & Download Tarun\'s Printable Resume (PDF)',
      icon: FileText,
      action: () => {
        onClose();
        confetti({ particleCount: 50, spread: 60 });
        onOpenResume();
      },
    },
    {
      id: 'terminal',
      label: 'Launch Interactive Developer CLI Terminal',
      icon: Terminal,
      action: () => {
        onClose();
        onOpenTerminal();
      },
    },
    {
      id: 'leetcode',
      label: 'View 200+ LeetCode Stats & Problem Solving Record',
      icon: Trophy,
      action: () => {
        onClose();
        window.location.hash = '#achievements';
      },
    },
    {
      id: 'contact',
      label: 'Direct Contact & Message Hub',
      icon: Mail,
      action: () => {
        onClose();
        window.location.hash = '#contact';
      },
    },
  ];

  const filtered = actions.filter((a) =>
    a.label.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4 bg-black/70 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-xl bg-slate-900 border border-slate-700/90 rounded-2xl shadow-2xl overflow-hidden">
        
        {/* Search header */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-800 bg-slate-950/80">
          <Search className="w-4 h-4 text-cyan-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or search (e.g. resume, leetcode, projects)..."
            className="flex-1 bg-transparent text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none font-sans"
            autoFocus
          />
          <kbd className="px-2 py-0.5 text-[10px] font-mono text-slate-400 bg-slate-800 rounded border border-slate-700">
            ESC
          </kbd>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-white rounded">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Action results */}
        <div className="p-2 max-h-80 overflow-y-auto space-y-1">
          {filtered.length > 0 ? (
            filtered.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={item.action}
                  className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-slate-800/80 text-left transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-slate-950 text-cyan-400 group-hover:scale-110 transition-transform">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-xs sm:text-sm text-slate-200 font-medium group-hover:text-cyan-300">
                      {item.label}
                    </span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-600 group-hover:text-cyan-400 transition-colors" />
                </button>
              );
            })
          ) : (
            <div className="p-6 text-center text-xs text-slate-500">
              No matching commands found for "{query}". Try "resume" or "projects".
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-4 py-2 bg-slate-950 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-500 font-mono">
          <span>Navigate with mouse or click command</span>
          <span>Tarun Chatrath Portfolio</span>
        </div>

      </div>
    </div>
  );
}
