"use client";

import { portfolioData } from "@/data/portfolio-data";
import { ExternalLink, Image as ImageIcon } from "lucide-react";
import { FaGithub } from "react-icons/fa6";

export default function Projects() {
  const featured = portfolioData.projects.filter((p) => p.featured);

  return (
    <section
      id="projects"
      className="py-14 sm:py-20 border-t border-slate-200 dark:border-slate-800/60"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight mb-8">
          Projects
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {featured.map((project) => (
            <article
              key={project.id}
              className="flex flex-col rounded-xl bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800/80 hover:border-blue-500/50 dark:hover:border-blue-500/40 overflow-hidden transition-colors"
            >
              {/* Screenshot */}
              <div className="aspect-video bg-slate-100 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800/80 flex items-center justify-center overflow-hidden">
                {project.screenshotUrl ? (
                  <img
                    src={project.screenshotUrl}
                    alt={`${project.title} preview`}
                    className="w-full h-full object-cover object-top"
                    onError={(e) => {
                      const target = e.currentTarget;
                      target.style.display = "none";
                      if (target.nextElementSibling) {
                        (target.nextElementSibling as HTMLElement).style.display = "flex";
                      }
                    }}
                  />
                ) : null}
                <div
                  className="w-full h-full flex flex-col items-center justify-center gap-2 text-slate-400 dark:text-slate-600"
                  style={{ display: project.screenshotUrl ? "none" : "flex" }}
                >
                  <ImageIcon className="w-6 h-6" />
                  <span className="text-xs font-mono">{project.title}</span>
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 p-5 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base sm:text-lg font-semibold text-slate-900 dark:text-white">
                      {project.title}
                    </h3>
                    <span className="text-[11px] font-mono text-blue-600 dark:text-blue-400 shrink-0">
                      {project.category}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded text-[11px] font-mono bg-slate-100 text-slate-700 border border-slate-200 dark:bg-slate-800/80 dark:text-slate-300 dark:border-slate-700/60"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-4 pt-1 text-xs font-medium">
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 transition-colors"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white transition-colors"
                    >
                      <FaGithub className="w-3.5 h-3.5" />
                      <span>Source</span>
                    </a>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
