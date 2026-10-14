import { portfolioData } from "@/data/portfolio-data";
import {
  FolderGit2,
  ExternalLink,
  
  CheckCircle2,
  Layers,
  Sparkles,
  BookOpen,
  Coffee,
  Smartphone
} from "lucide-react";
import { FaGithub } from "react-icons/fa";

export default function Projects() {
  const { projects } = portfolioData;

  const projectIcons: Record<string, React.ReactNode> = {
    "book-management-system": <BookOpen className="w-6 h-6 text-cyan-400" />,
    "cafeteria-management-system": <Coffee className="w-6 h-6 text-amber-400" />,
    "personal-dev-portfolio-suite": <Smartphone className="w-6 h-6 text-violet-400" />,
  };

  return (
    <section id="projects" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-xs font-mono text-cyan-400 uppercase tracking-wider">
            <Layers className="w-3.5 h-3.5" />
            <span>Featured Portfolio Work</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Projects & Practical Solutions
          </h2>
          <p className="text-gray-400 text-base sm:text-lg">
            Real-world full-stack web platforms and systems engineered with modern performance, clean architecture, and responsive UX.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="space-y-12">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className="p-8 sm:p-10 rounded-3xl bg-zinc-900/50 border border-white/10 hover:border-cyan-500/30 backdrop-blur-xl shadow-2xl transition-all duration-300 group hover:shadow-cyan-500/5"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Left Side: Project Info (7 cols) */}
                <div className="lg:col-span-7 space-y-5">
                  {/* Badges */}
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
                      {project.category}
                    </span>
                    <span className="text-xs font-mono text-gray-500">
                      Project #{index + 1}
                    </span>
                  </div>

                  {/* Title & Subtitle */}
                  <div className="space-y-1">
                    <h3 className="text-2xl sm:text-3xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm font-medium text-cyan-400/90 font-mono">
                      {project.subtitle}
                    </p>
                  </div>

                  {/* Description */}
                  <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                    {project.description}
                  </p>

                  {/* Key Features Bullet Points */}
                  <div className="space-y-2 pt-1">
                    <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider font-mono">
                      Key Highlights & Architecture
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-gray-300">
                      {project.features.map((feat, fIdx) => (
                        <div key={fIdx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Technologies Badges */}
                  <div className="pt-2">
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2.5 py-1 rounded-lg text-xs font-mono bg-white/5 border border-white/10 text-gray-300 hover:text-white"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Links & Actions */}
                  <div className="pt-4 flex flex-wrap items-center gap-3">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-medium text-sm border border-white/10 transition-all hover:scale-[1.02]"
                    >
                      <FaGithub className="w-4 h-4" />
                      <span>View on GitHub</span>
                      <ExternalLink className="w-3.5 h-3.5 text-gray-400" />
                    </a>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 font-medium text-sm border border-cyan-500/30 transition-all"
                    >
                      <FolderGit2 className="w-4 h-4" />
                      <span>Repository Details</span>
                    </a>
                  </div>
                </div>

                {/* Right Side: Visual Mockup / Code Terminal Frame (5 cols) */}
                <div className="lg:col-span-5">
                  <div className="rounded-2xl bg-zinc-950 border border-white/10 p-5 shadow-2xl space-y-4">
                    {/* Simulated Browser/App Header */}
                    <div className="flex items-center justify-between pb-3 border-b border-white/10">
                      <div className="flex items-center gap-2">
                        <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                        <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                        <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                      </div>
                      <div className="text-[11px] font-mono text-gray-400 truncate max-w-[200px]">
                        github.com/eliab23/{project.id}
                      </div>
                    </div>

                    {/* Visual Card Centerpiece */}
                    <div className="p-6 rounded-xl bg-gradient-to-br from-zinc-900 via-zinc-900 to-black border border-white/5 space-y-4 text-center">
                      <div className="w-14 h-14 mx-auto rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                        {projectIcons[project.id] || <Sparkles className="w-7 h-7 text-cyan-400" />}
                      </div>
                      <div className="space-y-1">
                        <h4 className="text-white font-bold text-base">
                          {project.title}
                        </h4>
                        <p className="text-xs text-gray-400 font-mono">
                          Status: Active & Maintained
                        </p>
                      </div>

                      {/* Mini Metric tags */}
                      <div className="grid grid-cols-2 gap-2 pt-2 text-left">
                        <div className="p-2.5 rounded-lg bg-white/5 border border-white/5">
                          <span className="text-[10px] text-gray-400 uppercase font-mono block">Stack</span>
                          <span className="text-xs text-cyan-300 font-semibold truncate block">
                            {project.technologies[0]} + {project.technologies[1]}
                          </span>
                        </div>
                        <div className="p-2.5 rounded-lg bg-white/5 border border-white/5">
                          <span className="text-[10px] text-gray-400 uppercase font-mono block">Database</span>
                          <span className="text-xs text-emerald-400 font-semibold truncate block">
                            {project.technologies.find(t => t.includes("SQL") || t.includes("Database")) || "PostgreSQL"}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Terminal command snippet */}
                    <div className="p-3 rounded-lg bg-black/60 font-mono text-xs text-gray-400 border border-white/5 flex items-center justify-between">
                      <span className="text-cyan-400 truncate">$ git clone https://github.com/eliab23</span>
                      <span className="text-gray-600 text-[10px] flex-shrink-0">git</span>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* GitHub CTA Banner */}
        <div className="mt-14 p-8 rounded-3xl bg-gradient-to-r from-zinc-900 via-zinc-900 to-cyan-950/30 border border-white/10 text-center space-y-4">
          <h3 className="text-xl font-bold text-white">
            Looking for more code repositories and prototypes?
          </h3>
          <p className="text-gray-400 text-sm max-w-xl mx-auto">
            I actively build and experiment with new JavaScript libraries, mobile layouts, and Python algorithms on my GitHub.
          </p>
          <a
            href={portfolioData.personal.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-black font-semibold text-sm hover:bg-gray-200 transition-all shadow-lg"
          >
            <FaGithub className="w-4 h-4" />
            <span>Explore All Repositories on GitHub</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

      </div>
    </section>
  );
}
