"use client";

import Link from "next/link";
import { ArrowLeft, Printer, ExternalLink, Download } from "lucide-react";
import { FaGithub } from "react-icons/fa";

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
                Software Engineering Student • Full-Stack Web Developer
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-y-1.5 gap-x-3 text-xs text-slate-600 mt-3 font-normal">
            <span>Addis Ababa, Ethiopia</span>
            <span className="text-slate-300">•</span>
            <a href="tel:+251925508463" className="hover:text-blue-600 hover:underline">
              +251 925 508 463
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
            <a href="https://www.linkedin.com/in/gezehagn-lema-b78784444" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 hover:underline">
              linkedin.com/in/gezehagn-lema
            </a>
            <span className="text-slate-300">•</span>
            <a href="https://github.com/eliab23/Portfolio" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 hover:underline">
              Portfolio
            </a>
          </div>
        </header>

        {/* Professional Summary */}
        <section className="mb-6">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-1 mb-2.5">
            Professional Summary
          </h2>
          <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed text-justify">
            4th-Year Software Engineering student at <strong>Wolkite University</strong> with strong technical grounding in full-stack web engineering, algorithms, and systems design. Practical experience architecting and shipping responsive web applications utilizing <strong>Next.js (App Router), React, TypeScript, and Python</strong>, with persistent relational data schemas (PostgreSQL, Prisma) and REST APIs. Dedicated to writing clean, maintainable code, adhering to modern UI/UX design systems, and following disciplined engineering practices. Seeking a <strong>Software Engineering Internship</strong> to contribute immediately and scale with a forward-thinking engineering team.
          </p>
        </section>

        {/* Technical Skills */}
        <section className="mb-6">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-1 mb-2.5">
            Technical Skills
          </h2>
          <div className="space-y-1.5 text-xs sm:text-[13px]">
            <div className="flex flex-col sm:flex-row sm:items-baseline">
              <span className="font-semibold text-slate-900 sm:w-44 shrink-0">Programming Languages:</span>
              <span className="text-slate-700">TypeScript, JavaScript (ES6+), Python, SQL, HTML5, CSS3, Java</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-baseline">
              <span className="font-semibold text-slate-900 sm:w-44 shrink-0">Frontend Engineering:</span>
              <span className="text-slate-700">Next.js (App Router, Server Components), React, Tailwind CSS, shadcn/ui, Responsive Design, State Management</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-baseline">
              <span className="font-semibold text-slate-900 sm:w-44 shrink-0">Backend & Databases:</span>
              <span className="text-slate-700">PostgreSQL, Prisma ORM, RESTful API Design, Next.js Server Actions, Node.js, Relational Schema Modeling</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-baseline">
              <span className="font-semibold text-slate-900 sm:w-44 shrink-0">Tools & Workflows:</span>
              <span className="text-slate-700">Git, GitHub, Vercel, VS Code, npm, Agile / Scrum Sprints, Code Reviews</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-baseline">
              <span className="font-semibold text-slate-900 sm:w-44 shrink-0">Core Concepts:</span>
              <span className="text-slate-700">Software Architecture, Design Patterns, Data Structures & Algorithms, Asynchronous Programming, Clean Code</span>
            </div>
          </div>
        </section>

        {/* Featured Projects */}
        <section className="mb-6">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-1 mb-3">
            Featured Engineering Projects
          </h2>

          <div className="space-y-4">
            {/* Book Site */}
            <div>
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1">
                <div className="flex flex-wrap items-baseline gap-2">
                  <span className="font-bold text-sm text-slate-900">Book Site & Digital Library Platform</span>
                  <span className="text-[11px] font-mono px-1.5 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200 font-medium">
                    Next.js • TypeScript • PostgreSQL • Tailwind • Vercel
                  </span>
                  <span className="text-xs text-blue-600 font-medium">
                    [<a href="https://book-site-beta-eight.vercel.app" target="_blank" rel="noopener noreferrer" className="hover:underline">Demo</a>]
                    [<a href="https://github.com/eliab23/book_site" target="_blank" rel="noopener noreferrer" className="hover:underline">Code</a>]
                  </span>
                </div>
                <span className="text-xs text-slate-500 font-medium shrink-0">2026</span>
              </div>
              <ul className="list-disc pl-5 text-xs sm:text-[12.5px] text-slate-700 space-y-1">
                <li>Architected and deployed a full-stack digital literature catalog and reading platform with persistent PostgreSQL database storage.</li>
                <li>Engineered fast real-time search, category classification, and author filtering using TypeScript and relational schema models.</li>
                <li>Built a mobile-first responsive reading interface with accessible typography and optimal contrast ratios.</li>
                <li>Integrated production deployment pipeline via Vercel with automated continuous delivery and optimized static generation.</li>
              </ul>
            </div>

            {/* Movie Discovery */}
            <div>
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1">
                <div className="flex flex-wrap items-baseline gap-2">
                  <span className="font-bold text-sm text-slate-900">Movie Discovery Web Application</span>
                  <span className="text-[11px] font-mono px-1.5 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200 font-medium">
                    Next.js • TypeScript • Tailwind CSS • REST API • Vercel
                  </span>
                  <span className="text-xs text-blue-600 font-medium">
                    [<a href="https://movie-app-phi-dun.vercel.app" target="_blank" rel="noopener noreferrer" className="hover:underline">Demo</a>]
                    [<a href="https://github.com/eliab23/Movie-App" target="_blank" rel="noopener noreferrer" className="hover:underline">Code</a>]
                  </span>
                </div>
                <span className="text-xs text-slate-500 font-medium shrink-0">2026</span>
              </div>
              <ul className="list-disc pl-5 text-xs sm:text-[12.5px] text-slate-700 space-y-1">
                <li>Developed an interactive media guide web application consuming third-party REST APIs for real-time trending titles and genres.</li>
                <li>Structured modular, strictly typed React components to handle dynamic client-side filtering, searching, and pagination.</li>
                <li>Designed modal overviews featuring trailer previews, casting details, and synopsis information with zero layout shift.</li>
              </ul>
            </div>

            {/* Lost and Found */}
            <div>
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1">
                <div className="flex flex-wrap items-baseline gap-2">
                  <span className="font-bold text-sm text-slate-900">Campus Lost & Found Management System</span>
                  <span className="text-[11px] font-mono px-1.5 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200 font-medium">
                    Next.js • TypeScript • Database Modeling • Tailwind CSS
                  </span>
                  <span className="text-xs text-blue-600 font-medium">
                    [<a href="https://github.com/eliab23/lostAndFoundManagementSystem" target="_blank" rel="noopener noreferrer" className="hover:underline">Code</a>]
                  </span>
                </div>
                <span className="text-xs text-slate-500 font-medium shrink-0">2026</span>
              </div>
              <ul className="list-disc pl-5 text-xs sm:text-[12.5px] text-slate-700 space-y-1">
                <li>Engineered a centralized campus platform allowing students and administration to submit, catalog, and reclaim lost personal items.</li>
                <li>Designed normalized relational data models for item categorization, verification statuses, and secure claim tracking.</li>
                <li>Implemented multi-step verification workflows to validate ownership and reduce unclaimed campus property friction.</li>
              </ul>
            </div>

            {/* Satori Cinema */}
            <div>
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1">
                <div className="flex flex-wrap items-baseline gap-2">
                  <span className="font-bold text-sm text-slate-900">Satori Cinema Platform</span>
                  <span className="text-[11px] font-mono px-1.5 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200 font-medium">
                    Next.js • TypeScript • Tailwind CSS • React
                  </span>
                  <span className="text-xs text-blue-600 font-medium">
                    [<a href="https://github.com/eliab23/-Satori-Cinema-App" target="_blank" rel="noopener noreferrer" className="hover:underline">Code</a>]
                  </span>
                </div>
                <span className="text-xs text-slate-500 font-medium shrink-0">2026</span>
              </div>
              <ul className="list-disc pl-5 text-xs sm:text-[12.5px] text-slate-700 space-y-1">
                <li>Engineered a cinema-grade media streaming interface focusing on high-contrast visual hierarchy and component reusability.</li>
                <li>Implemented Next.js App Router patterns to deliver seamless client-side page transitions and responsive media preview grids.</li>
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
              <span className="text-xs text-slate-500 font-medium shrink-0">2022 — Expected July 2026</span>
            </div>
            <div className="text-xs text-slate-600 mt-1 leading-relaxed">
              <strong>Academic Standing:</strong> 4th Year (Senior) • Location: Ethiopia<br />
              <strong>Relevant Coursework:</strong> Software Architecture & Design Patterns, Relational Database Systems & SQL, Data Structures & Algorithm Analysis, Object-Oriented Programming (Java/Python), Web Systems & Distributed Computing, Software Testing & Quality Assurance, Agile Methodologies.
            </div>
          </div>
        </section>

        {/* Technical Competencies & Leadership */}
        <section>
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-1 mb-2.5">
            Technical Competencies & Leadership
          </h2>
          <ul className="list-disc pl-5 text-xs sm:text-[12.5px] text-slate-700 space-y-1">
            <li><strong>Continuous Technical Roadmap:</strong> Consistently engaged in rigorous daily practice covering JavaScript engine internals, asynchronous programming patterns, and scalable React architectures.</li>
            <li><strong>Agile Team Delivery:</strong> Collaborated on university software engineering team projects using Git branch workflows, pull request reviews, and iterative sprint deliveries.</li>
            <li><strong>Fast Engineering Adaptation:</strong> Rapidly turns ideas and technical specifications into functional, well-structured, production-ready web software.</li>
          </ul>
        </section>
      </main>
    </div>
  );
}
