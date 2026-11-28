import { ArrowDown, ArrowUpRight, Code2, Mail, MapPin } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { portfolioData } from "@/data/portfolio-data";

export default function Hero() {
  const { personal } = portfolioData;

  return (
    <section id="home" className="relative isolate overflow-hidden pb-16 pt-36 sm:pb-20 sm:pt-44 lg:pt-48">
      <div className="grid-pattern pointer-events-none absolute inset-x-0 top-0 -z-10 h-[38rem] opacity-70" />
      <div className="pointer-events-none absolute -right-40 top-28 -z-10 size-[28rem] rounded-full bg-blue-500/10 blur-[120px]" />
      <div className="site-container">
        <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_.85fr] lg:gap-16">
          <div className="animate-fade-up">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.07] px-3.5 py-2 text-xs font-medium text-emerald-300">
              <span className="size-1.5 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,.8)]" />
              Open to learning, collaboration & opportunities
            </div>

            <p className="section-kicker mb-5">Hello, I&apos;m</p>
            <h1 className="max-w-3xl text-5xl font-bold leading-[1.04] tracking-[-.065em] text-white sm:text-6xl lg:text-[4.7rem]">
              {personal.name.split(" ")[0]} <span className="text-gradient">{personal.name.split(" ").slice(1).join(" ")}</span>
            </h1>
            <h2 className="mt-5 text-xl font-medium tracking-tight text-slate-300 sm:text-2xl">
              Software Engineering Student <span className="text-blue-400">·</span> Developer
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
              I enjoy turning ideas into useful digital experiences. I build web applications, explore intelligent technologies, and keep growing through hands-on projects and problem-solving.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-slate-400">
              <span className="inline-flex items-center gap-2"><MapPin size={15} className="text-blue-400" />{personal.location}</span>
              <span className="inline-flex items-center gap-2"><Code2 size={15} className="text-blue-400" />{personal.institution}</span>
            </div>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href="#projects" className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-500 px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition hover:-translate-y-0.5 hover:bg-blue-400">
                Explore my work <ArrowDown size={17} />
              </a>
              <a href="#contact" className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-5 py-3.5 text-sm font-semibold text-slate-200 transition hover:border-blue-400/40 hover:bg-white/[0.06]">
                Get in touch <ArrowUpRight size={17} />
              </a>
            </div>

            <div className="mt-8 flex items-center gap-3">
              <span className="mr-1 text-xs uppercase tracking-[.16em] text-slate-600">Find me</span>
              <a aria-label="GitHub" href={personal.github} target="_blank" rel="noreferrer" className="grid size-10 place-items-center rounded-xl border border-white/10 text-slate-400 transition hover:border-blue-400/40 hover:text-white"><FaGithub size={17} /></a>
              <a aria-label="LinkedIn" href={personal.linkedin} target="_blank" rel="noreferrer" className="grid size-10 place-items-center rounded-xl border border-white/10 text-slate-400 transition hover:border-blue-400/40 hover:text-white"><FaLinkedin size={17} /></a>
              <a aria-label="Email" href={"mailto:" + personal.email} className="grid size-10 place-items-center rounded-xl border border-white/10 text-slate-400 transition hover:border-blue-400/40 hover:text-white"><Mail size={17} /></a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[26rem] animate-float-soft">
            <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-blue-500/20 via-transparent to-cyan-400/10 blur-2xl" />
            <div className="panel relative overflow-hidden p-3">
              <div className="flex items-center justify-between border-b border-white/[0.08] px-3 pb-3 pt-2">
                <div className="flex gap-1.5"><span className="size-2.5 rounded-full bg-rose-400/80" /><span className="size-2.5 rounded-full bg-amber-300/80" /><span className="size-2.5 rounded-full bg-emerald-400/80" /></div>
                <span className="font-mono text-[11px] text-slate-500">profile.tsx</span>
                <Code2 size={15} className="text-blue-300" />
              </div>
              <div className="relative mt-3 aspect-[4/4.5] overflow-hidden rounded-xl bg-gradient-to-br from-slate-800 to-slate-950">
                <img src="/profile.jpg" alt={personal.name} className="h-full w-full object-cover object-center" />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#07101e] via-[#07101e]/80 to-transparent px-5 pb-5 pt-16">
                  <p className="text-lg font-semibold text-white">{personal.name}</p>
                  <p className="mt-1 text-sm text-blue-200">Software Engineering Student</p>
                </div>
              </div>
              <div className="flex items-center justify-between px-3 py-4">
                <div><p className="text-[10px] uppercase tracking-[.16em] text-slate-500">Currently focused on</p><p className="mt-1 text-sm font-medium text-slate-200">Web · Python · AI exploration</p></div>
                <span className="rounded-lg border border-blue-400/20 bg-blue-400/10 px-2.5 py-1.5 font-mono text-xs text-blue-200">GL / 01</span>
              </div>
            </div>
            <div className="absolute -left-8 top-24 hidden rounded-xl border border-white/10 bg-[#101c30]/95 px-4 py-3 shadow-xl backdrop-blur sm:block">
              <p className="font-mono text-[10px] uppercase tracking-widest text-slate-500">Mindset</p>
              <p className="mt-1 text-sm font-semibold text-slate-100">Learn · Build · Improve</p>
            </div>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-3 border-t border-white/[0.08] pt-7 sm:grid-cols-4 sm:gap-6">
          {personal.stats.map((stat) => (
            <div key={stat.label} className="py-2">
              <p className="text-xl font-semibold tracking-tight text-white sm:text-2xl">{stat.value}</p>
              <p className="mt-1 text-sm font-medium text-slate-300">{stat.label}</p>
              <p className="mt-1 text-xs text-slate-600">{stat.subtext}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
