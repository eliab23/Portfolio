"use client";

import { useState } from "react";
import { portfolioData } from "@/data/portfolio-data";
import {
  MapPin,
  ExternalLink,
  ChevronRight,
  Mail,
  Code2,
  FileText,
} from "lucide-react";
import { FaGithub, FaTelegram, FaInstagram, FaXTwitter, FaLinkedin } from "react-icons/fa6";

export default function Hero() {
  const [imageError, setImageError] = useState(false);
  const { personal } = portfolioData;

  return (
    <section className="relative pt-28 pb-16 sm:pt-36 sm:pb-20 md:pt-40 md:pb-24 overflow-hidden">
      {/* Background radial accent glow - strict single accent color */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[500px] h-[350px] sm:h-[500px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* Left Column: Introduction & CTAs (7 cols) */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-6 text-center lg:text-left">
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs sm:text-sm text-slate-300 font-mono">
              <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
              <span>4th-Year Software Engineering Student</span>
              <span className="text-slate-500">•</span>
              <span className="text-blue-400">Wolkite University</span>
            </div>

            {/* Main Greeting & Name */}
            <div className="space-y-2">
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
                Hi, I'm <span className="text-blue-500">{personal.name}</span>
              </h1>
              <p className="text-lg sm:text-2xl font-semibold text-slate-300">
                {personal.shortTitle}
              </p>
            </div>

            {/* Pitch */}
            <p className="text-sm sm:text-base md:text-lg text-slate-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Passionate about turning ideas into high-performance digital products.
              Specializing in <span className="text-slate-200 font-medium">Next.js App Router</span>,{" "}
              <span className="text-slate-200 font-medium">React</span>,{" "}
              <span className="text-slate-200 font-medium">TypeScript</span>, and{" "}
              <span className="text-slate-200 font-medium">Tailwind CSS</span>, backed by{" "}
              <span className="text-slate-200 font-medium">Python</span> and relational databases.
            </p>

            {/* Location & Availability Meta */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs sm:text-sm text-slate-400 pt-1">
              <div className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-blue-400" />
                <span>{personal.location}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-blue-500" />
                <span className="text-slate-300">Open for internships & junior roles</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3 pt-2">
              <a
                href="#projects"
                className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm shadow-md shadow-blue-600/20 hover:scale-[1.01] active:scale-[0.99] transition-all"
              >
                <span>View Projects</span>
                <ChevronRight className="w-4 h-4" />
              </a>

              <a
                href="/resume"
                className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 hover:text-white font-medium text-sm border border-slate-800 hover:border-blue-500/40 transition-all"
              >
                <FileText className="w-4 h-4 text-blue-400" />
                <span>View CV / Resume</span>
              </a>

              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-slate-900/60 hover:bg-slate-800 text-slate-300 hover:text-white text-sm border border-slate-800 transition-all"
              >
                <FaGithub className="w-4 h-4" />
                <span>GitHub</span>
                <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
              </a>
            </div>

            {/* Quick Social Badges */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 pt-1 text-xs text-slate-400 font-mono">
              <span className="text-slate-500">Connect:</span>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-900/80 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-blue-400 transition-colors"
                title="LinkedIn Profile"
              >
                <FaLinkedin className="w-3.5 h-3.5 text-blue-400" />
                <span>LinkedIn</span>
              </a>
              <a
                href={personal.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-900/80 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-blue-400 transition-colors"
                title="Telegram @Ebenaab"
              >
                <FaTelegram className="w-3.5 h-3.5 text-blue-400" />
                <span>{personal.telegramHandle}</span>
              </a>
              <a
                href={personal.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-900/80 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white transition-colors"
                title="Twitter / X @eliab7777"
              >
                <FaXTwitter className="w-3.5 h-3.5 text-slate-400" />
                <span>@{personal.twitterHandle}</span>
              </a>
              <a
                href={personal.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-900/80 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-pink-400 transition-colors"
                title="Instagram @eliab451"
              >
                <FaInstagram className="w-3.5 h-3.5 text-pink-400" />
                <span>@{personal.instagramHandle}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Profile Card (5 cols) */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-sm sm:max-w-md group">
              {/* Card Container */}
              <div className="relative rounded-2xl bg-slate-900/80 border border-slate-800 p-5 sm:p-6 shadow-xl backdrop-blur-xl">
                {/* Window Header */}
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800">
                  <div className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-slate-700" />
                    <div className="w-2.5 h-2.5 rounded-full bg-slate-700" />
                    <div className="w-2.5 h-2.5 rounded-full bg-slate-700" />
                  </div>
                  <div className="text-xs font-mono text-slate-400 flex items-center gap-1.5">
                    <Code2 className="w-3.5 h-3.5 text-blue-400" />
                    <span>gezehagn.tsx</span>
                  </div>
                </div>

                {/* Avatar Display */}
                <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-slate-950 border border-slate-800 flex items-center justify-center">
                  {!imageError ? (
                    <img
                      src="/profile.jpg"
                      alt={personal.name}
                      onError={() => setImageError(true)}
                      className="w-full h-full object-cover object-center"
                    />
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-slate-950">
                      <div className="w-20 h-20 rounded-full bg-blue-600/20 border border-blue-500/30 flex items-center justify-center mb-3 text-2xl font-bold text-blue-400 font-mono">
                        GL
                      </div>
                      <h4 className="text-white font-semibold text-base">{personal.name}</h4>
                      <p className="text-xs text-blue-400 mt-1 font-mono">Software Engineering Student</p>
                      <p className="text-xs text-slate-400 mt-1 font-mono">Wolkite University</p>
                    </div>
                  )}

                  {/* Corner Status Pill */}
                  <div className="absolute bottom-3 left-3 right-3 px-3 py-2 rounded-lg bg-slate-950/80 backdrop-blur-md border border-slate-800 flex items-center justify-between text-xs">
                    <span className="text-slate-400 font-mono">Standing:</span>
                    <span className="text-blue-400 font-mono font-medium flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
                      Senior (4th Year)
                    </span>
                  </div>
                </div>

                {/* Stack Footer */}
                <div className="mt-4 pt-3 flex items-center justify-between text-xs text-slate-400 font-mono">
                  <span>Stack: Next.js • TypeScript • Python</span>
                  <span className="text-blue-400">@{personal.handle}</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Metrics Bar */}
        <div className="mt-14 sm:mt-16 pt-8 border-t border-slate-800/80 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 text-center">
          {personal.stats.map((stat, idx) => (
            <div key={idx} className="p-3 rounded-xl bg-slate-900/30 border border-slate-800/50 space-y-1">
              <div className="text-xl sm:text-2xl font-bold text-blue-400 font-mono">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm font-medium text-slate-200">{stat.label}</div>
              <div className="text-[11px] text-slate-500 font-mono">{stat.subtext}</div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
