import { portfolioData } from "@/data/portfolio-data";
import {
  SiNextdotjs,
  SiReact,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiPython,
  SiPostgresql,
  SiPrisma,
  SiGit,
  SiVercel,
  SiNodedotjs,
  SiHtml5,
} from "react-icons/si";

const techIcons: Record<string, React.ReactNode> = {
  "Next.js": <SiNextdotjs className="w-3.5 h-3.5" />,
  "React": <SiReact className="w-3.5 h-3.5" />,
  "TypeScript": <SiTypescript className="w-3.5 h-3.5" />,
  "JavaScript": <SiJavascript className="w-3.5 h-3.5" />,
  "Tailwind CSS": <SiTailwindcss className="w-3.5 h-3.5" />,
  "HTML5 & CSS3": <SiHtml5 className="w-3.5 h-3.5" />,
  "Python": <SiPython className="w-3.5 h-3.5" />,
  "PostgreSQL": <SiPostgresql className="w-3.5 h-3.5" />,
  "Prisma ORM": <SiPrisma className="w-3.5 h-3.5" />,
  "REST APIs": <SiNodedotjs className="w-3.5 h-3.5" />,
  "SQL": <SiPostgresql className="w-3.5 h-3.5" />,
  "Git & GitHub": <SiGit className="w-3.5 h-3.5" />,
  "Vercel": <SiVercel className="w-3.5 h-3.5" />,
  "Node.js": <SiNodedotjs className="w-3.5 h-3.5" />,
};

export default function Skills() {
  const { skills } = portfolioData;

  return (
    <section
      id="skills"
      className="py-14 sm:py-20 border-t border-slate-200 dark:border-slate-800/60"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight mb-8">
          Skills
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {skills.map((category) => (
            <div
              key={category.title}
              className="p-5 rounded-xl bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800/80 space-y-4"
            >
              <h3 className="text-xs font-mono uppercase tracking-wider text-blue-600 dark:text-blue-400">
                {category.title}
              </h3>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill.name}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs text-slate-700 bg-slate-100 border border-slate-200 dark:text-slate-300 dark:bg-slate-800/60 dark:border-slate-700/50"
                  >
                    {techIcons[skill.name] && (
                      <span className="text-blue-600 dark:text-blue-400">
                        {techIcons[skill.name]}
                      </span>
                    )}
                    <span>{skill.name}</span>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
