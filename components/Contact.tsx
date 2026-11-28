import { ArrowUpRight, Mail, Send } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { portfolioData } from "@/data/portfolio-data";

export default function Contact() {
  const { personal } = portfolioData;

  return (
    <section id="contact" className="section-space">
      <div className="site-container">
        <div className="relative isolate overflow-hidden rounded-[1.75rem] border border-blue-300/15 bg-gradient-to-br from-[#12233d] via-[#0d1a2e] to-[#0a1423] px-6 py-10 sm:px-10 sm:py-14 lg:px-14">
          <div className="pointer-events-none absolute -right-20 -top-28 -z-10 size-96 rounded-full bg-blue-500/15 blur-[100px]" />
          <div className="grid gap-10 lg:grid-cols-[1.1fr_.9fr] lg:items-center">
            <div>
              <p className="section-kicker mb-5">Have an idea?</p>
              <h2 className="max-w-xl text-4xl font-bold leading-tight tracking-[-.055em] text-white sm:text-5xl">Let&apos;s build something <span className="text-gradient">meaningful.</span></h2>
              <p className="mt-5 max-w-xl text-sm leading-7 text-slate-400 sm:text-base">I&apos;m open to connecting with developers, teams, and people working on thoughtful projects. If you have an opportunity or just want to exchange ideas, I&apos;d be glad to hear from you.</p>
              <a href={"mailto:" + personal.email + "?subject=Hello%20Gezehagn"} className="mt-8 inline-flex items-center gap-2 rounded-xl bg-blue-500 px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-950/40 transition hover:-translate-y-0.5 hover:bg-blue-400">Send me an email <Send size={16} /></a>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#07111f]/55 p-5 backdrop-blur sm:p-6">
              <p className="text-xs font-semibold uppercase tracking-[.15em] text-slate-500">Contact details</p>
              <a href={"mailto:" + personal.email} className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-white/[0.025] p-4 transition hover:border-blue-300/30">
                <span className="flex min-w-0 items-center gap-3"><span className="grid size-10 shrink-0 place-items-center rounded-lg bg-blue-400/10 text-blue-200"><Mail size={18} /></span><span className="min-w-0"><span className="block text-xs text-slate-500">Email</span><span className="mt-1 block truncate text-sm font-medium text-slate-100">{personal.email}</span></span></span>
                <ArrowUpRight size={17} className="shrink-0 text-slate-500" />
              </a>
              <div className="mt-5 flex flex-wrap gap-3">
                <a href={personal.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-3.5 py-2.5 text-xs font-medium text-slate-300 transition hover:border-blue-300/30 hover:text-white"><FaGithub size={15} /> GitHub</a>
                <a href={personal.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-3.5 py-2.5 text-xs font-medium text-slate-300 transition hover:border-blue-300/30 hover:text-white"><FaLinkedin size={15} /> LinkedIn</a>
                <a href={personal.telegram} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-3.5 py-2.5 text-xs font-medium text-slate-300 transition hover:border-blue-300/30 hover:text-white"><Send size={14} /> Telegram</a>
              </div>
              <p className="mt-6 border-t border-white/[0.08] pt-5 text-xs text-slate-500">{personal.location} <span className="mx-2 text-slate-700">/</span> {personal.timezone}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
