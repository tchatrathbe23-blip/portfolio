import React from 'react';
import { GraduationCap, BookOpen, Award, CheckCircle2, ShieldCheck, Cpu, Code2, Zap } from 'lucide-react';
import { educationData } from '../data/portfolioData';
import Card3DTilt from './common/Card3DTilt';

export default function AboutEducation() {
  const corePrinciples = [
    {
      icon: ShieldCheck,
      title: "Clean Architecture & Decoupling",
      desc: "Strict layer separation (Controllers → Services → Repositories) ensuring 0% cross-layer coupling, isolated testability, and enterprise maintainability.",
      color: "text-cyan-400 bg-cyan-950/40 border-cyan-800/60"
    },
    {
      icon: Cpu,
      title: "Algorithmic Rigor & Optimizations",
      desc: "200+ LeetCode problems solved with deep mastery in dynamic programming, graph theory, state machines, and concurrency control.",
      color: "text-emerald-400 bg-emerald-950/40 border-emerald-800/60"
    },
    {
      icon: Zap,
      title: "Production-Grade Resiliency",
      desc: "Idempotent payment pipelines, atomic database transactions for 100+ concurrent flows, and zero data-loss session persistence.",
      color: "text-indigo-400 bg-indigo-950/40 border-indigo-800/60"
    }
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-800/60 text-cyan-300 text-xs font-mono">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>BACKGROUND & ACADEMICS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Engineering Foundation & Mindset
          </h2>
          <p className="text-slate-400 max-w-2xl text-base">
            Computer Engineering student at Thapar Institute blending theoretical depth in algorithms with practical full-stack system architecture.
          </p>
        </div>

        {/* Top Grid: Engineering Principles */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {corePrinciples.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Card3DTilt key={idx} maxTilt={8} scale={1.02}>
                <div className="h-full p-6 rounded-2xl bg-slate-900/70 border border-slate-800 backdrop-blur-md flex flex-col space-y-3">
                  <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${item.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-100">{item.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              </Card3DTilt>
            );
          })}
        </div>

        {/* Education Timeline */}
        <div className="bg-slate-900/50 rounded-2xl border border-slate-800 p-6 sm:p-10 backdrop-blur-xl">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2.5 rounded-xl bg-cyan-950/60 border border-cyan-800/60 text-cyan-400">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-white">Academic Journey</h3>
              <p className="text-xs font-mono text-slate-400">Thapar Institute of Engineering and Technology & Pre-College</p>
            </div>
          </div>

          <div className="space-y-8 relative before:absolute before:inset-0 before:left-3.5 before:w-0.5 before:bg-gradient-to-b before:from-cyan-500 before:via-indigo-500 before:to-emerald-500">
            {educationData.map((edu, idx) => (
              <div key={idx} className="relative pl-10 group">
                {/* Timeline node */}
                <div className="absolute left-2 top-1.5 w-3.5 h-3.5 -translate-x-1/2 rounded-full bg-slate-900 border-2 border-cyan-400 group-hover:scale-125 transition-transform" />

                <div className="p-5 rounded-xl bg-slate-950/60 border border-slate-800/80 hover:border-cyan-500/40 transition-all space-y-2">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <h4 className="text-base sm:text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">
                      {edu.institution}
                    </h4>
                    <span className="text-xs font-mono text-cyan-400 bg-cyan-950/50 px-2.5 py-1 rounded-md border border-cyan-800/50 w-fit">
                      {edu.timeline}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-sm">
                    <span className="text-slate-300 font-medium">{edu.degree}</span>
                    <span className="inline-flex items-center gap-1 text-xs font-mono text-emerald-400 bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-800/40">
                      <Award className="w-3 h-3" /> {edu.score}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                    {edu.description}
                  </p>

                  {edu.highlights && edu.highlights.length > 0 && (
                    <div className="pt-2 flex flex-wrap gap-2">
                      {edu.highlights.map((hl, hIdx) => (
                        <div key={hIdx} className="flex items-center gap-1.5 text-xs text-slate-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                          <span>{hl}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
