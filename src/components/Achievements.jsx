import React from 'react';
import { 
  Trophy, 
  Award, 
  Rocket, 
  GraduationCap, 
  TrendingUp, 
  CheckCircle2, 
  Cpu, 
  Code, 
  ExternalLink 
} from 'lucide-react';
import { achievementsData } from '../data/portfolioData';
import Card3DTilt from './common/Card3DTilt';

const iconMap = {
  Award: Award,
  Rocket: Rocket,
  GraduationCap: GraduationCap,
  TrendingUp: TrendingUp,
};

export default function Achievements() {
  const leetcodeTopics = [
    { name: "Dynamic Programming", count: "55+", percent: 85, color: "from-cyan-500 to-blue-600" },
    { name: "Graph Algorithms (BFS/DFS/Dijkstra)", count: "40+", percent: 80, color: "from-emerald-500 to-teal-600" },
    { name: "Trees & Binary Search", count: "45+", percent: 82, color: "from-indigo-500 to-purple-600" },
    { name: "Two Pointers & Sliding Window", count: "35+", percent: 90, color: "from-amber-500 to-orange-600" },
    { name: "Greedy & Optimizations", count: "30+", percent: 78, color: "from-rose-500 to-pink-600" },
  ];

  return (
    <section id="achievements" className="py-24 relative overflow-hidden bg-[#0a0f1b]/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-950/60 border border-amber-800/60 text-amber-300 text-xs font-mono">
            <Trophy className="w-3.5 h-3.5" />
            <span>HONORS & MILESTONES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Proven Problem Solving & Achievements
          </h2>
          <p className="text-slate-400 max-w-2xl text-base">
            Demonstrated mastery in data structures, algorithms, system deployment, and academic consistency.
          </p>
        </div>

        {/* LeetCode Special Highlight Banner */}
        <div className="mb-14 rounded-2xl bg-gradient-to-br from-slate-900 via-slate-900 to-cyan-950/40 border border-cyan-500/30 p-6 sm:p-8 backdrop-blur-xl shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left: 200+ Counter & Stats */}
            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-cyan-950/80 border border-cyan-800 text-cyan-300 text-xs font-mono">
                <Cpu className="w-3.5 h-3.5" />
                <span>ALGORITHMIC RIGOR</span>
              </div>
              <h3 className="text-3xl font-extrabold text-white">
                200+ Problems Solved on LeetCode
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Applied deep mathematical and computer science foundations into dynamic programming, graph theory, state transitions, and memory/time complexity reductions.
              </p>
              <div className="flex items-center gap-3 pt-2">
                <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
                  <div className="text-xs text-slate-400 font-mono">Time Complexity</div>
                  <div className="text-sm font-bold text-emerald-400 font-mono">O(N log N) / O(N)</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
                  <div className="text-xs text-slate-400 font-mono">Space Optimizations</div>
                  <div className="text-sm font-bold text-cyan-400 font-mono">In-Place & Bitmask</div>
                </div>
              </div>
            </div>

            {/* Right: Topic Progress Breakdown */}
            <div className="lg:col-span-7 space-y-3.5">
              {leetcodeTopics.map((topic, idx) => (
                <div key={idx} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-slate-200">{topic.name}</span>
                    <span className="text-cyan-400 font-bold">{topic.count} solved</span>
                  </div>
                  <div className="h-2 w-full bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                    <div
                      className={`h-full bg-gradient-to-r ${topic.color} rounded-full`}
                      style={{ width: `${topic.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>

        {/* 4 Core Achievement Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {achievementsData.map((item, idx) => {
            const Icon = iconMap[item.icon] || Trophy;

            return (
              <Card3DTilt key={idx} maxTilt={6} scale={1.02}>
                <div className="h-full p-6 sm:p-7 rounded-2xl bg-slate-900/80 border border-slate-800/90 backdrop-blur-md flex flex-col justify-between hover:border-slate-700 transition-all">
                  
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-amber-400">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-mono px-2.5 py-0.5 rounded bg-slate-800 text-cyan-300 border border-slate-700">
                        {item.category}
                      </span>
                    </div>

                    <h4 className="text-lg font-bold text-white">{item.title}</h4>
                    <div className="text-xs font-mono text-emerald-400">{item.highlight}</div>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-4 mt-4 border-t border-slate-800/70 flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 text-[11px] font-mono rounded bg-slate-950 text-slate-400 border border-slate-800/80"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                </div>
              </Card3DTilt>
            );
          })}
        </div>

      </div>
    </section>
  );
}
