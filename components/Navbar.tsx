"use client";

import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { portfolioData } from "@/data/portfolio-data";

const links = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { personal } = portfolioData;

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
      <div className="site-container">
        <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#09111f]/85 px-4 py-3 shadow-2xl shadow-black/20 backdrop-blur-xl sm:px-5">
          <a href="#home" className="group flex items-center gap-3" aria-label="Go to homepage">
            <span className="grid size-9 place-items-center rounded-xl bg-blue-500 text-sm font-bold tracking-tight text-white shadow-lg shadow-blue-500/20">GL</span>
            <span className="text-sm font-semibold tracking-tight text-slate-100 sm:text-base">
              Gezehagn<span className="text-blue-400">.dev</span>
            </span>
          </a>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
            {links.map((link) => (
              <a key={link.href} href={link.href} className="rounded-lg px-3 py-2 text-sm text-slate-400 transition hover:bg-white/5 hover:text-white">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:block">
            <a href="#contact" className="inline-flex items-center gap-2 rounded-xl border border-blue-400/30 bg-blue-500/10 px-4 py-2.5 text-sm font-semibold text-blue-200 transition hover:border-blue-300/60 hover:bg-blue-500/20">
              Let&apos;s talk <ArrowUpRight size={16} />
            </a>
          </div>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="grid size-10 place-items-center rounded-xl border border-white/10 text-slate-200 transition hover:bg-white/5 md:hidden"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {open && (
          <nav className="mt-2 rounded-2xl border border-white/10 bg-[#0b1424]/95 p-3 shadow-2xl backdrop-blur-xl md:hidden" aria-label="Mobile navigation">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-4 py-3 text-sm text-slate-300 transition hover:bg-white/5 hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <a href={personal.github} target="_blank" rel="noreferrer" className="mt-2 flex items-center justify-between rounded-xl border border-white/10 px-4 py-3 text-sm text-slate-300">
              View GitHub <ArrowUpRight size={16} />
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}
