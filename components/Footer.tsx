import { portfolioData } from "@/data/portfolio-data";
import { Mail, Phone, ArrowUp } from "lucide-react";
import { FaGithub, FaTelegram, FaInstagram, FaXTwitter, FaLinkedin } from "react-icons/fa6";

export default function Footer() {
  const { personal } = portfolioData;

  return (
    <footer className="border-t border-slate-800 bg-slate-950/70 backdrop-blur-md relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center justify-between">
          
          {/* Left Column: Monogram & Summary (6 cols) */}
          <div className="md:col-span-6 space-y-2.5">
            <div className="flex items-center gap-2.5">
              <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-blue-600 text-white font-extrabold text-xs font-mono">
                GL
              </span>
              <span className="text-base sm:text-lg font-bold text-white font-mono tracking-tight">
                {personal.name}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 max-w-md leading-relaxed">
              4th-Year Software Engineering student at Wolkite University, based in {personal.location}.
              Focused on modern web and full-stack software development.
            </p>
          </div>

          {/* Center Column: Quick Nav (3 cols) */}
          <div className="md:col-span-3">
            <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs font-medium text-slate-400">
              <a href="#about" className="hover:text-blue-400 transition-colors">About</a>
              <a href="#roadmap" className="hover:text-blue-400 transition-colors">Roadmap</a>
              <a href="#skills" className="hover:text-blue-400 transition-colors">Skills</a>
              <a href="#projects" className="hover:text-blue-400 transition-colors">Projects</a>
              <a href="#education" className="hover:text-blue-400 transition-colors">Education</a>
              <a href="#contact" className="hover:text-blue-400 transition-colors">Contact</a>
            </div>
          </div>

          {/* Right Column: Socials & Back to Top (3 cols) */}
          <div className="md:col-span-3 flex md:justify-end items-center flex-wrap gap-2">
            <a
              href={personal.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-blue-400 border border-slate-800 transition-colors"
              aria-label="Telegram (@Ebenaab)"
              title="Telegram: @Ebenaab"
            >
              <FaTelegram className="w-4 h-4" />
            </a>

            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-blue-400 border border-slate-800 transition-colors"
              aria-label="LinkedIn Profile"
              title="LinkedIn Profile"
            >
              <FaLinkedin className="w-4 h-4" />
            </a>

            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800 transition-colors"
              aria-label="GitHub Profile"
              title="GitHub"
            >
              <FaGithub className="w-4 h-4" />
            </a>

            <a
              href={personal.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800 transition-colors"
              aria-label="Twitter / X (@eliab7777)"
              title="Twitter / X: @eliab7777"
            >
              <FaXTwitter className="w-4 h-4" />
            </a>

            <a
              href={personal.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-pink-400 border border-slate-800 transition-colors"
              aria-label="Instagram (@eliab451)"
              title="Instagram: @eliab451"
            >
              <FaInstagram className="w-4 h-4" />
            </a>

            <a
              href={`mailto:${personal.email}`}
              className="p-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800 transition-colors"
              aria-label="Email"
              title="Email"
            >
              <Mail className="w-4 h-4" />
            </a>

            <a
              href={`tel:${personal.phone}`}
              className="p-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800 transition-colors"
              aria-label="Phone"
              title="Phone"
            >
              <Phone className="w-4 h-4" />
            </a>

            <a
              href="#"
              className="p-2.5 rounded-lg bg-blue-600/10 hover:bg-blue-600/20 text-blue-400 border border-blue-500/20 transition-colors ml-1"
              aria-label="Back to top"
              title="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </a>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-6 border-t border-slate-800/60 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 font-mono">
          <p>© {new Date().getFullYear()} {personal.name}. All rights reserved.</p>
          <p>Next.js • TypeScript • Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
