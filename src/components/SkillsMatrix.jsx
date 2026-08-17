import React, { useState } from 'react';
import { 
  Code2, 
  Server, 
  Layout, 
  Database, 
  Brain, 
  Terminal, 
  Cpu, 
  Search, 
  Layers, 
  CheckCircle2, 
  Sparkles 
} from 'lucide-react';
import { skillsData } from '../data/portfolioData';
import Card3DTilt from './common/Card3DTilt';

const iconMap = {
  Cpu: Cpu,
  Code2: Code2,
  Server: Server,
  Layout: Layout,
  Database: Database,
  Brain: Brain,
  Terminal: Terminal,
};

export default function SkillsMatrix() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { key: 'all', label: 'All Disciplines' },
    { key: 'csFundamentals', label: 'CS & Architecture' },
    { key: 'backend', label: 'Backend & APIs' },
    { key: 'languages', label: 'Languages' },
    { key: 'databases', label: 'Databases' },
    { key: 'aiMl', label: 'AI / ML & Data' },
    { key: 'frontend', label: 'Frontend' },
    { key: 'devOpsTools', label: 'DevOps & Tools' },
  ];

  const filteredCategories = Object.entries(skillsData).filter(([catKey, category]) => {
    if (activeCategory !== 'all' && activeCategory !== catKey) return false;

    if (!searchQuery.trim()) return true;

    const q = searchQuery.toLowerCase();
    const matchesCategoryTitle = category.title.toLowerCase().includes(q);
    const matchesAnyItem = category.items.some(
      (item) => item.name.toLowerCase().includes(q) || item.tag.toLowerCase().includes(q)
    );

    return matchesCategoryTitle || matchesAnyItem;
  });

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-[#090e18]/60">
      {/* Background glow */}
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/60 border border-emerald-800/60 text-emerald-300 text-xs font-mono">
            <Layers className="w-3.5 h-3.5" />
            <span>TECHNICAL PROFICIENCY</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Comprehensive Skills Matrix
          </h2>
          <p className="text-slate-400 max-w-2xl text-base">
            Engineered with deep systems knowledge, robust software patterns (MVC, Observer, Repository), modern full-stack web technologies, and continuous upskilling.
          </p>
        </div>

        {/* Filter Controls & Search Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
          
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                  activeCategory === cat.key
                    ? 'bg-cyan-500 text-slate-950 font-semibold shadow-md shadow-cyan-500/25'
                    : 'bg-slate-900/80 text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-800'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search skill (e.g., Redis, MVC)..."
              className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-900/90 border border-slate-800 rounded-lg text-slate-200 focus:outline-none focus:border-cyan-500 font-mono placeholder:text-slate-600"
            />
          </div>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCategories.map(([catKey, category]) => {
            const Icon = iconMap[category.icon] || Code2;
            const items = category.items.filter((item) => {
              if (!searchQuery.trim()) return true;
              const q = searchQuery.toLowerCase();
              return item.name.toLowerCase().includes(q) || item.tag.toLowerCase().includes(q);
            });

            if (items.length === 0) return null;

            return (
              <Card3DTilt key={catKey} maxTilt={6} scale={1.02}>
                <div className="h-full p-6 rounded-2xl bg-slate-900/80 border border-slate-800/90 backdrop-blur-md flex flex-col justify-between hover:border-slate-700 transition-all">
                  
                  {/* Category Header */}
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="flex items-center gap-3">
                        <div className="p-2.5 rounded-xl bg-cyan-950/50 border border-cyan-800/50 text-cyan-400">
                          <Icon className="w-5 h-5" />
                        </div>
                        <h3 className="text-base font-bold text-slate-100">{category.title}</h3>
                      </div>
                      <span className="text-[11px] font-mono text-slate-500">
                        {items.length} skills
                      </span>
                    </div>

                    {/* Skill items */}
                    <div className="space-y-4">
                      {items.map((item, idx) => (
                        <div key={idx} className="space-y-1.5">
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-slate-200 font-medium">{item.name}</span>
                            <span className="font-mono text-slate-400 bg-slate-800/80 px-2 py-0.5 rounded text-[10px] border border-slate-700/60 text-cyan-300">
                              {item.tag}
                            </span>
                          </div>
                          
                          {/* Animated Progress Meter */}
                          <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-cyan-500 via-teal-400 to-emerald-400 rounded-full transition-all duration-1000"
                              style={{ width: `${item.level}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Footer Tag */}
                  <div className="pt-5 mt-4 border-t border-slate-800/60 flex items-center justify-between text-[11px] text-slate-400 font-mono">
                    <span className="flex items-center gap-1 text-emerald-400">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Production Tested
                    </span>
                    <span>Industry Ready</span>
                  </div>

                </div>
              </Card3DTilt>
            );
          })}
        </div>

        {/* Design Patterns Callout Banner */}
        <div className="mt-12 p-6 rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-indigo-950/60 border border-indigo-800/60 text-indigo-400 shrink-0">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-base font-bold text-white">Applied Software Design Patterns</h4>
              <p className="text-xs text-slate-400 mt-0.5">
                Every project enforces industry patterns: <strong>MVC Layer Separation</strong>, <strong>Repository Pattern</strong> for data isolation, <strong>Observer Pattern</strong> for event transitions, and <strong>Factory Pattern</strong> for object lifecycle management.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0 flex-wrap">
            {['MVC', 'Repository', 'Observer', 'Factory', 'RBAC'].map((p) => (
              <span key={p} className="px-3 py-1 text-xs font-mono rounded-md bg-indigo-950/60 text-indigo-300 border border-indigo-800/60">
                {p}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
