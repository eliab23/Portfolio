"use client";

import { useState } from "react";
import { portfolioData } from "@/data/portfolio-data";
import { ArrowRight, Download, MapPin } from "lucide-react";

export default function Hero() {
  const [imageError, setImageError] = useState(false);
  const { personal } = portfolioData;

  return (
    <section className="pt-28 pb-14 sm:pt-36 sm:pb-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col-reverse md:flex-row items-center md:items-start justify-between gap-8 md:gap-12">
          {/* Left: Pragmatic Intro */}
          <div className="flex-1 space-y-5 text-center md:text-left">
            <div className="space-y-1.5">
              <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white">
                {personal.name}
              </h1>
              {/* <p className="text-sm sm:text-base font-mono text-blue-600 dark:text-blue-400">
                {personal.title}
              </p> */}
            </div>

            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-xl mx-auto md:mx-0 leading-relaxed">
              {personal.summary}
            </p>

            <div className="flex items-center justify-center md:justify-start gap-2 text-xs font-mono text-slate-500">
              <MapPin className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
              <span>{personal.location}</span>
            </div>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 dark:hover:bg-blue-500 text-white text-sm font-medium transition-colors"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="/cv.html"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white hover:bg-slate-100 text-slate-800 border border-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 dark:text-slate-200 dark:border-slate-800 text-sm font-medium transition-colors"
              >
                <Download className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                <span>Download Resume</span>
              </a>
            </div>
          </div>

          {/* Right: Profile Photo */}
          <div className="w-40 h-40 sm:w-48 sm:h-48 md:w-56 md:h-56 shrink-0 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900">
            {!imageError ? (
              <img
                src="/profile.jpg"
                alt={personal.name}
                onError={() => setImageError(true)}
                className="w-full h-full object-cover object-center"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-2xl font-bold text-blue-600 dark:text-blue-400 font-mono">
                GL
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
