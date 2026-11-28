import { ArrowUpRight, ExternalLink, Layers3 } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { portfolioData } from "@/data/portfolio-data";

export default function Projects() {
  const projects = portfolioData.projects;

  return (
    <section id="projects" className="section-space">
      <div className="site-container">
        <div className="mb-12 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div><p className="section-kicker mb-4">Selected work</p><h2 className="section-heading">Things I&apos;ve <span className="text-gradient">been building.</span></h2><p className="section-description mt-5">A selection of applications and experiments that reflect what I&apos;m learning and the problems I enjoy exploring.</p></div>
          <a href={portfolioData.personal.github} target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center gap-2 text-sm font-medium text-blue-300 transition hover:text-blue-200">All repositories <ArrowUpRight size={16} /></a>
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          {projects.map((project, index) => (
            <article key={project.id} className="group overflow-hidden rounded-2xl border border-white/[0.09] bg-gradient-to-br from-[#111d30] to-[#0b1423] transition duration-300 hover:-translate-y-1 hover:border-blue-400/30">
              <div className="relative overflow-hidden border-b border-white/[0.07] bg-[#0a1220] px-5 pb-5 pt-4 sm:px-6">
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex gap-1.5"><span className="size-2 rounded-full bg-rose-400/70" /><span className="size-2 rounded-full bg-amber-300/70" /><span className="size-2 rounded-full bg-emerald-400/70" /></div>
                  <span className="font-mono text-[10px] tracking-widest text-slate-600">PROJECT / {String(index + 1).padStart(2, "0")}</span>
                </div>
                <div className="flex min-h-28 items-center justify-center rounded-xl border border-white/[0.06] bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,.13),transparent_68%)]">
                  <div className="grid size-14 place-items-center rounded-2xl border border-blue-300/20 bg-blue-400/10 text-blue-200 shadow-xl shadow-blue-950/30 transition duration-300 group-hover:scale-110"><Layers3 size={25} /></div>
                </div>
                <span className="absolute bottom-8 right-8 rounded-md border border-white/10 bg-[#0b1423]/90 px-2.5 py-1 font-mono text-[10px] text-slate-400">{project.category}</span>
              </div>

              <div className="p-5 sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div><h3 className="text-xl font-semibold tracking-tight text-white transition group-hover:text-blue-200">{project.title}</h3><p className="mt-1 text-xs font-medium text-blue-300/80">{project.subtitle}</p></div>
                  {project.featured && <span className="rounded-full border border-emerald-400/20 bg-emerald-400/[0.07] px-2.5 py-1 text-[10px] font-medium text-emerald-300">Featured</span>}
                </div>
                <p className="mt-4 text-sm leading-7 text-slate-400">{project.description}</p>
                <ul className="mt-4 space-y-2">
                  {project.features.slice(0, 3).map((feature) => <li key={feature} className="flex gap-2 text-xs leading-5 text-slate-500"><span className="mt-1.5 size-1 shrink-0 rounded-full bg-blue-400" />{feature}</li>)}
                </ul>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => <span key={technology} className="rounded-md border border-white/[0.07] bg-white/[0.025] px-2.5 py-1.5 text-[10px] font-medium text-slate-400">{technology}</span>)}
                </div>
                <div className="mt-6 flex items-center gap-3 border-t border-white/[0.07] pt-4">
                  <a href={project.githubUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-3.5 py-2 text-xs font-semibold text-slate-200 transition hover:border-blue-400/30 hover:bg-white/[0.04]"><FaGithub size={14} /> Source code <ExternalLink size={12} className="text-slate-500" /></a>
                  {project.demoUrl && <a href={project.demoUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-2 py-2 text-xs font-semibold text-blue-300 transition hover:text-blue-200">Live preview <ArrowUpRight size={14} /></a>}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
