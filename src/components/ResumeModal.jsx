import React from 'react';
import { 
  X, 
  Printer, 
  Download, 
  ExternalLink, 
  Mail, 
  Phone, 
  MapPin, 
  CheckCircle2 
} from 'lucide-react';
import { personalInfo, educationData, skillsData, projectsData, achievementsData } from '../data/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-black/85 backdrop-blur-md overflow-y-auto animate-fade-in print:p-0 print:bg-white print:fixed print:inset-0">
      <div className="relative w-full max-w-4xl max-h-[94vh] bg-[#0c121e] border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden flex flex-col my-auto print:max-h-none print:border-none print:bg-white print:text-black print:rounded-none">
        
        {/* Modal Toolbar (hidden when printing) */}
        <div className="flex items-center justify-between px-6 py-3.5 bg-slate-900 border-b border-slate-800 print:hidden select-none">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
            <span className="ml-2 text-xs font-mono text-slate-300">
              Tarun_Chatrath_Resume.pdf
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-200 bg-slate-800 hover:bg-slate-700 rounded-lg border border-slate-700 transition-colors"
            >
              <Printer className="w-3.5 h-3.5 text-cyan-400" />
              <span>Print / Save PDF</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Resume Document */}
        <div className="p-6 sm:p-10 overflow-y-auto space-y-6 text-slate-200 bg-[#0f172a] print:bg-white print:text-slate-900 print:p-8 font-sans">
          
          {/* Header */}
          <div className="text-center border-b border-slate-800 print:border-slate-300 pb-5 space-y-1.5">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white print:text-slate-950">
              TARUN CHATRATH
            </h1>
            <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-slate-400 print:text-slate-700 font-mono">
              <span>{personalInfo.location}</span>
              <span>•</span>
              <span>{personalInfo.phone}</span>
              <span>•</span>
              <a href={`mailto:${personalInfo.email}`} className="text-cyan-400 print:text-blue-700 hover:underline">
                {personalInfo.email}
              </a>
              <span>•</span>
              <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="text-cyan-400 print:text-blue-700 hover:underline">
                LinkedIn
              </a>
              <span>•</span>
              <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="text-cyan-400 print:text-blue-700 hover:underline">
                GitHub
              </a>
            </div>
          </div>

          {/* Education */}
          <div className="space-y-3">
            <h2 className="text-sm font-bold uppercase tracking-wider text-cyan-400 print:text-blue-800 border-b border-slate-800 print:border-slate-300 pb-1">
              Education
            </h2>
            <div className="space-y-3 text-xs sm:text-sm">
              <div>
                <div className="flex justify-between font-bold text-white print:text-black">
                  <span>Thapar Institute of Engineering and Technology, Patiala</span>
                  <span className="font-mono text-xs">Aug 2023 – May 2027</span>
                </div>
                <div className="flex justify-between text-slate-300 print:text-slate-800 text-xs">
                  <span>Bachelor of Engineering – Computer Engineering (COE)</span>
                  <span className="font-mono font-semibold">CGPA: 8.08</span>
                </div>
              </div>

              <div>
                <div className="flex justify-between font-medium text-slate-200 print:text-black text-xs">
                  <span>Govt. Senior Secondary School — CBSE (10+2, PCM)</span>
                  <span className="font-mono text-xs">2022 – 2023</span>
                </div>
                <div className="text-slate-400 print:text-slate-700 text-xs font-mono">
                  Percentage: 90%
                </div>
              </div>

              <div>
                <div className="flex justify-between font-medium text-slate-200 print:text-black text-xs">
                  <span>Govt. Senior Secondary School — CBSE (Class X)</span>
                  <span className="font-mono text-xs">2020 – 2021</span>
                </div>
                <div className="text-slate-400 print:text-slate-700 text-xs font-mono">
                  Percentage: 93%
                </div>
              </div>
            </div>
          </div>

          {/* Technical Skills */}
          <div className="space-y-2">
            <h2 className="text-sm font-bold uppercase tracking-wider text-cyan-400 print:text-blue-800 border-b border-slate-800 print:border-slate-300 pb-1">
              Technical Skills
            </h2>
            <div className="space-y-1.5 text-xs text-slate-300 print:text-slate-900 leading-relaxed">
              <p><strong>CS Fundamentals:</strong> DSA, OOPS, DBMS, Software Engineering, System Design, Design Patterns (MVC, Repository, Observer, Factory)</p>
              <p><strong>Languages:</strong> JavaScript (ES2022), TypeScript, Python, C++, SQL</p>
              <p><strong>Backend:</strong> Node.js, Express.js, REST API Design, WebSockets, JWT Auth, Microservices (learning)</p>
              <p><strong>Frontend:</strong> React.js, HTML5, CSS3, Tailwind CSS</p>
              <p><strong>Databases:</strong> MongoDB, PostgreSQL, Redis (learning), Mongoose ORM</p>
              <p><strong>AI / ML:</strong> NumPy, Pandas, Scikit-learn, Matplotlib, Seaborn, NLP, Prompt Engineering</p>
              <p><strong>Tools & DevOps:</strong> Git, GitHub, Docker (learning), Postman, Linux, CI/CD (learning)</p>
            </div>
          </div>

          {/* Projects */}
          <div className="space-y-4">
            <h2 className="text-sm font-bold uppercase tracking-wider text-cyan-400 print:text-blue-800 border-b border-slate-800 print:border-slate-300 pb-1">
              Projects
            </h2>
            
            {projectsData.map((project) => (
              <div key={project.id} className="space-y-1.5">
                <div className="flex flex-wrap justify-between items-baseline gap-1">
                  <span className="font-bold text-white print:text-black text-xs sm:text-sm">
                    {project.title} — {project.tagline}
                  </span>
                  <span className="text-[11px] font-mono text-cyan-400 print:text-blue-700">
                    GitHub
                  </span>
                </div>
                <div className="text-[11px] font-mono text-slate-400 print:text-slate-600">
                  {project.techStack.join(' • ')}
                </div>
                <ul className="list-disc list-outside pl-4 space-y-1 text-xs text-slate-300 print:text-slate-800 leading-relaxed">
                  {project.highlights.map((hl, hIdx) => (
                    <li key={hIdx}>{hl}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Achievements / Extra-Curriculars */}
          <div className="space-y-2">
            <h2 className="text-sm font-bold uppercase tracking-wider text-cyan-400 print:text-blue-800 border-b border-slate-800 print:border-slate-300 pb-1">
              Achievements / Extra-Curriculars
            </h2>
            <ul className="list-disc list-outside pl-4 space-y-1.5 text-xs text-slate-300 print:text-slate-800 leading-relaxed">
              <li><strong>Solved 200+ problems on LeetCode</strong> — consistent focus on dynamic programming, graph algorithms, and optimisation; strong DSA foundation applied directly in system design and algorithm engineering.</li>
              <li><strong>Built three production-grade systems independently in Year 1</strong> — end-to-end: requirement analysis → architecture → development → integration → data-driven iteration, with zero prior internship experience.</li>
              <li><strong>Consistent academic performer:</strong> CGPA 8.08 at Thapar Institute, 90% in Class XII and 93% in Class X (CBSE).</li>
              <li><strong>Actively upskilling:</strong> in Docker, CI/CD pipelines, Redis, and Scikit-learn — bridging full-stack software engineering with modern DevOps and AI/ML depth.</li>
            </ul>
          </div>

        </div>

      </div>
    </div>
  );
}
