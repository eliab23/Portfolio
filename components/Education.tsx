import { ArrowUpRight, BookOpen, GraduationCap, MapPin } from "lucide-react";
import { portfolioData } from "@/data/portfolio-data";

export default function Education() {
  return (
    <section id="education" className="section-space border-y border-white/[0.06] bg-white/[0.015]">
      <div className="site-container">
        <div className="mb-12"><p className="section-kicker mb-4">Learning journey</p><h2 className="section-heading">Building the <span className="text-gradient">foundations.</span></h2><p className="section-description mt-5">My academic background and the concepts that continue to shape how I approach software development.</p></div>
        <div className="space-y-5">
          {portfolioData.education.map((item) => (
            <article key={item.institution} className="panel p-6 sm:p-8">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-start gap-4">
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl border border-blue-400/20 bg-blue-400/10 text-blue-200"><GraduationCap size={23} /></span>
                  <div><span className="text-xs font-medium uppercase tracking-[.14em] text-blue-300">{item.status}</span><h3 className="mt-2 text-xl font-semibold tracking-tight text-white sm:text-2xl">{item.degree}</h3><p className="mt-2 text-sm font-medium text-slate-300">{item.institution}</p><div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-500"><span className="inline-flex items-center gap-1.5"><BookOpen size={13} />{item.period}</span><span className="inline-flex items-center gap-1.5"><MapPin size={13} />{item.location}</span></div></div>
                </div>
                <span className="w-fit rounded-lg border border-white/[0.08] px-3 py-2 text-xs text-slate-400">Academic background</span>
              </div>
              <p className="mt-7 max-w-4xl text-sm leading-7 text-slate-400">{item.description}</p>
              <div className="mt-6 grid gap-3 border-t border-white/[0.08] pt-5 md:grid-cols-3">
                {item.highlights.map((highlight) => <div key={highlight} className="flex gap-2.5 text-xs leading-6 text-slate-400"><ArrowUpRight size={15} className="mt-1 shrink-0 text-blue-300" />{highlight}</div>)}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
