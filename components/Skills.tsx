import { portfolioData } from "@/data/portfolio-data";
import { Layout, Server, GitBranch } from "lucide-react";

export default function Skills() {
  const { skills } = portfolioData;

  const categoryIcons: Record<string, React.ReactNode> = {
    "Frontend Engineering": <Layout className="w-5 h-5 text-blue-400" />,
    "Backend & Databases": <Server className="w-5 h-5 text-blue-400" />,
    "Tools & Deployment": <GitBranch className="w-5 h-5 text-blue-400" />,
  };

  return (
    <section id="skills" className="py-16 sm:py-20 md:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-2.5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-mono text-blue-400 uppercase tracking-wider">
            <span>Technical Skills</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            Technologies & Frameworks
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Core toolkit focused on modern TypeScript/React ecosystems, Next.js, and Python backend services.
          </p>
        </div>

        {/* 3-Column Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {skills.map((category, idx) => (
            <div
              key={idx}
              className="p-6 sm:p-7 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-blue-500/30 backdrop-blur-xl transition-all duration-300 group"
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 pb-4 mb-5 border-b border-slate-800">
                <div className="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700/60 group-hover:border-blue-500/40 transition-colors">
                  {categoryIcons[category.title] || <Layout className="w-5 h-5 text-blue-400" />}
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-blue-400 transition-colors">
                    {category.title}
                  </h3>
                  <p className="text-xs text-slate-400 font-mono">
                    {category.skills.length} core competencies
                  </p>
                </div>
              </div>

              {/* Skills Badges Grid */}
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, sIdx) => (
                  <div
                    key={sIdx}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                      skill.highlight
                        ? "bg-blue-500/10 border border-blue-500/30 text-blue-300"
                        : "bg-slate-800/60 border border-slate-700/50 text-slate-300 hover:border-slate-600"
                    }`}
                  >
                    {skill.highlight && (
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                    )}
                    <span>{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Highlight Banner */}
        <div className="mt-8 p-5 sm:p-6 rounded-xl bg-slate-900/40 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="space-y-1">
            <h4 className="text-sm font-semibold text-white">Full-Stack Next.js & TypeScript Architecture</h4>
            <p className="text-xs text-slate-400">
              Experienced in building responsive web applications with server-side rendering, client state, and relational databases.
            </p>
          </div>
          <a
            href="#projects"
            className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white transition-colors whitespace-nowrap"
          >
            Explore Projects
          </a>
        </div>

      </div>
    </section>
  );
}
