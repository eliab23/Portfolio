import { portfolioData } from "@/data/portfolio-data";
import {
  GraduationCap,
  Calendar,
  MapPin,
  CheckCircle2,
  BookOpen,
  Award,
  Sparkles,
} from "lucide-react";

export default function Education() {
  const { education } = portfolioData;

  const academicTopics = [
    { name: "Software Architecture & Design Patterns", tag: "Architecture" },
    { name: "Relational Database Design & SQL", tag: "Data" },
    { name: "Object-Oriented Programming (Java/Python/C++)", tag: "Core" },
    { name: "Web Systems & Mobile Computing", tag: "Development" },
    { name: "Data Structures & Algorithm Analysis", tag: "Computer Science" },
    { name: "Agile Project Management & Software Testing", tag: "Quality" },
  ];

  return (
    <section id="education" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-xs font-mono text-cyan-400 uppercase tracking-wider">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Academic Background</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Education & Theoretical Foundations
          </h2>
          <p className="text-gray-400 text-base sm:text-lg">
            Combining rigorous software engineering coursework with proactive self-directed full-stack development.
          </p>
        </div>

        {/* Education Timeline Card */}
        <div className="max-w-4xl mx-auto space-y-8">
          {education.map((item, index) => (
            <div
              key={index}
              className="p-8 sm:p-10 rounded-3xl bg-zinc-900/60 border border-white/10 hover:border-cyan-500/30 backdrop-blur-xl shadow-2xl transition-all duration-300 relative overflow-hidden"
            >
              {/* Subtle accent line on top */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 via-indigo-500 to-emerald-500" />

              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-6 border-b border-white/10">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-medium text-emerald-400 font-mono mb-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    <span>{item.status}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white">
                    {item.degree}
                  </h3>
                  <p className="text-cyan-400 font-medium text-base">
                    {item.institution}
                  </p>
                </div>

                <div className="space-y-1.5 text-xs sm:text-sm text-gray-400 font-mono">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-cyan-400" />
                    <span>{item.period}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-cyan-400" />
                    <span>{item.location}</span>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="py-6 space-y-4 text-gray-300 text-sm sm:text-base leading-relaxed">
                <p>{item.description}</p>

                {/* Key Achievements/Highlights */}
                <div className="space-y-2 pt-2">
                  <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider font-mono">
                    Academic Focus & Highlights
                  </h4>
                  <div className="space-y-2">
                    {item.highlights.map((highlight, hIdx) => (
                      <div key={hIdx} className="flex items-start gap-2.5 text-sm text-gray-300">
                        <CheckCircle2 className="w-4 h-4 text-cyan-400 mt-1 flex-shrink-0" />
                        <span>{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Coursework & Competencies */}
              <div className="pt-6 border-t border-white/10 space-y-3">
                <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider font-mono flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-cyan-400" />
                  <span>Key Coursework & Competencies</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {academicTopics.map((topic, tIdx) => (
                    <div
                      key={tIdx}
                      className="p-2.5 rounded-xl bg-white/5 border border-white/5 flex items-center justify-between text-xs text-gray-300"
                    >
                      <span className="font-medium truncate pr-2">{topic.name}</span>
                      <span className="text-[10px] font-mono text-cyan-400 px-2 py-0.5 rounded bg-cyan-950/60 border border-cyan-500/20">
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
