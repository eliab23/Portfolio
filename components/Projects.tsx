import { portfolioData } from "@/data/portfolio-data";
import {
  ExternalLink,
  CheckCircle2,
  FolderGit2,
  Code2,
} from "lucide-react";
import { FaGithub } from "react-icons/fa6";

export default function Projects() {
  const { projects } = portfolioData;

  return (
    <section id="projects" className="py-16 sm:py-20 md:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-2.5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-mono text-blue-400 uppercase tracking-wider">
            <span>Portfolio Work</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            Featured Projects & Applications
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Real applications built with Next.js, TypeScript, and modern backend services—all verified on GitHub.
          </p>
        </div>

        {/* Projects List */}
        <div className="space-y-8 sm:space-y-10">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className="p-6 sm:p-8 md:p-10 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-blue-500/30 backdrop-blur-xl shadow-xl transition-all duration-300 group"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Left Side: Project Details (7 cols) */}
                <div className="lg:col-span-7 space-y-4 sm:space-y-5">
                  {/* Category & Index */}
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="px-2.5 py-1 rounded-full text-xs font-mono font-medium bg-blue-500/10 text-blue-400 border border-blue-500/20">
                      {project.category}
                    </span>
                    <span className="text-xs font-mono text-slate-500">
                      #{index + 1}
                    </span>
                    {project.demoUrl && (
                      <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[11px] font-mono text-blue-400 bg-blue-500/5 border border-blue-500/20">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
                        Live Demo
                      </span>
                    )}
                  </div>

                  {/* Title & Subtitle */}
                  <div className="space-y-1">
                    <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white group-hover:text-blue-400 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm font-medium text-slate-400 font-mono">
                      {project.subtitle}
                    </p>
                  </div>

                  {/* Description */}
                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                    {project.description}
                  </p>

                  {/* Key Features */}
                  <div className="space-y-2 pt-1">
                    <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider font-mono">
                      Key Highlights
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-slate-300">
                      {project.features.map((feat, fIdx) => (
                        <div key={fIdx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tech Stack */}
                  <div className="pt-1">
                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
                      {project.technologies.map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2.5 py-1 rounded-md text-xs font-mono bg-slate-800/80 border border-slate-700/60 text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Links */}
                  <div className="pt-3 flex flex-wrap items-center gap-3">
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs sm:text-sm shadow-sm shadow-blue-600/20 transition-all hover:scale-[1.01]"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white font-medium text-xs sm:text-sm border border-slate-700 transition-all"
                    >
                      <FaGithub className="w-4 h-4" />
                      <span>GitHub Repo</span>
                    </a>
                  </div>
                </div>

                {/* Right Side: Code Preview Frame (5 cols) */}
                <div className="lg:col-span-5">
                  <div className="rounded-xl bg-slate-950 border border-slate-800 p-5 space-y-4">
                    {/* Simulated Header */}
                    <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                      <div className="flex items-center gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-slate-700" />
                        <div className="w-2.5 h-2.5 rounded-full bg-slate-700" />
                        <div className="w-2.5 h-2.5 rounded-full bg-slate-700" />
                      </div>
                      <div className="text-[11px] font-mono text-slate-400 truncate max-w-[200px]">
                        github.com/eliab23/{project.id}
                      </div>
                    </div>

                    {/* Card Body */}
                    <div className="p-5 rounded-lg bg-slate-900/40 border border-slate-800/60 space-y-3 text-center">
                      <div className="w-12 h-12 mx-auto rounded-xl bg-slate-800/80 border border-slate-700 flex items-center justify-center">
                        <Code2 className="w-6 h-6 text-blue-400" />
                      </div>
                      <div className="space-y-0.5">
                        <h4 className="text-white font-semibold text-sm">
                          {project.title}
                        </h4>
                        <p className="text-[11px] text-slate-400 font-mono">
                          Category: {project.category}
                        </p>
                      </div>

                      {/* Mini Metadata Grid */}
                      <div className="grid grid-cols-2 gap-2 pt-2 text-left text-xs">
                        <div className="p-2 rounded bg-slate-950 border border-slate-800">
                          <span className="text-[10px] text-slate-500 font-mono block">Primary</span>
                          <span className="text-slate-200 font-mono truncate block font-medium">
                            {project.technologies[0]}
                          </span>
                        </div>
                        <div className="p-2 rounded bg-slate-950 border border-slate-800">
                          <span className="text-[10px] text-slate-500 font-mono block">Framework</span>
                          <span className="text-slate-200 font-mono truncate block font-medium">
                            {project.technologies[1] || "Tailwind"}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Git Clone Snippet */}
                    <div className="p-2.5 rounded bg-slate-950 font-mono text-xs text-slate-400 border border-slate-800/80 flex items-center justify-between">
                      <span className="text-blue-400 truncate">
                        $ git clone {project.githubUrl}
                      </span>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* GitHub Direct Link Banner */}
        <div className="mt-12 p-6 sm:p-8 rounded-2xl bg-slate-900/60 border border-slate-800 text-center space-y-3">
          <h3 className="text-lg sm:text-xl font-bold text-white">
            Explore All Repositories on GitHub
          </h3>
          <p className="text-slate-400 text-xs sm:text-sm max-w-lg mx-auto">
            Review commit history, source code architecture, and additional web prototypes directly on GitHub.
          </p>
          <a
            href={portfolioData.personal.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs sm:text-sm transition-colors shadow-sm"
          >
            <FaGithub className="w-4 h-4" />
            <span>github.com/eliab23</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

      </div>
    </section>
  );
}
