export interface StatCard {
  value: string;
  label: string;
  subText: string;
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  tech: string[];
  keyFeats: string[];
  githubUrl?: string;
  mobileUrl?: string;
  liveUrl?: string;
}

export interface AchievementItem {
  platform: string;
  stats: string;
  solvedCount: number;
  profileUrl: string;
  badgeName: string;
}

export interface TrainingItem {
  course: string;
  institution: string;
  duration: string;
  result: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  result: string;
  passingYear: string;
}

export interface PortfolioData {
  name: string;
  title: string;
  subtitles: string[];
  summary: string;
  stats: StatCard[];
  skills: SkillCategory[];
  projects: ProjectItem[];
  achievements: AchievementItem[];
  training: TrainingItem[];
  education: EducationItem[];
  contact: {
    city: string;
    country: string;
    email: string;
    github: string;
    linkedin: string;
  };
}

export const portfolioData: PortfolioData = {
  name: "Bilash Kumar Biswas",
  title: "Full-Stack Software Engineer",
  subtitles: [
    "Backend Systems Architect",
    "Mobile Application Specialist",
    "DevOps & Cloud Engineer"
  ],
  summary:
    "Full-Stack Software Engineer experienced in architecting distributed backend services, offline-first mobile applications, and cloud-deployed web platforms. Combines strong foundations in data structures and algorithms with Clean Architecture and MVVM to build secure, concurrent, and scalable software.",
  stats: [
    {
      value: "325+",
      label: "Algorithmic Problems Solved",
      subText: "LeetCode & Beecrowd"
    },
    {
      value: "10+",
      label: "Projects & Repositories Completed",
      subText: "Active GitHub Open-Source Codebases"
    },
    {
      value: "5+",
      label: "Enterprise Frameworks Mastered",
      subText: "Spring Boot, .NET, Django, Flutter..."
    }
  ],
  skills: [
    {
      category: "Backend Engineering",
      skills: ["Java (Spring Boot)", "C#/.NET Core", "Python (Django & FastAPI)", "Node.js (Express & NestJS)"]
    },
    {
      category: "Frontend Web Systems",
      skills: ["Next.js", "React", "TypeScript", "JavaScript", "Tailwind CSS", "HTML5/CSS3"]
    },
    {
      category: "Mobile App Development",
      skills: ["Flutter (Dart, Riverpod)", "React Native (Expo)", "Kotlin (Jetpack Compose)", "Android Native (Java/XML)"]
    },
    {
      category: "Databases & Caching",
      skills: ["PostgreSQL", "MySQL", "SQLite", "MongoDB", "Firebase (Auth, Firestore, Storage)", "Redis", "IndexedDB", "Hive"]
    },
    {
      category: "Architecture & DevOps",
      skills: [
        "Clean Architecture & MVVM",
        "Microservices & Modular Monoliths",
        "AWS (EC2, S3, RDS, Route53)",
        "Vercel",
        "Git & GitHub Actions CI/CD",
        "Vitest",
        "Linux Administration",
        "Kubernetes",
        "Docker & Docker Compose",
        "GraphQL",
        "WebSockets",
        "RabbitMQ",
        "Relational Database Design"
      ]
    }
  ],
  projects: [
    {
      id: "medhavi",
      title: "Medhavi (Cross-Platform Exam Preparation Web & Mobile Platform)",
      category: "EdTech / Cross-Platform SaaS",
      description:
        "Architected and shipped a cross-platform competitive exam preparation ecosystem (Next.js Web SaaS on Vercel + Flutter Android app) serving 3,550+ admin-verified questions from a 5,400+ curated bank.",
      tech: [
        "Next.js 16",
        "React 19",
        "TypeScript",
        "Tailwind CSS v4",
        "Flutter",
        "Dart",
        "Riverpod",
        "Firebase",
        "IndexedDB",
        "Hive",
        "KaTeX",
        "Vitest",
        "Vercel",
        "GitHub Actions"
      ],
      keyFeats: [
        "Mixed Bengali/KaTeX rendering (katex & flutter_math_fork), timestamp-anchored timed mock exams with negative marking, daily challenges, and real-time quiz rooms via Firestore onSnapshot.",
        "Zero-cost Spark-tier architecture using IndexedDB caching (3-day TTL with memory fallback) on web, Hive local persistence with offline Daily Challenge fallback on Android, atomic writeBatch sync, and client-side WebP compression.",
        "Custom Android MethodChannel in-app OTA APK updater backed by a Next.js version API (/api/app-version) alongside strict adminVerified query filters across all feeds.",
        "Role-based Firestore & Storage security rules, a GitHub Actions CI pipeline (54 Vitest unit tests across 9 suites, tsc --noEmit, Next.js production builds), and flutter analyze static verification."
      ],
      githubUrl: "https://github.com/bilash-biswas/studyhub",
      mobileUrl: "https://github.com/bilash-biswas/medhavi-mobile",
      liveUrl: "https://medhavi-nine.vercel.app"
    },
    {
      id: "corebank",
      title: "CoreBank (Full-Stack Digital Banking Ecosystem)",
      category: "FinTech / Distributed Systems",
      description:
        "Architected a full-stack digital banking ecosystem combining a containerized Java Spring Boot REST API with a high-performance, reactive Flutter mobile client.",
      tech: ["Java (Spring Boot)", "Flutter", "PostgreSQL", "Redis", "RabbitMQ", "Docker", "Git"],
      keyFeats: [
        "Implemented Pessimistic Concurrency Locking to eliminate race conditions in distributed ledger balances.",
        "Engineered device keychains authentication vectors (secure local credentials storage).",
        "Integrated RabbitMQ for asynchronous transaction auditing and background message processing."
      ],
      githubUrl: "https://github.com/bilash-biswas/secure-fullstack-banking.git",
      liveUrl: ""
    },
    {
      id: "walletflow",
      title: "WalletFlow (Financial Tracking & Budgeting Mobile Application)",
      category: "Mobile Utilities / Architecture",
      description:
        "Developed a high-performance, offline-first personal finance application separating business logic through Clean Architecture and MVVM patterns.",
      tech: ["Kotlin", "Jetpack Compose", "SQLite (Room)", "Dagger Hilt", "WorkManager", "Retrofit", "Biometric API", "Coroutines & Flow"],
      keyFeats: [
        "Enforced transactional consistency (ACID) using Room DB local store.",
        "Managed local device security with Android’s Biometric API hardware fingerprint authentication.",
        "Integrated WorkManager for automated threshold budget background alert triggers."
      ],
      githubUrl: "https://github.com/bilash-biswas/Expense-and-Budget-Tracker-App-Jetpack-Compose.git",
      liveUrl: ""
    },
    {
      id: "collab-editor",
      title: "CollabEdit (Real-Time Collaborative Code Editor & Ecosystem)",
      category: "Real-Time Systems / DevOps",
      description:
        "Architected a real-time collaborative coding ecosystem featuring a NestJS WebSocket API, isolated Docker container execution sandboxes, Next.js web editor, and Expo mobile app.",
      tech: ["NestJS", "Next.js 15", "React Native (Expo)", "Redis", "RabbitMQ", "PostgreSQL", "Dockerode", "Kubernetes", "Prisma"],
      keyFeats: [
        "Integrated Socket.io with Redis adapter for real-time code sync, multi-user cursors, and live presence state management.",
        "Engineered isolated code execution sandboxes in Docker containers via Dockerode for secure JavaScript/TypeScript/Python runtimes.",
        "Implemented version backups queued asynchronously using RabbitMQ background tasks, and deployable via Kubernetes configurations."
      ],
      githubUrl: "https://github.com/bilash-biswas/realtime-collaborative-code-editor.git",
      liveUrl: ""
    },
    {
      id: "logicbuild",
      title: "LogicBuild (Dockerized Online Judge & Code Battles Platform)",
      category: "Real-Time Systems / Core Engine",
      description:
        "Engineered a full-stack competitive programming and matchmaking battle platform with isolated Docker/Kubernetes container execution engines.",
      tech: ["React", "Express", "BullMQ", "PostgreSQL", "Redis", "Docker (DinD)", "Kubernetes", "JWT"],
      keyFeats: [
        "Architected a scalable code execution queue using BullMQ and Redis for high-throughput asynchronous job processing.",
        "Engineered isolated Docker-in-Docker sandboxes for secure runtime evaluations across 9 programming languages.",
        "Implemented real-time 1v1 matchmaking battles and ELO-based leaderboard tracking using Socket.io and PostgreSQL triggers."
      ],
      githubUrl: "https://github.com/bilash-biswas/dockerized-code-judge.git",
      liveUrl: ""
    },
    {
      id: "bcc-typing-test",
      title: "BCC Typing Speed Test (Bangla & English Exam Simulator)",
      category: "EdTech / Offline-First Web PWA",
      description:
        "Zero-dependency static typing speed evaluator and govt exam simulator engineered to Bangladesh Computer Council (BCC) Net WPM and pass/fail benchmarks with offline PWA support.",
      tech: [
        "HTML5",
        "Tailwind CSS",
        "Vanilla JavaScript",
        "Service Worker (PWA)",
        "Web Audio API",
        "LocalStorage",
        "Vercel"
      ],
      keyFeats: [
        "Supports 40 curated literary passages (20 English, 20 Bangla) plus custom text, dual Exam & Word Highlight modes, paste anti-cheat protection, and a searchable Bangla conjuncts (যুক্তবর্ণ) guide.",
        "Computes official BCC Net WPM and accuracy across 1–15 min tests, generating word-level diff audits, personal-best history via LocalStorage, and printable marksheets.",
        "Delivers offline-first PWA installability via a network-first Service Worker and zero-asset mechanical keystroke audio synthesized with the Web Audio API."
      ],
      githubUrl: "https://github.com/bilash-biswas/typing-speed-test",
      liveUrl: "https://typingtest-steel.vercel.app"
    }
  ],
  achievements: [
    {
      platform: "LeetCode Profile",
      stats: "Active problem solver with 95+ solved data structure and algorithm problems.",
      solvedCount: 95,
      profileUrl: "https://leetcode.com/u/bilashbiswas",
      badgeName: "LeetCode Solved"
    },
    {
      platform: "Competitive Programming",
      stats: "Solved 230+ algorithmic complexity problems on Beecrowd platform.",
      solvedCount: 230,
      profileUrl: "https://judge.beecrowd.com/en/profile/386601",
      badgeName: "Beecrowd Solved"
    }
  ],
  training: [
    {
      course: "Industrial Control Technology on Instrumentation and Electrical Engineering",
      institution: "Training Institute for Chemical Industries (TICI)",
      duration: "3 Weeks",
      result: "Grade A+"
    }
  ],
  education: [
    {
      degree: "B.Sc. in Electrical and Electronic Engineering",
      institution: "Islamic University, Bangladesh",
      result: "CGPA: 3.27 / 4.00",
      passingYear: "2021"
    },
    {
      degree: "Higher Secondary Certificate (HSC)",
      institution: "Bankra Degree College, Jessore",
      result: "GPA: 4.25 / 5.00",
      passingYear: "2016"
    },
    {
      degree: "Secondary School Certificate (SSC)",
      institution: "Digdana Khashal Nagar Secondary School, Jessore",
      result: "GPA: 4.81 / 5.00",
      passingYear: "2014"
    }
  ],
  contact: {
    city: "Dhaka",
    country: "Bangladesh",
    email: "bilashbiswas51@gmail.com",
    github: "https://github.com/bilash-biswas",
    linkedin: "https://linkedin.com/in/bilash-biswas"
  }
};
