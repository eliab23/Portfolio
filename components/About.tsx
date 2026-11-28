import { ArrowUpRight, Check, Code2, Compass, Lightbulb, Workflow } from "lucide-react";
import { portfolioData } from "@/data/portfolio-data";

const icons = [Code2, Workflow, Compass];

export default function About() {
  const { personal, services } = portfolioData;

  return (
    <section id="about" className="section-space">
      <div className="site-container">
        <div className="mb-12 grid gap-5 lg:grid-cols-[.8fr_1.2fr] lg:items-end">
          <div><p className="section-kicker mb-4">A little about me</p><h2 className="section-heading">Curious by nature. <span className="text-gradient">Building with purpose.</span></h2></div>
          <p className="section-description lg:justify-self-end">
            I&apos;m a Software Engineering student at {personal.institution}. I&apos;m interested in how thoughtful engineering, clean interfaces, and useful technology can solve everyday problems.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-[1.1fr_.9fr]">
          <div className="panel p-6 sm:p-8">
            <div className="mb-6 flex items-center gap-3"><span className="grid size-10 place-items-center rounded-xl border border-blue-400/20 bg-blue-400/10 text-blue-300"><Lightbulb size={19} /></span><h3 className="text-lg font-semibold text-white">My approach</h3></div>
            <div className="space-y-4 text-sm leading-7 text-slate-400 sm:text-base">
              {personal.bio.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
            </div>
            <div className="mt-7 grid gap-3 border-t border-white/[0.08] pt-6 sm:grid-cols-2">
              {["Build useful, user-focused solutions", "Keep code clear and maintainable", "Learn through consistent practice", "Stay curious and open to feedback"].map((item) => (
                <div key={item} className="flex items-start gap-2.5 text-sm text-slate-300"><Check size={16} className="mt-0.5 shrink-0 text-blue-300" /><span>{item}</span></div>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-slate-200"><span className="h-px w-6 bg-blue-400" /> Areas I enjoy working in</div>
            {services.map((service, index) => {
              const Icon = icons[index % icons.length];
              return (
                <div key={service.title} className="group rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 transition hover:border-blue-400/30 hover:bg-blue-400/[0.04]">
                  <div className="flex items-start gap-4">
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-white/10 bg-slate-900 text-blue-300"><Icon size={19} /></span>
                    <div className="min-w-0"><h3 className="font-semibold text-slate-100">{service.title}</h3><p className="mt-2 text-sm leading-6 text-slate-500">{service.description}</p></div>
                    <ArrowUpRight size={17} className="mt-1 shrink-0 text-slate-600 transition group-hover:text-blue-300" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
