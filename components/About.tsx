import { portfolioData } from "@/data/portfolio-data";
import {
  Globe,
  Layout,
  Database,
  CheckCircle2,
  GraduationCap,
  Sparkles,
  ArrowRight,
} from "lucide-react";

export default function About() {
  const { personal, services, roadmap } = portfolioData;

  const serviceIcons: Record<string, React.ReactNode> = {
    Globe: <Globe className="w-5 h-5 text-blue-400" />,
    Layout: <Layout className="w-5 h-5 text-blue-400" />,
    Database: <Database className="w-5 h-5 text-blue-400" />,
  };

  const corePrinciples = [
    "Clean, modular, and maintainable TypeScript code",
    "Mobile-first responsive design for all screen sizes",
    "Practical problem-solving backed by database schemas",
    "Active continuous learning and rapid project delivery",
  ];

  return (
    <section id="about" className="py-16 sm:py-20 md:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-2.5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-mono text-blue-400 uppercase tracking-wider">
            <span>About & Direction</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            Background & Focus
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Software engineering student at Wolkite University combining rigorous computer science foundations with hands-on full-stack development.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          
          {/* Left Column: Narrative & Values (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="p-6 sm:p-8 rounded-2xl bg-slate-900/60 border border-slate-800 backdrop-blur-xl space-y-4">
              <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-blue-400" />
                <span>The Engineering Journey</span>
              </h3>
              
              <div className="space-y-3.5 text-slate-300 leading-relaxed text-sm sm:text-base">
                {personal.bio.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              {/* Guiding Principles */}
              <div className="pt-5 border-t border-slate-800 space-y-3">
                <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider font-mono">
                  Core Development Principles
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-slate-300">
                  {corePrinciples.map((principle, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" />
                      <span>{principle}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Focus Areas (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-base sm:text-lg font-bold text-white font-mono flex items-center gap-2 mb-2">
              <span>Primary Technical Focus</span>
            </h3>

            <div className="space-y-3">
              {services.map((service, index) => (
                <div
                  key={index}
                  className="p-5 rounded-xl bg-slate-900/40 border border-slate-800/80 hover:border-blue-500/40 hover:bg-slate-900/70 transition-all group"
                >
                  <div className="flex items-start gap-3.5">
                    <div className="p-2.5 rounded-lg bg-slate-800/80 border border-slate-700/60 group-hover:border-blue-500/40 transition-colors">
                      {serviceIcons[service.icon] || <Globe className="w-5 h-5 text-blue-400" />}
                    </div>
                    <div className="space-y-1">
                      <h4 className="text-sm sm:text-base font-semibold text-white group-hover:text-blue-400 transition-colors">
                        {service.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
