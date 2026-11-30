"use client";

import Link from "next/link";
import { ArrowLeft, Printer, ExternalLink } from "lucide-react";

export default function ResumePage() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-[#0b0f19] text-slate-100 py-8 px-4 sm:px-6 lg:px-8">
      {/* Top action bar - hidden during print */}
      <div className="max-w-4xl mx-auto mb-6 flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-xl bg-slate-900 border border-slate-800 shadow-xl print:hidden">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-300 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4 text-blue-400" />
          <span>Back to Portfolio</span>
        </Link>

        <div className="flex items-center gap-2.5">
          <a
            href="/cv.html"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-colors"
          >
            <span>Clean View</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>

          <button
            onClick={handlePrint}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-sm shadow-blue-600/30 transition-all hover:scale-[1.01]"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print / Save as PDF</span>
          </button>
        </div>
      </div>

      {/* Main Resume Sheet */}
      <main className="max-w-4xl mx-auto bg-white text-slate-900 rounded-xl p-8 sm:p-12 md:p-14 shadow-2xl border border-slate-200 print:p-0 print:border-none print:shadow-none print:max-w-full">
        {/* Header */}
        <header className="border-b-2 border-slate-900 pb-5 mb-6">
          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Gezehagn Lema
              </h1>
              <p className="text-sm font-semibold text-blue-600 mt-0.5">
                Software Engineer
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-y-1.5 gap-x-3 text-xs text-slate-600 mt-3 font-normal">
            <span>Wolkite University, Ethiopia</span>
            <span className="text-slate-300">•</span>
            <a href="tel:0925508463" className="hover:text-blue-600 hover:underline">
              0925508463
            </a>
            <span className="text-slate-300">•</span>
            <a href="mailto:gezahagnlema4@gmail.com" className="hover:text-blue-600 hover:underline">
              gezahagnlema4@gmail.com
            </a>
            <span className="text-slate-300">•</span>
            <a href="https://github.com/eliab23" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 hover:underline font-mono">
              github.com/eliab23
            </a>
            <span className="text-slate-300">•</span>
            <a href="https://linkedin.com/in/gezehagn-lema" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 hover:underline">
              linkedin.com/in/gezehagn-lema
            </a>
          </div>
        </header>

        {/* Professional Summary */}
        <section className="mb-6">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-1 mb-2.5">
            Professional Summary
          </h2>
          <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed text-justify">
            Fourth-year Software Engineering student at <strong>Wolkite University</strong> with practical experience building academic and personal software projects. Interested in frontend and full-stack web development, with experience using JavaScript, TypeScript, React, Next.js, Tailwind CSS, and Python. Passionate about problem-solving, learning new technologies, and developing useful digital solutions. Seeking a software development internship to contribute to real-world projects and grow as an engineer.
          </p>
        </section>

        {/* Technical Skills */}
        <section className="mb-6">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-1 mb-2.5">
            Technical Skills
          </h2>
          <div className="space-y-1.5 text-xs sm:text-[13px]">
            <div className="flex flex-col sm:flex-row sm:items-baseline">
              <span className="font-semibold text-slate-900 sm:w-44 shrink-0">Programming:</span>
              <span className="text-slate-700">JavaScript / TypeScript, Python</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-baseline">
              <span className="font-semibold text-slate-900 sm:w-44 shrink-0">Frontend:</span>
              <span className="text-slate-700">React.js / Next.js, Tailwind CSS / shadcn/ui</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-baseline">
              <span className="font-semibold text-slate-900 sm:w-44 shrink-0">Backend:</span>
              <span className="text-slate-700">Node.js fundamentals, REST API concepts</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-baseline">
              <span className="font-semibold text-slate-900 sm:w-44 shrink-0">Database:</span>
              <span className="text-slate-700">PostgreSQL / Prisma, MySQL</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-baseline">
              <span className="font-semibold text-slate-900 sm:w-44 shrink-0">Tools:</span>
              <span className="text-slate-700">Git / GitHub, VS Code</span>
            </div>
          </div>
        </section>

        {/* Featured Projects */}
        <section className="mb-6">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-1 mb-3">
            Featured Engineering Projects
          </h2>

          <div className="space-y-4">
            {/* Christian Book Platform */}
            <div>
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1">
                <div className="flex flex-wrap items-baseline gap-2">
                  <span className="font-bold text-sm text-slate-900">Christian Book Platform</span>
                  <span className="text-[11px] font-mono px-1.5 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200 font-medium">
                    Next.js • React • Tailwind CSS • Prisma • PostgreSQL
                  </span>
                  <span className="text-xs text-blue-600 font-medium">
                    [<a href="https://book-site-beta-eight.vercel.app" target="_blank" rel="noopener noreferrer" className="hover:underline">Demo</a>]
                    [<a href="https://github.com/eliab23/book_site" target="_blank" rel="noopener noreferrer" className="hover:underline">Code</a>]
                  </span>
                </div>
              </div>
              <ul className="list-disc pl-5 text-xs sm:text-[12.5px] text-slate-700 space-y-1">
                <li>Developed a web platform for discovering and accessing Christian books.</li>
                <li>Worked on book management and database-backed application functionality.</li>
              </ul>
            </div>

            {/* Campus Lost-and-Found System */}
            <div>
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1">
                <div className="flex flex-wrap items-baseline gap-2">
                  <span className="font-bold text-sm text-slate-900">Campus Lost-and-Found System</span>
                  <span className="text-xs text-blue-600 font-medium">
                    [<a href="https://github.com/eliab23/lostAndFoundManagementSystem" target="_blank" rel="noopener noreferrer" className="hover:underline">Code</a>]
                  </span>
                </div>
              </div>
              <ul className="list-disc pl-5 text-xs sm:text-[12.5px] text-slate-700 space-y-1">
                <li>Worked on a web application designed to help campus users report and find lost items.</li>
                <li>Focused on practical application functionality and user-oriented features.</li>
              </ul>
            </div>

            {/* Email Spam Classifier */}
            <div>
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1">
                <div className="flex flex-wrap items-baseline gap-2">
                  <span className="font-bold text-sm text-slate-900">Email Spam Classifier</span>
                  <span className="text-[11px] font-mono px-1.5 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200 font-medium">
                    Python • Flask • Machine Learning
                  </span>
                  <span className="text-xs text-blue-600 font-medium">
                    [<a href="https://github.com/eliab23/spam-classifier" target="_blank" rel="noopener noreferrer" className="hover:underline">Code</a>]
                  </span>
                </div>
              </div>
              <ul className="list-disc pl-5 text-xs sm:text-[12.5px] text-slate-700 space-y-1">
                <li>Built a Python-based machine-learning project for classifying email messages as spam or not spam.</li>
              </ul>
            </div>

            {/* Personal Developer Portfolio */}
            <div>
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1">
                <div className="flex flex-wrap items-baseline gap-2">
                  <span className="font-bold text-sm text-slate-900">Personal Developer Portfolio</span>
                  <span className="text-[11px] font-mono px-1.5 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200 font-medium">
                    Next.js • React • TypeScript • Tailwind CSS
                  </span>
                  <span className="text-xs text-blue-600 font-medium">
                    [<a href="https://github.com/eliab23/Portfolio" target="_blank" rel="noopener noreferrer" className="hover:underline">Code</a>]
                  </span>
                </div>
              </div>
              <ul className="list-disc pl-5 text-xs sm:text-[12.5px] text-slate-700 space-y-1">
                <li>Created a responsive portfolio to showcase software projects, technical skills, and professional information.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Education */}
        <section className="mb-6">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-1 mb-2.5">
            Education
          </h2>
          <div>
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
              <div>
                <span className="font-bold text-sm text-slate-900">Wolkite University</span>
                <span className="text-xs sm:text-[13px] text-slate-700 font-medium"> — Bachelor of Science in Software Engineering</span>
              </div>
              <span className="text-xs text-slate-500 font-medium shrink-0">2023 — Present</span>
            </div>
            <div className="text-xs text-slate-600 mt-1 leading-relaxed">
              Fourth-year student
            </div>
          </div>
        </section>

        {/* Languages */}
        <section>
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-1 mb-2.5">
            Languages
          </h2>
          <ul className="list-disc pl-5 text-xs sm:text-[12.5px] text-slate-700 space-y-1">
            <li>Amharic</li>
            <li>English</li>
            <li>Afaan Oromo</li>
          </ul>
        </section>

        {/* Strengths */}
        <section className="mb-6">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-1 mb-2.5">
            Strengths
          </h2>
          <ul className="list-disc pl-5 text-xs sm:text-[12.5px] text-slate-700 space-y-1">
            <li>Problem-solving and analytical thinking</li>
            <li>Continuous learning and adaptability</li>
            <li>Working with Git and GitHub</li>
            <li>Debugging and improving application features</li>
            <li>Willingness to collaborate and receive feedback</li>
          </ul>
        </section>

        {/* Career Objective */}
        <section>
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-1 mb-2.5">
            Career Objective
          </h2>
          <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed">
            Seeking a software development internship where I can apply my technical knowledge, contribute to meaningful projects, learn from experienced developers, and gain practical professional experience.
          </p>
        </section>
      </main>
    </div>
  );
}
