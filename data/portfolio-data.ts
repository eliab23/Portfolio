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
      id: "lost-and-found-system",
      title: "Lost & Found Portal",
      description:
        "CLI based asset recovery portal for reporting, searching, and claiming lost items with status tracking and admin verification.",
      category: "Backend",
      technologies: ["Java"],
      githubUrl: "https://github.com/eliab23/lostAndFoundManagementSystem",
      screenshotUrl: "/screenshots/lost-and-found-system.png",
      featured: true,
    },
    {
      id: "book-site",
      title: "Book Site & Digital Library",
      description:
        "Full-stack digital library for discovering books, searching by category and author, and managing a personal collection.",
      category: "Full-Stack",
      technologies: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS", "Vercel"],
      githubUrl: "https://github.com/eliab23/book_site",
      demoUrl: "https://book-site-beta-eight.vercel.app",
      screenshotUrl: "/screenshots/book-app.png",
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
