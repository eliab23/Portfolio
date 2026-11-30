export interface Project {
  id: string;
  title: string;
  description: string;
  category: "Full-Stack" | "Frontend" | "System";
  technologies: string[];
  githubUrl: string;
  demoUrl?: string;
  screenshotUrl?: string;
  featured: boolean;
}

export interface SkillCategory {
  title: string;
  skills: { name: string }[];
}

export const portfolioData = {
  personal: {
    name: "Gezehagn Lema",
    handle: "eliab23",
    title: "Full-Stack Software Engineer",
    summary:
      "I design and build fast, maintainable web applications from database schema to user interface focused on clean architecture, reliability, and solving real problems.",
    location: "Addis Ababa, Ethiopia",
    email: "gezahagnlema4@gmail.com",
    github: "https://github.com/eliab23",
    linkedin: "https://www.linkedin.com/in/gezehagn-lema-b78784444",
    telegram: "https://t.me/Ebenaab",
    telegramHandle: "@Ebenaab",
  },

  skills: [
    {
      title: "Frontend",
      skills: [
        { name: "Next.js" },
        { name: "React" },
        { name: "TypeScript" },
        { name: "JavaScript" },
        { name: "Tailwind CSS" },
        { name: "HTML5 & CSS3" },
      ],
    },
    {
      title: "Backend & Data",
      skills: [
        { name: "Python" },
        { name: "PostgreSQL" },
        { name: "Prisma ORM" },
        { name: "REST APIs" },
        { name: "SQL" },
      ],
    },
    {
      title: "Tools",
      skills: [
        { name: "Git & GitHub" },
        { name: "Vercel" },
        { name: "Node.js" },
        { name: "VS Code" },
      ],
    },
  ] as SkillCategory[],

  projects: [
    {
      id: "movie-app",
      title: "Movie Discovery App",
      description:
        "Movie exploration web app with genre filtering, instant search, and detailed modal views powered by a REST API.",
      category: "Frontend",
      technologies: ["Next.js", "TypeScript", "Tailwind CSS", "REST API"],
      githubUrl: "https://github.com/eliab23/Movie-App",
      demoUrl: "https://movie-app-phi-dun.vercel.app",
      screenshotUrl: "/screenshots/movie-app.png",
      featured: true,
    },
    {
      id: "lost-and-found-system",
      title: "Lost & Found Portal",
      description:
        "Full-stack asset recovery portal for reporting, searching, and claiming lost items with status tracking and admin verification.",
      category: "Full-Stack",
      technologies: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Tailwind CSS"],
      githubUrl: "https://github.com/eliab23/lostAndFoundManagementSystem",
      screenshotUrl: "/screenshots/lost-and-found-system.png",
      featured: true,
    },
    {
      id: "satori-cinema-app",
      title: "Satori Cinema",
      description:
        "Cinema streaming interface built with Next.js App Router, high-contrast visual hierarchy, and responsive media grids.",
      category: "Frontend",
      technologies: ["Next.js", "TypeScript", "Tailwind CSS", "React"],
      githubUrl: "https://github.com/eliab23/-Satori-Cinema-App",
      screenshotUrl: "/screenshots/satori-cinema-app.png",
      featured: true,
    },
    {
      id: "spam-classifier",
      title: "Email Spam Classifier",
      description:
        "NLP text classification model in Python using TF-IDF vectorization and Multinomial Naive Bayes to detect spam messages.",
      category: "System",
      technologies: ["Python", "scikit-learn", "NLP", "pandas"],
      githubUrl: "https://github.com/eliab23/spam-classifier",
      screenshotUrl: "/screenshots/spam-classifier.png",
      featured: true,
    },
  ] as Project[],
};
