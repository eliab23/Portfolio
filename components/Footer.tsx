import { portfolioData } from "@/data/portfolio-data";
import { Github, Mail, Phone, ArrowUp, Heart } from "lucide-react";

export default function Footer() {
  const { personal } = portfolioData;

  const currentYear = 2026;

  return (
    <footer className="border-t border-white/10 bg-black/60 backdrop-blur-md relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center justify-between">
          
          {/* Left Column: Monogram & Bio (6 cols) */}
          <div className="md:col-span-6 space-y-3">
            <div className="flex items-center gap-2">
              <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 text-black font-extrabold text-sm shadow-md shadow-cyan-500/20 font-mono">
                GL
              </span>
              <span className="text-lg font-bold text-white font-mono tracking-tight">
                {personal.name}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-gray-400 max-w-md leading-relaxed">
              {personal.title} based in {personal.location}. Focused on building responsive, human-centered web and mobile experiences.
            </p>
          </div>

          {/* Center Column: Quick Nav Links (3 cols) */}
          <div className="md:col-span-3">
            <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs font-medium text-gray-400">
              <a href="#about" className="hover:text-cyan-400 transition-colors">About</a>
              <a href="#skills" className="hover:text-cyan-400 transition-colors">Skills</a>
              <a href="#projects" className="hover:text-cyan-400 transition-colors">Projects</a>
              <a href="#education" className="hover:text-cyan-400 transition-colors">Education</a>
              <a href="#contact" className="hover:text-cyan-400 transition-colors">Contact</a>
            </div>
          </div>

          {/* Right Column: Socials & Back to Top (3 cols) */}
          <div className="md:col-span-3 flex md:justify-end items-center gap-3">
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white border border-white/10 transition-colors"
              aria-label="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>

            <a
              href={`mailto:${personal.email}`}
              className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white border border-white/10 transition-colors"
              aria-label="Email"
            >
              <Mail className="w-4 h-4" />
            </a>

            <a
              href={`tel:${personal.phone}`}
              className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white border border-white/10 transition-colors"
              aria-label="Phone"
            >
              <Phone className="w-4 h-4" />
            </a>

            <a
              href="#"
              className="p-2.5 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 border border-cyan-500/20 transition-colors"
              aria-label="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </a>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500 font-mono">
          <p>© {currentYear} {personal.name}. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            <span>Crafted with Next.js, Tailwind CSS & shadcn/ui</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
