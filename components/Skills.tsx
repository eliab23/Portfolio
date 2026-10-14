import { portfolioData } from "@/data/portfolio-data";
import {
  Layout,
  Server,
  Smartphone,
  GitBranch,
  Terminal,
  CheckCircle,
  Zap,
} from "lucide-react";

export default function Skills() {
  const { skills } = portfolioData;

  const categoryIcons: Record<string, React.ReactNode> = {
    "Frontend Engineering": <Layout className="w-5 h-5 text-cyan-400" />,
    "Backend & Databases": <Server className="w-5 h-5 text-emerald-400" />,
    "Mobile & Architecture": <Smartphone className="w-5 h-5 text-violet-400" />,
    "Tools, Workflow & DevOps": <GitBranch className="w-5 h-5 text-blue-400" />,
  };

  return (
    <section id="skills" className="py-20 md:py-28 relative">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-10 w-96 h-96 bg-cyan-600/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-xs font-mono text-cyan-400 uppercase tracking-wider">
            <Zap className="w-3.5 h-3.5" />
            <span>Tech Arsenal</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Skills, Frameworks & Tooling
          </h2>
          <p className="text-gray-400 text-base sm:text-lg">
            A balanced full-stack toolkit centered on the modern JavaScript/TypeScript ecosystem, Python backends, and responsive UI craft.
          </p>
        </div>

        {/* 4-Box Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {skills.map((category, idx) => (
            <div
              key={idx}
              className="p-7 rounded-3xl bg-zinc-900/50 border border-white/10 hover:border-cyan-500/30 backdrop-blur-xl transition-all duration-300 group hover:shadow-xl hover:shadow-cyan-500/5"
            >
              {/* Category Header */}
              <div className="flex items-center justify-between pb-5 mb-6 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 group-hover:scale-110 transition-transform">
                    {categoryIcons[category.title] || <Terminal className="w-5 h-5 text-cyan-400" />}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">
                      {category.title}
                    </h3>
                    <p className="text-xs text-gray-400 font-mono">
                      {category.skills.length} core technologies
                    </p>
                  </div>
                </div>
              </div>

              {/* Skills Badges Grid */}
              <div className="flex flex-wrap gap-2.5">
                {category.skills.map((skill, sIdx) => (
                  <div
                    key={sIdx}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 ${
                      skill.highlight
                        ? "bg-cyan-500/10 border border-cyan-500/30 text-cyan-200 hover:bg-cyan-500/20 hover:border-cyan-400 shadow-sm shadow-cyan-500/10"
                        : "bg-white/5 border border-white/5 text-gray-300 hover:bg-white/10 hover:border-white/20"
                    }`}
                  >
                    {skill.highlight && (
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                    )}
                    <span>{skill.name}</span>
                    <span className="text-[10px] text-gray-500 font-mono pl-1">
                      {skill.level}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Highlight Banner: shadcn/ui & Next.js Specialization */}
        <div className="mt-10 p-6 rounded-2xl bg-gradient-to-r from-zinc-900 via-zinc-900 to-cyan-950/40 border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-400 text-black font-extrabold flex items-center justify-center font-mono text-sm">
              ▲
            </div>
            <div>
              <h4 className="text-white font-semibold text-sm">Modern Stack Enthusiast</h4>
              <p className="text-xs text-gray-400">
                Specialized in building lightning-fast React applications with Next.js App Router and accessible shadcn/ui components.
              </p>
            </div>
          </div>
          <a
            href="#projects"
            className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-gray-200 hover:text-white transition-colors whitespace-nowrap"
          >
            See in Action ↓
          </a>
        </div>

      </div>
    </section>
  );
}
