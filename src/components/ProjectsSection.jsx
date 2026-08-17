import React, { useState } from 'react';
import { 
  FolderGit2, 
  ExternalLink, 
  Layers, 
  Workflow, 
  ShieldCheck, 
  CheckCircle2, 
  Sparkles,
  ArrowUpRight,
  Zap,
  Home,
  MessageSquare,
  BarChart3
} from 'lucide-react';
import { Github } from './common/BrandIcons';
import { projectsData } from '../data/portfolioData';
import Card3DTilt from './common/Card3DTilt';
import ProjectModal from './ProjectModal';

const iconMap = {
  Home: Home,
  MessageSquare: MessageSquare,
  BarChart3: BarChart3,
};

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      {/* Background ambient light */}
      <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-800/60 text-cyan-300 text-xs font-mono">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>FLAGSHIP PRODUCTION SYSTEMS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Architected for Reliability & Scale
          </h2>
          <p className="text-slate-400 max-w-2xl text-base">
            Three enterprise-grade applications designed and built independently in Year 1 — enforcing strict layer separation, atomic concurrency, and algorithmic engines.
          </p>
        </div>

        {/* Projects 3D Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {projectsData.map((project) => {
            const Icon = iconMap[project.icon] || Layers;

            return (
              <Card3DTilt key={project.id} maxTilt={7} scale={1.02}>
                <div className="h-full rounded-2xl bg-slate-900/80 border border-slate-800 backdrop-blur-xl p-6 sm:p-7 flex flex-col justify-between hover:border-cyan-500/50 transition-all group shadow-xl">
                  
                  {/* Card Top */}
                  <div className="space-y-4">
                    
                    {/* Header Row */}
                    <div className="flex items-center justify-between">
                      <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-cyan-400 group-hover:scale-110 transition-transform">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-xs font-mono px-2.5 py-1 rounded-md bg-cyan-950/50 text-cyan-300 border border-cyan-800/50">
                        {project.badge}
                      </span>
                    </div>

                    {/* Title & Tagline */}
                    <div>
                      <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors flex items-center gap-2">
                        {project.title}
                        <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity text-cyan-400" />
                      </h3>
                      <p className="text-xs font-mono text-slate-400 mt-1">{project.tagline}</p>
                    </div>

                    {/* Short Description */}
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {project.shortDesc}
                    </p>

                    {/* Architectural Highlights Pill */}
                    <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800/80 space-y-1.5">
                      <div className="text-[11px] font-mono uppercase text-cyan-400 flex items-center gap-1.5">
                        <Workflow className="w-3 h-3" />
                        <span>Core Pattern</span>
                      </div>
                      <div className="text-xs font-semibold text-slate-200">
                        {project.architecture}
                      </div>
                    </div>

                    {/* Key Metrics Chips */}
                    <div className="grid grid-cols-2 gap-2 pt-1">
                      {project.metrics.slice(0, 2).map((m, idx) => (
                        <div key={idx} className="p-2 rounded-lg bg-slate-800/40 border border-slate-700/50 text-left">
                          <div className="text-[10px] text-slate-400 font-mono">{m.label}</div>
                          <div className="text-xs font-bold text-emerald-400 mt-0.5 truncate">{m.value}</div>
                        </div>
                      ))}
                    </div>

                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {project.techStack.slice(0, 5).map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 text-[11px] font-mono rounded bg-slate-950 text-slate-300 border border-slate-800"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.techStack.length > 5 && (
                        <span className="px-2 py-0.5 text-[11px] font-mono rounded bg-slate-800/50 text-slate-400">
                          +{project.techStack.length - 5} more
                        </span>
                      )}
                    </div>

                  </div>

                  {/* Card Bottom CTA */}
                  <div className="pt-6 mt-6 border-t border-slate-800/80 flex items-center justify-between gap-3">
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="w-full py-2.5 px-4 text-xs font-medium rounded-xl bg-gradient-to-r from-cyan-500/20 via-indigo-500/20 to-emerald-500/20 hover:from-cyan-500/30 hover:to-emerald-500/30 border border-cyan-500/30 hover:border-cyan-400 text-cyan-300 hover:text-white transition-all flex items-center justify-center gap-2"
                    >
                      <Workflow className="w-3.5 h-3.5" />
                      <span>Inspect Architecture & Flow</span>
                    </button>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 hover:border-slate-600 text-slate-400 hover:text-white transition-colors"
                      title="View GitHub Repository"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  </div>

                </div>
              </Card3DTilt>
            );
          })}
        </div>

      </div>

      {/* Architecture Deep Dive Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}
