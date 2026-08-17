import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, 
  FileText, 
  Mail, 
  Sparkles, 
  Code2, 
  Layers, 
  Terminal as TerminalIcon, 
  Database,
  Cpu,
  CheckCircle2,
  PhoneCall
} from 'lucide-react';
import { Github, Linkedin } from './common/BrandIcons';
import confetti from 'canvas-confetti';
import Card3DTilt from './common/Card3DTilt';
import { personalInfo } from '../data/portfolioData';

const ROTATING_TITLES = [
  "Distributed Systems Builder",
  "Full Stack Software Engineer",
  "Backend & REST API Architect",
  "Competitive Programmer (200+ LeetCode)",
  "Clean Code & Design Patterns Advocate"
];

export default function Hero({ onOpenResume, onOpenTerminal }) {
  const [titleIndex, setTitleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(90);

  useEffect(() => {
    const currentFullTitle = ROTATING_TITLES[titleIndex];

    const handleTyping = () => {
      if (!isDeleting) {
        setDisplayText(currentFullTitle.substring(0, displayText.length + 1));
        if (displayText.length + 1 === currentFullTitle.length) {
          setTimeout(() => setIsDeleting(true), 1800);
        }
      } else {
        setDisplayText(currentFullTitle.substring(0, displayText.length - 1));
        if (displayText.length === 0) {
          setIsDeleting(false);
          setTitleIndex((prev) => (prev + 1) % ROTATING_TITLES.length);
        }
      }
    };

    const timer = setTimeout(handleTyping, isDeleting ? 45 : typingSpeed);
    return () => clearTimeout(timer);
  }, [displayText, isDeleting, titleIndex, typingSpeed]);

  const triggerCelebration = () => {
    confetti({
      particleCount: 70,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#06b6d4', '#10b981', '#6366f1', '#f59e0b']
    });
  };

  return (
    <section
      id="home"
      className="relative min-h-[92vh] pt-32 pb-20 flex items-center justify-center overflow-hidden"
    >
      {/* Radial glow backdrop */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] bg-gradient-to-tr from-cyan-500/15 via-indigo-500/10 to-emerald-500/15 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Hero Intro & Value Proposition */}
          <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6">
            
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-slate-700/80 shadow-md backdrop-blur-md">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span className="text-xs font-mono text-slate-300">
                Thapar Institute COE '27 · CGPA 8.08
              </span>
            </div>

            {/* Main Headline */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.15]">
                Hi, I'm{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400">
                  Tarun Chatrath
                </span>
              </h1>
              <div className="h-12 sm:h-14 flex items-center">
                <p className="text-xl sm:text-2xl lg:text-3xl font-mono text-cyan-300/90">
                  <span>{displayText}</span>
                  <span className="animate-pulse text-emerald-400 font-bold ml-1">_</span>
                </p>
              </div>
            </div>

            {/* Description */}
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
              Software engineer building high-reliability distributed systems, clean multi-tier architectures (MVC, Observer, Repository), and algorithmic platforms. Designed 3 production systems independently with 200+ LeetCode problems solved.
            </p>

            {/* Key Value Badges */}
            <div className="flex flex-wrap gap-2 pt-1">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-mono bg-cyan-950/50 text-cyan-300 border border-cyan-800/60">
                <Cpu className="w-3.5 h-3.5" /> 200+ LeetCode
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-mono bg-emerald-950/50 text-emerald-300 border border-emerald-800/60">
                <Layers className="w-3.5 h-3.5" /> 3 Production Systems
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-mono bg-indigo-950/50 text-indigo-300 border border-indigo-800/60">
                <Database className="w-3.5 h-3.5" /> Node.js & React & Mongo
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <a
                href="#projects"
                className="group flex items-center gap-2 px-6 py-3 rounded-xl font-medium text-slate-950 bg-gradient-to-r from-cyan-400 via-teal-400 to-emerald-400 hover:from-cyan-300 hover:to-emerald-300 shadow-lg shadow-cyan-500/25 transition-all transform hover:-translate-y-0.5"
              >
                <span>Explore Projects</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>

              <button
                onClick={() => {
                  triggerCelebration();
                  onOpenResume();
                }}
                className="flex items-center gap-2 px-5 py-3 rounded-xl font-medium text-slate-200 bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 shadow-md hover:border-cyan-500/60 transition-all transform hover:-translate-y-0.5"
              >
                <FileText className="w-4 h-4 text-cyan-400" />
                <span>View Resume</span>
              </button>

              <button
                onClick={onOpenTerminal}
                className="flex items-center gap-2 px-4 py-3 rounded-xl font-mono text-xs text-slate-300 bg-slate-900/60 hover:bg-slate-800/90 border border-slate-800 hover:border-slate-600 transition-all"
                title="Launch CLI terminal"
              >
                <TerminalIcon className="w-4 h-4 text-emerald-400" />
                <span>CLI Mode</span>
              </button>
            </div>

            {/* Direct Connect links */}
            <div className="flex items-center gap-4 pt-2 text-slate-400">
              <span className="text-xs uppercase tracking-wider font-mono text-slate-500">Connect:</span>
              <a
                href={`mailto:${personalInfo.email}`}
                className="p-2 rounded-lg bg-slate-900/80 border border-slate-800 hover:border-cyan-500/60 hover:text-cyan-400 transition-all"
                title="Email Tarun"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href={`https://wa.me/919888063069?text=Hi%20Tarun,%20I%20saw%20your%20portfolio`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-slate-900/80 border border-slate-800 hover:border-emerald-500/60 hover:text-emerald-400 transition-all"
                title="WhatsApp Direct"
              >
                <PhoneCall className="w-4 h-4" />
              </a>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-slate-900/80 border border-slate-800 hover:border-cyan-500/60 hover:text-cyan-400 transition-all"
                title="GitHub Profile"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-slate-900/80 border border-slate-800 hover:border-indigo-500/60 hover:text-indigo-400 transition-all"
                title="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>

          </div>

          {/* Right Column: 3D Interactive Terminal & Code Card */}
          <div className="lg:col-span-5 w-full">
            <Card3DTilt maxTilt={10} scale={1.03}>
              <div className="w-full bg-slate-950/90 rounded-2xl border border-slate-800/90 shadow-2xl overflow-hidden backdrop-blur-xl">
                
                {/* Window Header */}
                <div className="flex items-center justify-between px-4 py-3 bg-slate-900/90 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-mono text-slate-400">
                    <Code2 className="w-3.5 h-3.5 text-cyan-400" />
                    <span>engineer.config.ts</span>
                  </div>
                  <div className="text-[10px] font-mono text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800/60">
                    v1.0.0
                  </div>
                </div>

                {/* Code Snippet */}
                <div className="p-5 font-mono text-xs text-slate-300 space-y-2.5 leading-relaxed overflow-x-auto">
                  <div>
                    <span className="text-purple-400">const</span>{' '}
                    <span className="text-cyan-300">candidate</span> = {'{'}
                  </div>
                  <div className="pl-4">
                    <span className="text-slate-400">name:</span>{' '}
                    <span className="text-emerald-300">"Tarun Chatrath"</span>,
                  </div>
                  <div className="pl-4">
                    <span className="text-slate-400">university:</span>{' '}
                    <span className="text-emerald-300">"Thapar Institute (COE)"</span>,
                  </div>
                  <div className="pl-4">
                    <span className="text-slate-400">cgpa:</span>{' '}
                    <span className="text-amber-300">8.08</span>,
                  </div>
                  <div className="pl-4">
                    <span className="text-slate-400">specialization:</span> [
                    <span className="text-cyan-200">"Distributed Systems"</span>,{' '}
                    <span className="text-cyan-200">"Clean Arch"</span>,{' '}
                    <span className="text-cyan-200">"Algorithms"</span>
                    ],
                  </div>
                  <div className="pl-4">
                    <span className="text-slate-400">architecturePatterns:</span> [
                    <span className="text-indigo-300">"MVC"</span>,{' '}
                    <span className="text-indigo-300">"Repository"</span>,{' '}
                    <span className="text-indigo-300">"Observer"</span>,{' '}
                    <span className="text-indigo-300">"Factory"</span>
                    ],
                  </div>
                  <div className="pl-4">
                    <span className="text-slate-400">productionSystemsCount:</span>{' '}
                    <span className="text-amber-300">3</span>,
                  </div>
                  <div className="pl-4">
                    <span className="text-slate-400">leetCodeSolved:</span>{' '}
                    <span className="text-emerald-400">&gt; 200</span>,
                  </div>
                  <div className="pl-4">
                    <span className="text-slate-400">openForHiring:</span>{' '}
                    <span className="text-emerald-400 font-semibold">true</span>
                  </div>
                  <div>{'};'}</div>

                  <div className="pt-2 border-t border-slate-800/80 text-slate-400 flex items-center justify-between">
                    <span className="text-[11px] text-slate-400 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      Tests Passing: 100%
                    </span>
                    <button
                      onClick={onOpenTerminal}
                      className="text-[11px] text-cyan-400 hover:underline flex items-center gap-1"
                    >
                      Run in terminal &gt;
                    </button>
                  </div>
                </div>

              </div>
            </Card3DTilt>
          </div>

        </div>

        {/* Bottom Quick Stats Banner */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
          {personalInfo.stats.map((stat, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-md transition-all hover:border-slate-700 hover:bg-slate-800/50"
            >
              <div className="text-2xl sm:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400">
                {stat.value}
              </div>
              <div className="text-sm font-semibold text-slate-200 mt-0.5">
                {stat.label}
              </div>
              <div className="text-xs text-slate-400 mt-0.5">
                {stat.detail}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
