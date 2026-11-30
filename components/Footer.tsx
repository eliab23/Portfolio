import { portfolioData } from "@/data/portfolio-data";
import { FaGithub, FaLinkedin, FaTelegram } from "react-icons/fa6";

export default function Footer() {
  const { personal } = portfolioData;

  return (
    <footer className="border-t border-slate-200 dark:border-slate-800/60 py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs font-mono text-slate-500">
          © {new Date().getFullYear()} {personal.name}
        </p>

        <div className="flex items-center gap-4 text-slate-500 dark:text-slate-400">
          <a
            href={personal.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-slate-900 dark:hover:text-white transition-colors"
            aria-label="GitHub"
          >
            <FaGithub className="w-4 h-4" />
          </a>
          <a
            href={personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            aria-label="LinkedIn"
          >
            <FaLinkedin className="w-4 h-4" />
          </a>
          <a
            href={personal.telegram}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            aria-label="Telegram"
          >
            <FaTelegram className="w-4 h-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
