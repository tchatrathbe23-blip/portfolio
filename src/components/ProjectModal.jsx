import React from 'react';
import { 
  X, 
  Layers, 
  ExternalLink, 
  CheckCircle2, 
  ShieldAlert, 
  Cpu, 
  Workflow, 
  ArrowRight,
  Database,
  Lock,
  Zap
} from 'lucide-react';
import { Github } from './common/BrandIcons';

export default function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md overflow-y-auto animate-fade-in">
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-[#0c121e] border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden flex flex-col my-auto">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-slate-900/90 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-cyan-950/60 border border-cyan-800/60 text-cyan-400">
              <Workflow className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-bold text-white">{project.title}</h3>
                <span className="text-xs font-mono px-2.5 py-0.5 rounded bg-cyan-950/60 text-cyan-300 border border-cyan-800/60">
                  {project.badge}
                </span>
              </div>
              <p className="text-xs text-slate-400 font-mono">{project.tagline}</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-8 text-slate-300">
          
          {/* Architecture Summary Banner */}
          <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs uppercase font-mono text-cyan-400">Architecture Paradigm</span>
              <div className="text-base font-bold text-white mt-0.5">{project.architecture}</div>
            </div>
            <div className="flex items-center gap-2">
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-200 bg-slate-800 hover:bg-slate-700 rounded-lg border border-slate-700 transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
                <span>GitHub Repo</span>
              </a>
            </div>
          </div>

          {/* Key Metrics Grid */}
          <div>
            <h4 className="text-sm uppercase font-mono tracking-wider text-slate-400 mb-3 flex items-center gap-2">
              <Zap className="w-4 h-4 text-emerald-400" />
              <span>Performance & Architectural Benchmarks</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
              {project.metrics.map((m, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800/80">
                  <div className="text-xs text-slate-400 font-mono">{m.label}</div>
                  <div className="text-sm font-bold text-emerald-400 mt-1">{m.value}</div>
                </div>
              ))}
            </div>
          </div>

          {/* System Workflow Pipeline Diagram */}
          <div>
            <h4 className="text-sm uppercase font-mono tracking-wider text-slate-400 mb-4 flex items-center gap-2">
              <Layers className="w-4 h-4 text-cyan-400" />
              <span>Interactive System Workflow Pipeline</span>
            </h4>
            <div className="space-y-3 relative before:absolute before:inset-0 before:left-4 before:w-0.5 before:bg-slate-800">
              {project.systemWorkflow.map((item, idx) => (
                <div key={idx} className="relative pl-9 group">
                  <div className="absolute left-2.5 top-3 -translate-x-1/2 w-3 h-3 rounded-full bg-cyan-500 ring-4 ring-slate-900" />
                  <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500/40 transition-all">
                    <span className="text-xs font-bold font-mono text-cyan-300">{item.step}</span>
                    <p className="text-xs text-slate-300 mt-1">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Engineering Highlights */}
          <div>
            <h4 className="text-sm uppercase font-mono tracking-wider text-slate-400 mb-3 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-cyan-400" />
              <span>Full Engineering Breakdown</span>
            </h4>
            <div className="space-y-3">
              {project.highlights.map((hl, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-slate-950/50 border border-slate-800/70 text-xs sm:text-sm leading-relaxed text-slate-300">
                  {hl}
                </div>
              ))}
            </div>
          </div>

          {/* Tech Stack Badges */}
          <div>
            <h4 className="text-sm uppercase font-mono tracking-wider text-slate-400 mb-2">
              Tech Stack & Integrations
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 text-xs font-mono rounded-lg bg-slate-900 text-cyan-300 border border-slate-800"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-between px-6 py-4 bg-slate-900/80 border-t border-slate-800">
          <span className="text-xs font-mono text-slate-400">Production-Tested Architecture</span>
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-medium text-slate-200 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors"
          >
            Close Inspector
          </button>
        </div>

      </div>
    </div>
  );
}
