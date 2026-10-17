import { portfolioData } from "@/data/portfolio-data";
import {
  GraduationCap,
  Calendar,
  MapPin,
  CheckCircle2,
  BookOpen,
} from "lucide-react";

export default function Education() {
  const { education } = portfolioData;

  const academicTopics = [
    { name: "Software Architecture & Design Patterns", tag: "Architecture" },
    { name: "Relational Database Design & SQL", tag: "Database" },
    { name: "Object-Oriented Programming (Java/Python)", tag: "Core" },
    { name: "Web Systems & Distributed Computing", tag: "Web" },
    { name: "Data Structures & Algorithm Analysis", tag: "Algorithms" },
    { name: "Agile Project Management & Testing", tag: "Methodology" },
  ];

  return (
    <section id="education" className="py-16 sm:py-20 md:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-2.5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-mono text-blue-400 uppercase tracking-wider">
            <span>Academic Background</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            Education & University Foundations
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Undergraduate software engineering degree at Wolkite University, building strong theoretical and practical computer science roots.
          </p>
        </div>

        {/* Education Card */}
        <div className="max-w-4xl mx-auto space-y-8">
          {education.map((item, index) => (
            <div
              key={index}
              className="p-6 sm:p-8 md:p-10 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-blue-500/30 backdrop-blur-xl shadow-xl transition-all"
            >
              {/* Header info */}
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-6 border-b border-slate-800">
                <div className="space-y-1.5">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-medium text-blue-400 font-mono">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                    <span>{item.status}</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white">
                    {item.degree}
                  </h3>
                  <p className="text-blue-400 font-medium text-sm sm:text-base">
                    {item.institution}
                  </p>
                </div>

                <div className="space-y-1 text-xs sm:text-sm text-slate-400 font-mono">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-blue-400" />
                    <span>{item.period}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-blue-400" />
                    <span>{item.location}</span>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="py-6 space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed">
                <p>{item.description}</p>

                {/* Highlights */}
                <div className="space-y-2 pt-1">
                  <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider font-mono">
                    Key Highlights
                  </h4>
                  <div className="space-y-2">
                    {item.highlights.map((highlight, hIdx) => (
                      <div key={hIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" />
                        <span>{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Coursework */}
              <div className="pt-6 border-t border-slate-800 space-y-3">
                <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider font-mono flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-blue-400" />
                  <span>Relevant Coursework</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {academicTopics.map((topic, tIdx) => (
                    <div
                      key={tIdx}
                      className="p-2.5 rounded-lg bg-slate-950 border border-slate-800/80 flex items-center justify-between text-xs text-slate-300"
                    >
                      <span className="font-medium truncate pr-2">{topic.name}</span>
                      <span className="text-[10px] font-mono text-blue-400 px-2 py-0.5 rounded bg-blue-500/10 border border-blue-500/20">
                        {topic.tag}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
