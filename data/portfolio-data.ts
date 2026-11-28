export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  category: "Full-Stack" | "Frontend" | "System";
  technologies: string[];
  features: string[];
  githubUrl: string;
  demoUrl?: string;
  featured: boolean;
}

export interface SkillCategory {
  title: string;
  icon: string;
  skills: { name: string; level: string; highlight?: boolean }[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  status: string;
  location: string;
  description: string;
  highlights: string[];
}

export interface RoadmapItem {
  phase: string;
  title: string;
  status: "In Progress" | "Upcoming" | "Completed";
  description: string;
  topics: string[];
}

export const portfolioData = {
  personal: {
    name: "Gezehagn Lema",
    preferredName: "Gezehagn",
    handle: "eliab23",
    title: "Software Engineering Student & Developer",
    shortTitle: "Software Developer",
    tagline:
      "Software Engineering student building practical web applications, exploring intelligent technologies, and learning through hands-on projects.",
    location: "Addis Ababa, Ethiopia",
    institution: "Wolkite University",
    timezone: "UTC+3 (EAT)",
    email: "gezahagnlema4@gmail.com",
    phone: "0925508463",
    internationalPhone: "+251 925 508 463",
    github: "https://github.com/eliab23",
    linkedin: "https://www.linkedin.com/in/gezehagn-lema-b78784444",
    linkedinHandle: "gezehagn-lema",
    telegram: "https://t.me/Ebenaab",
    telegramHandle: "@Ebenaab",
    instagram: "https://instagram.com/eliab451",
    instagramHandle: "eliab451",
    twitter: "https://x.com/eliab7777",
    twitterHandle: "eliab7777",
    socials: [
      {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/gezehagn-lema-b78784444",
        handle: "Gezehagn Lema",
        platform: "linkedin",
      },
      {
        name: "GitHub",
        url: "https://github.com/eliab23",
        handle: "eliab23",
        platform: "github",
      },
      {
        name: "Telegram",
        url: "https://t.me/Ebenaab",
        handle: "@Ebenaab",
        platform: "telegram",
      },
      {
        name: "Twitter / X",
        url: "https://x.com/eliab7777",
        handle: "@eliab7777",
        platform: "twitter",
      },
      {
        name: "Instagram",
        url: "https://instagram.com/eliab451",
        handle: "@eliab451",
        platform: "instagram",
      },
    ],
    availability: {
      status: "Available for Opportunities",
      details: "Open to software engineering internships, junior roles & freelance projects",
      isAvailable: true,
    },
    bio: [
      "I am a Software Engineering student at Wolkite University in Ethiopia, interested in building useful, accessible software and understanding how technology can solve everyday problems.",
      "I have been learning and building with JavaScript, React, Next.js, Tailwind CSS, and shadcn/ui. I also explore Python, REST APIs, and relational databases through coursework and personal projects.",
      "I value steady improvement, practical problem-solving, and learning by building projects.",
    ],
    stats: [
      { label: "Academic Standing", value: "4th Year", subtext: "Wolkite University" },
      { label: "GitHub Repositories", value: "8+", subtext: "Public & Active" },
      { label: "Core Stack", value: "Next.js & TS", subtext: "React, Tailwind & Python" },
      { label: "Location", value: "Ethiopia", subtext: "Addis Ababa (UTC+3)" },
    ],
  },

  roadmap: [
    {
      phase: "Phase 1",
      title: "Core JavaScript & Asynchronous Foundations",
      status: "In Progress",
      description:
        "Deep dive into execution context, closures, higher-order array methods (map, filter, reduce), async/await, and promises for rock-solid problem-solving.",
      topics: ["Execution Scope", "Array Manipulation", "Callbacks & Promises", "Async/Await APIs"],
    },
    {
      phase: "Phase 2",
      title: "Advanced React & Next.js Architecture",
      status: "In Progress",
      description:
        "Building production-ready frontend architectures with Next.js App Router, Server Components, client state patterns, and accessible design systems.",
      topics: ["React 19 Hooks", "Server Components", "Route Handlers", "Performance Tuning"],
    },
    {
      phase: "Phase 3",
      title: "Full-Stack Web Systems & Internship Prep",
      status: "Upcoming",
      description:
        "Shipping full-stack applications with PostgreSQL database schemas, authentication, and RESTful APIs while preparing for technical software engineering internships.",
      topics: ["Database Schemas", "Authentication", "API Security", "System Design"],
    },
  ] as RoadmapItem[],

  skills: [
    {
      title: "Frontend Engineering",
      icon: "Layout",
      skills: [
        { name: "Next.js (App Router)", level: "Advanced", highlight: true },
        { name: "React", level: "Advanced", highlight: true },
        { name: "TypeScript", level: "Proficient", highlight: true },
        { name: "JavaScript (ES6+)", level: "Advanced", highlight: true },
        { name: "Tailwind CSS", level: "Advanced", highlight: true },
        { name: "shadcn/ui", level: "Proficient", highlight: true },
        { name: "Responsive UI/UX", level: "Advanced", highlight: true },
        { name: "HTML5 & CSS3", level: "Advanced" },
      ],
    },
    {
      title: "Backend & Databases",
      icon: "Server",
      skills: [
        { name: "Python", level: "Proficient", highlight: true },
        { name: "PostgreSQL", level: "Proficient", highlight: true },
        { name: "Prisma ORM", level: "Intermediate", highlight: true },
        { name: "RESTful APIs", level: "Proficient", highlight: true },
        { name: "Next.js Server Actions", level: "Proficient" },
        { name: "SQL & Relational Schemas", level: "Proficient" },
      ],
    },
    {
      title: "Tools & Deployment",
      icon: "GitBranch",
      skills: [
        { name: "Git & GitHub", level: "Proficient", highlight: true },
        { name: "VS Code", level: "Advanced" },
        { name: "Vercel Deployment", level: "Proficient", highlight: true },
        { name: "npm & Node.js", level: "Proficient" },
        { name: "Agile & Team Workflows", level: "Proficient" },
      ],
    },
  ] as SkillCategory[],

  projects: [
    {
      id: "movie-app",
      title: "Movie Discovery Web App",
      subtitle: "Interactive Cinema Guide & Media Explorer",
      description:
        "A responsive movie discovery and exploration web application built with Next.js and TypeScript. Features categorized genres, trending media feeds, instant search, and detailed modal views.",
      category: "Frontend",
      technologies: ["Next.js", "TypeScript", "Tailwind CSS", "REST API", "Vercel"],
      features: [
        "Dynamic feed showcasing trending and top-rated titles",
        "Instant title search and category-based filtering",
        "Responsive media cards and detailed movie overviews",
        "Deployed live on Vercel with optimized rendering",
      ],
      githubUrl: "https://github.com/eliab23/Movie-App",
      demoUrl: "https://movie-app-phi-dun.vercel.app",
      featured: true,
    },
    {
      id: "book-site",
      title: "Book Site & Reading Platform",
      subtitle: "Christian Literature Catalog & Digital Library",
      description:
        "A digital reading and book platform built with Next.js, TypeScript, and database persistence. Designed to catalog Christian literature and books with search, categorization, and responsive reading views.",
      category: "Full-Stack",
      technologies: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "Vercel"],
      features: [
        "Interactive catalog with title, author, and genre search",
        "Persistent record storage and structured metadata schema",
        "Mobile-first responsive reader layout with high readability",
        "Live deployment with production asset delivery",
      ],
      githubUrl: "https://github.com/eliab23/book_site",
      demoUrl: "https://book-site-beta-eight.vercel.app",
      featured: true,
    },
    {
      id: "satori-cinema-app",
      title: "Satori Cinema Platform",
      subtitle: "Modern Cinema-Style Streaming Interface",
      description:
        "A cinema-oriented streaming web application focusing on high-contrast visual hierarchy, responsive catalog navigation, and component-driven architecture.",
      category: "Frontend",
      technologies: ["Next.js", "TypeScript", "Tailwind CSS", "React"],
      features: [
        "Cinema-grade high-contrast layout optimized for desktop and mobile",
        "Modular UI components using Next.js App Router patterns",
        "Fluid navigation and responsive media preview grids",
      ],
      githubUrl: "https://github.com/eliab23/-Satori-Cinema-App",
      featured: true,
    },
    {
      id: "lost-and-found-system",
      title: "Campus Lost & Found System",
      subtitle: "Full-Stack Campus Asset Recovery & Tracking Portal",
      description:
        "A full-stack campus management system built for Wolkite University students and staff to report, search, track, and reclaim lost items. Features structured claim workflows, status tagging, and an admin verification panel to ensure secure and legitimate ownership confirmation.",
      category: "Full-Stack",
      technologies: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "Prisma", "Vercel"],
      features: [
        "Structured lost & found reporting forms with item category, location, and date",
        "Searchable public item repository with real-time status tagging (Lost / Found / Claimed)",
        "Claim submission and ownership verification workflow for secure item recovery",
        "Admin panel for reviewing, approving, and closing item claim requests",
        "Responsive mobile-first layout for access across campus devices",
      ],
      githubUrl: "https://github.com/eliab23/lost_and_found_management1",
      featured: true,
    },
    {
      id: "spam-classifier",
      title: "Email Spam Classifier",
      subtitle: "ML-Powered Text Classification System",
      description:
        "A machine learning project that classifies emails and messages as spam or legitimate (ham) using Natural Language Processing (NLP) techniques. Built with Python and scikit-learn, the model is trained on a labeled dataset using TF-IDF vectorization and a Naive Bayes classifier, achieving high accuracy on unseen text samples.",
      category: "System",
      technologies: ["Python", "scikit-learn", "NLP", "TF-IDF", "Naive Bayes", "pandas"],
      features: [
        "TF-IDF vectorization to convert raw text into meaningful numerical features",
        "Multinomial Naive Bayes classifier trained on a labeled spam/ham dataset",
        "Text preprocessing pipeline: tokenization, stop-word removal, and normalization",
        "Evaluation metrics including accuracy, precision, recall, and F1-score",
        "Predict function for classifying new email or message input in real time",
      ],
      githubUrl: "https://github.com/eliab23/SpamClassifierAI",
      featured: true,
    },
    {
      id: "todo-list",
      title: "Productivity Task Manager",
      subtitle: "Minimalist Task Management App",
      description:
        "A clean, responsive task management tool designed for personal workflow organization with real-time state tracking and intuitive controls.",
      category: "Frontend",
      technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
      features: [
        "Fast task creation, status toggling, and priority filtering",
        "Responsive, distraction-free interface",
        "Deployed live on Vercel",
      ],
      githubUrl: "https://github.com/eliab23/todo-list",
      demoUrl: "https://todo-list-five-xi-80.vercel.app",
      featured: false,
    },
    {
      id: "profile-app",
      title: "Profile Dashboard Showcase",
      subtitle: "Responsive Profile & Metrics Component Suite",
      description:
        "A component showcase application displaying responsive user profile cards, personal metrics, and contact action triggers.",
      category: "Frontend",
      technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
      features: [
        "Modular profile card design with adaptive layouts",
        "Clean metric summaries and interactive links",
        "Live deployment on Vercel",
      ],
      githubUrl: "https://github.com/eliab23/profile-app",
      demoUrl: "https://profile-app-sigma-five.vercel.app",
      featured: false,
    },
  ] as Project[],

  education: [
    {
      degree: "BSc in Software Engineering (4th Year / Senior)",
      institution: "Wolkite University",
      period: "2022 — Present (Expected 2026)",
      status: "In Progress (Senior Year)",
      location: "Ethiopia",
      description:
        "Comprehensive undergraduate software engineering education covering software architecture, data structures & algorithms, database systems, object-oriented design, and modern web application development.",
      highlights: [
        "Core competencies in Systems Architecture, Database Management & Design Patterns",
        "Practical team development adhering to Agile methodologies and clean code principles",
        "Senior capstone project focusing on practical full-stack web solutions",
      ],
    },
  ] as EducationItem[],

  services: [
    {
      title: "Full-Stack Web Development",
      description:
        "Developing end-to-end web applications with Next.js, React, TypeScript, and Python/PostgreSQL backends that are fast, reliable, and accessible.",
      icon: "Globe",
    },
    {
      title: "Responsive Frontend Engineering",
      description:
        "Crafting pixel-perfect, mobile-first responsive interfaces using Tailwind CSS and shadcn/ui with smooth interactions and consistent typography.",
      icon: "Layout",
    },
    {
      title: "API & Database Architecture",
      description:
        "Designing relational database schemas (PostgreSQL, Prisma) and RESTful API endpoints for secure, structured client-server communication.",
      icon: "Database",
    },
  ],
};
