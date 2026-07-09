export interface ContactLink {
  label: string;
  href: string;
  type: "linkedin" | "github" | "email" | "phone";
}

export interface Highlight {
  id: string;
  title: string;
  bullets: string[];
  scrollTo: string;
  accent: "cyan" | "green";
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface ExperienceSubsection {
  name: string;
  bullets: string[];
}

export interface ExperienceEntry {
  id: string;
  company: string;
  title: string;
  location: string;
  dates: string;
  subsections?: ExperienceSubsection[];
  bullets?: string[];
}

export interface Project {
  name: string;
  description: string;
  tags: string[];
  links?: { label: string; href: string }[];
  featured?: boolean;
  placeholder?: boolean;
}

export interface EducationEntry {
  degree: string;
  institution: string;
  location: string;
  dates: string;
}

export const profile = {
  name: "Poornachandra Kashi",
  tagline: "Software Development Engineer 2 | Distributed Systems & Data Infrastructure",
  location: "Bengaluru, India · Open to relocation",
  email: "poornakashi@gmail.com",
  phone: "+91 8904700354",
  resumeUrl: "", // Add PDF URL when available
};

export const contactLinks: ContactLink[] = [
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/poornachandra-kashi",
    type: "linkedin",
  },
  {
    label: "GitHub",
    href: "https://github.com/poornakashi",
    type: "github",
  },
  {
    label: profile.email,
    href: `mailto:${profile.email}`,
    type: "email",
  },
  {
    label: profile.phone,
    href: `tel:${profile.phone.replace(/\s/g, "")}`,
    type: "phone",
  },
];

export const about = `Backend Engineer with 3+ years building and operating high-scale distributed systems in Python. I specialize in enterprise-grade infrastructure automation, observability, and API-driven service integration — from building Prometheus/Grafana monitoring stacks in production to engineering ClickHouse analytics infrastructure at billion-record scale. I've worked across 100+ enterprise tenants processing 30M+ requests/day, with a strong operational mindset around reliability, monitoring, and automation.`;

export const highlights: Highlight[] = [
  {
    id: "clickhouse",
    title: "ClickHouse at Billion-Record Scale",
    bullets: [
      'Designed a 5-layer "Local Write / Distributed Read" ClickHouse architecture, decoupling ingestion from analytical queries',
      "Offloaded aggregations to Materialized Views, cutting dashboard query latency to sub-second",
      "Optimized ClickHouse for multi-billion record storage across enterprise tenants",
    ],
    scrollTo: "experience-gnani",
    accent: "cyan",
  },
  {
    id: "voice-ai",
    title: "Voice AI Platform Infrastructure",
    bullets: [
      "Led backend and architecture for a large-scale platform supporting multimodal, high-concurrency sessions",
      "Built end-to-end ETL automation pipelines with Airflow",
      "Engineered distributed queue system (Celery + RabbitMQ) with C++ consumers for fault-tolerant processing",
      "30M+ requests/day across 100+ enterprise tenants",
    ],
    scrollTo: "experience-gnani",
    accent: "green",
  },
];

export const skills: SkillGroup[] = [
  {
    category: "Languages",
    items: ["Python", "SQL", "C++", "Go"],
  },
  {
    category: "Databases",
    items: [
      "ClickHouse (billion-record scale)",
      "PostgreSQL",
      "MongoDB",
      "MySQL",
      "Redis",
    ],
  },
  {
    category: "Frameworks",
    items: ["FastAPI", "Flask", "Django", "Spring MVC"],
  },
  {
    category: "Automation & Infra",
    items: ["Celery/RabbitMQ", "Airflow", "Docker", "CI/CD"],
  },
  {
    category: "Observability",
    items: ["Prometheus", "Grafana — monitoring, alerting, incident RCA"],
  },
  {
    category: "Cloud & Systems",
    items: [
      "AWS (EC2, S3)",
      "Linux administration",
      "Gunicorn + Nginx",
    ],
  },
  {
    category: "Specializations",
    items: [
      "Distributed Systems",
      "Microservices",
      "ETL Pipelines",
      "Enterprise API Integration",
    ],
  },
];

export const experience: ExperienceEntry[] = [
  {
    id: "experience-gnani",
    company: "Gnani.ai",
    title: "Backend Engineer",
    location: "Bengaluru, India",
    dates: "Dec 2024 – Present",
    subsections: [
      {
        name: "Aura Analytics — Conversational Analytics Platform",
        bullets: [
          "Architected core infrastructure for a high-scale analytics platform processing high-volume data across enterprise tenants",
          'Designed a 5-layer "Local Write / Distributed Read" ClickHouse architecture, decoupling ingestion from analytical queries',
          "Built high-performance C++ RabbitMQ consumers for fault-tolerant message processing",
          "Managed back-pressure/flow control between service layers using bounded queues",
          "Offloaded aggregations to ClickHouse Materialized Views, cutting dashboard query latency to sub-second",
        ],
      },
      {
        name: "Inya.AI — Voice AI Platform",
        bullets: [
          "Led backend and architecture for a large-scale platform supporting multimodal, high-concurrency sessions",
          "Built end-to-end ETL automation pipelines with Airflow",
          "Optimized ClickHouse for multi-billion record storage",
          "Engineered a distributed queue system (Celery + RabbitMQ) for async task orchestration",
          "Built integrations connecting Twilio, Mailchimp, Zoho CRM/Desk, and SendGrid",
          "Designed per-user data isolation in PostgreSQL with RBAC for multi-tenant security",
        ],
      },
    ],
  },
  {
    id: "experience-astuto",
    company: "Astuto.AI",
    title: "Software Engineer (Backend)",
    location: "Bengaluru, India",
    dates: "Aug 2024 – Nov 2024",
    bullets: [
      "Designed backend APIs using FastAPI, PostgreSQL, and SQLAlchemy for an enterprise analytics product",
      "Optimized complex multi-join queries with layered filter logic",
      "Integrated Auth0 for authentication and authorization",
    ],
  },
  {
    id: "experience-stride",
    company: "Stride.AI",
    title: "Software Engineer",
    location: "Bengaluru, India",
    dates: "Dec 2023 – Aug 2024",
    bullets: [
      "Built backend systems in FastAPI integrating multiple third-party ML APIs",
      "Used Celery and multiprocessing to parallelize long-running document generation jobs",
      "Built REST APIs for file upload, bulk S3 operations, and document search; built an OCR pipeline (Tesseract + Celery)",
      "Integrated Microsoft Outlook and OneDrive APIs; implemented Redis caching for high-frequency queries",
    ],
  },
  {
    id: "experience-parablu",
    company: "Parablu Systems, Inc.",
    title: "Software Engineer",
    location: "Bengaluru, India",
    dates: "Aug 2022 – Dec 2023",
    bullets: [
      "Led end-to-end implementation of OpsCenter Web using Flask and Spring MVC",
      "Built and operated a Prometheus/Grafana observability stack for production monitoring",
      "Built a FastAPI billing system (Etisalat Billing API) deployed on AWS EC2 with Gunicorn and Nginx",
      "Designed RESTful APIs for automated daily reports delivered to 60,000+ users",
      "Implemented Quartz Scheduler jobs in Spring MVC for automated data processing",
    ],
  },
  {
    id: "experience-examroom",
    company: "Examroom.AI",
    title: "Software Engineer Intern",
    location: "Bengaluru, India",
    dates: "Apr 2022 – Aug 2022",
    bullets: [
      "Developed REST APIs in Flask/FastAPI for AI proctoring models integrated into a Chrome extension",
      "Built and deployed an ERP system using FrappeERP on AWS EC2",
    ],
  },
];

export const projects: Project[] = [
  {
    name: "QuickSearch-Py",
    description:
      "Creator/maintainer of an open-source, lightweight full-text search library for MongoDB, bridging NoSQL and dedicated search clusters like Elasticsearch. Led an invite-only contributor phase.",
    tags: ["Python", "MongoDB", "Open Source", "PyPI"],
    links: [{ label: "PyPI", href: "https://pypi.org/project/quicksearch-py/" }],
    featured: true,
  },
  {
    name: "ProdLens",
    description:
      "Personal project showcasing initiative beyond work experience. Details coming soon.",
    tags: ["Personal Project"],
    placeholder: true,
  },
  {
    name: "Wandr",
    description:
      "Personal project showcasing initiative beyond work experience. Details coming soon.",
    tags: ["Personal Project"],
    placeholder: true,
  },
  {
    name: "Covid-19 Early Diagnosis Web App",
    description:
      "ML project using Flask, AWS EC2, and MongoDB for early COVID-19 diagnosis.",
    tags: ["Flask", "AWS", "MongoDB", "ML"],
  },
  {
    name: "Emotion Detection",
    description:
      "Real-time webcam emotion analysis using Flask, AWS, and OpenCV.",
    tags: ["Flask", "AWS", "OpenCV", "ML"],
  },
  {
    name: "Vyomamaut.io",
    description: "Backend for a Web3 gaming platform with token integration.",
    tags: ["Web3", "Backend", "Gaming"],
  },
];

export const education: EducationEntry = {
  degree: "Bachelor of Engineering, Information Science",
  institution: "The Oxford College of Engineering",
  location: "Bengaluru",
  dates: "Apr 2018 – Apr 2022",
};

export const achievements: string[] = [
  "Gold Medal winner — Unfold 2022, Recursion 2022, Techfest IIT Bombay, Facebook Build Day, MIT Covid-19 Challenge hackathons",
  "Shortlisted among 1,000 students globally for Google Developer Student Clubs",
  "Lead organiser, Gudigar Cricket League",
  "Google DSC Chapter Lead — mentored students on software engineering careers",
  "Guest lecturer for BTech/BCA/MCA students on Python and Data Science",
];

export const navLinks = [
  { label: "Highlights", href: "#highlights" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];
