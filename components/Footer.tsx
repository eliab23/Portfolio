import { ArrowUp, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { portfolioData } from "@/data/portfolio-data";

export default function Footer() {
  const { personal } = portfolioData;

  return (
    <footer className="border-t border-white/[0.07] bg-[#070c15]">
      <div className="site-container flex flex-col gap-6 py-8 sm:flex-row sm:items-center sm:justify-between">
        <div><a href="#home" className="text-sm font-semibold tracking-tight text-white">Gezehagn<span className="text-blue-400">.dev</span></a><p className="mt-1 text-xs text-slate-600">Learning, building, and improving — one project at a time.</p></div>
        <div className="flex items-center gap-2">
          <a aria-label="GitHub" href={personal.github} target="_blank" rel="noreferrer" className="grid size-9 place-items-center rounded-lg border border-white/[0.08] text-slate-500 transition hover:text-white"><FaGithub size={15} /></a>
          <a aria-label="LinkedIn" href={personal.linkedin} target="_blank" rel="noreferrer" className="grid size-9 place-items-center rounded-lg border border-white/[0.08] text-slate-500 transition hover:text-white"><FaLinkedin size={15} /></a>
          <a aria-label="Email" href={"mailto:" + personal.email} className="grid size-9 place-items-center rounded-lg border border-white/[0.08] text-slate-500 transition hover:text-white"><Mail size={15} /></a>
          <a aria-label="Back to top" href="#home" className="ml-2 grid size-9 place-items-center rounded-lg border border-blue-400/20 bg-blue-400/10 text-blue-200 transition hover:bg-blue-400/20"><ArrowUp size={15} /></a>
        </div>
        <p className="text-xs text-slate-600 sm:text-right">© {new Date().getFullYear()} {personal.name}. Built with Next.js.</p>
      </div>
    </footer>
  );
}
