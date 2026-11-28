import { Code2, Database, GitBranch, Layers3 } from "lucide-react";
import { portfolioData } from "@/data/portfolio-data";

const iconMap: Record<string, typeof Code2> = {
  Layout: Layers3,
  Server: Database,
  GitBranch: GitBranch,
};

export default function Skills() {
  return (
    <section id="skills" className="section-space border-y border-white/[0.06] bg-white/[0.015]">
      <div className="site-container">
        <div className="mb-12 max-w-2xl"><p className="section-kicker mb-4">Tools in my toolbox</p><h2 className="section-heading">Technologies I <span className="text-gradient">work with.</span></h2><p className="section-description mt-5">A growing toolkit shaped by coursework, personal projects, and continuous practice. I focus on understanding the fundamentals behind the tools I use.</p></div>
        <div className="grid gap-4 md:grid-cols-3">
          {portfolioData.skills.map((category) => {
            const Icon = iconMap[category.icon] || Code2;
            return (
              <article key={category.title} className="panel p-5 sm:p-6">
                <div className="mb-6 flex items-center gap-3"><span className="grid size-10 place-items-center rounded-xl border border-blue-400/20 bg-blue-400/10 text-blue-300"><Icon size={19} /></span><h3 className="font-semibold text-white">{category.title}</h3></div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span key={skill.name} className={"rounded-lg border px-3 py-2 text-xs transition " + (skill.highlight ? "border-blue-400/20 bg-blue-400/[0.08] text-blue-100" : "border-white/[0.08] bg-white/[0.025] text-slate-400")}>
                      {skill.name}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
        <div className="mt-5 flex items-start gap-3 rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-3.5 text-xs leading-6 text-slate-500">
          <Code2 size={16} className="mt-0.5 shrink-0 text-blue-300" />
          <p>My toolkit is evolving. I prefer to show the technologies I&apos;ve used in projects rather than assign artificial percentage scores to my skills.</p>
        </div>
      </div>
    </section>
  );
}
