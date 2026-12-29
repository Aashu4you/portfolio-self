export const portfolioData = {
  name: "Aashutosh Sharma",
  shortName: "Aashutosh",
  title: "Full-Stack Developer",
  location: "Indore, Madhya Pradesh, India",
  email: "ats4219511@gmail.com",
  availability: "Open for freelance and full-time roles",
  intro:
    "I build modern web apps with clean interfaces, solid backends, and careful attention to performance.",
  about: [
    "I'm Aashutosh Sharma, a full-stack developer based in Indore. I work across React/Next.js frontends and Node/Python backends, with a focus on clear UX and maintainable code.",
    "I enjoy shipping personal and open-source projects, exploring AI-assisted workflows, and turning rough ideas into usable products.",
  ],
  socialLinks: {
    github: "https://github.com/Aashu4you",
    linkedin: "https://www.linkedin.com/in/aashutosh-sharma-207bab2b5/",
    leetcode: "https://leetcode.com/u/Aashu_0/",
  },
  resumeHref: "/resume.pdf",
  heroImage: "/aashu.webp",
  aboutImage: "/aashu-alt.webp",
  typedRoles: [
    "Frontend Developer",
    "Full-Stack Builder",
    "UI Engineer",
    "Open Source Contributor",
  ],
  siteUrl: "https://portfolio-self-weld.vercel.app",
};

export const stats = [
  { value: 8, suffix: "", label: "Featured Projects", icon: "code" },
  { value: 30, suffix: "+", label: "Technologies Used", icon: "layers" },
  { value: 2, suffix: "+", label: "Years Building", icon: "calendar" },
  { value: 24, suffix: "h", label: "Typical Reply Time", icon: "smile" },
];

export const aboutDetails = [
  "Indore, Madhya Pradesh, India",
  "B.Tech — Computer Science, VIT Bhopal",
  "Open Source Contributor",
  "Available for freelance & full-time",
];

export type EducationItem = {
  institution: string;
  degree: string;
  period: string;
  score?: string;
  highlights?: string[];
};

export const education: EducationItem[] = [
  {
    institution: "VIT Bhopal University",
    degree: "B.Tech in Computer Science and Engineering",
    period: "2023–2027",
    highlights: ["Focus on full-stack web development, backend systems, and applied AI."],
  },
  {
    institution: "Kendriya Vidyalaya Sehore",
    degree: "Class XII — CBSE",
    period: "2021–2022",
    score: "91.4%",
  },
  {
    institution: "Kendriya Vidyalaya Sehore",
    degree: "Class X — CBSE",
    period: "2019–2020",
    score: "92.4%",
    highlights: ["Ranked 3rd in the whole district."],
  },
];

export type SkillTab = "frontend" | "backend" | "aiml" | "tools";

export const skillTabs: { id: SkillTab; label: string }[] = [
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend & Data" },
  { id: "aiml", label: "AI / ML" },
  { id: "tools", label: "Tools & Cloud" },
];

export const skillCategoryCopy: Record<SkillTab, string> = {
  frontend: "Building responsive interfaces, component systems, and polished user experiences.",
  backend: "Designing REST APIs, relational/NoSQL data models, and maintainable server logic.",
  aiml: "Building practical LLM workflows, semantic search, RAG pipelines, and model integrations.",
  tools: "Version control, containerization, deployment, and day-to-day engineering workflow.",
};

export const skills: Record<SkillTab, { name: string; color: string }[]> = {
  frontend: [
    { name: "HTML5", color: "#e34f26" },
    { name: "CSS3", color: "#264de4" },
    { name: "JavaScript", color: "#c9a227" },
    { name: "React", color: "#2dd4bf" },
    { name: "Next.js", color: "#94a3b8" },
    { name: "Tailwind CSS", color: "#38bdf8" },
    { name: "TypeScript", color: "#3178c6" },
  ],
  backend: [
    { name: "Node.js", color: "#3c873a" },
    { name: "Python", color: "#3776ab" },
    { name: "Express.js", color: "#ff6b35" },
    { name: "FastAPI", color: "#009688" },
    { name: "REST APIs", color: "#0ea5e9" },
    { name: "SQLAlchemy", color: "#d71f00" },
    { name: "Alembic", color: "#64748b" },
    { name: "PostgreSQL", color: "#336791" },
    { name: "MySQL", color: "#00758f" },
    { name: "MongoDB", color: "#47a248" },
    { name: "Redis", color: "#dc382d" },
  ],
  aiml: [
    { name: "RAG", color: "#0d9488" },
    { name: "pgvector", color: "#336791" },
    { name: "Vector Search", color: "#38bdf8" },
    { name: "Sentence Transformers", color: "#6366f1" },
    { name: "Groq API", color: "#f97316" },
    { name: "Hugging Face", color: "#eab308" },
    { name: "LLM API Integration", color: "#14b8a6" },
    { name: "Prompt Engineering", color: "#a855f7" },
  ],
  tools: [
    { name: "Git / GitHub", color: "#f05032" },
    { name: "Docker", color: "#2496ed" },
    { name: "Firebase", color: "#ff9a00" },
    { name: "Figma", color: "#f24e1e" },
    { name: "Postman", color: "#ff6c37" },
    { name: "Vercel", color: "#94a3b8" },
    { name: "AWS", color: "#0d9488" },
  ],
};

export type ExperienceItem = {
  role: string;
  organization: string;
  period: string;
  kind: "Independent Product" | "Academic / Project" | "Internship" | "Full-Time";
  summary: string;
  highlights: string[];
  stack?: string[];
  link?: { label: string; href: string };
};

export const experience: ExperienceItem[] = [
  {
    role: "AIML Intern",
    organization: "MPOnline",
    period: "May 2026 – Aug 2026",
    kind: "Internship",
    summary:
      "Completed an AI/ML internship at MPOnline and built a Smart Retail Platform.",
    highlights: [
      "Built the Smart Retail Platform project during the internship.",
    ],
    link: {
      label: "View MP-Online-AIML on GitHub",
      href: "https://github.com/Aashu4you/MP-Online-AIML",
    },
  },
  {
    role: "Independent Product Development — DBM Inventory",
    organization: "Private Stationery Shop Workflow",
    period: "Independent Project",
    kind: "Independent Product",
    summary:
      "Built a private inventory and billing management system modeled around a real stationery shop workflow, developed with Cursor assistance.",
    highlights: [
      "Implemented inventory, product, category, supplier, purchase, customer, and sales/billing workflows with stock movement tracking.",
      "Added purchase and sale reversals, historical cost tracking, dashboards/reports, and idempotency protection for duplicate billing requests.",
      "Designed around offline-first requirements, with full offline synchronization planned for future work.",
    ],
    stack: ["Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "Alembic", "Docker"],
  },
  {
    role: "Full-Stack & AI Project Engineering",
    organization: "VIT Bhopal University (B.Tech CSE, 2023–2027)",
    period: "2023–Present",
    kind: "Academic / Project",
    summary:
      "Built full-stack web applications, REST APIs, and AI-powered tools across personal and academic projects.",
    highlights: [
      "Built ContextPapa, a PDF document Q&A assistant using Retrieval-Augmented Generation (RAG), semantic search, pgvector, Sentence Transformers, and Groq API.",
      "Contributed across both frontend and backend on Farmify-AI, integrating crop recommendations, weather insights, leaf-image disease detection, and a P2P marketplace.",
      "Contributed frontend and integration work on SignBridge, connecting speech-to-text workflows with Blender-based sign language animations.",
    ],
    stack: ["Next.js", "TypeScript", "FastAPI", "PostgreSQL", "MongoDB", "Docker"],
  },
];

export type CertificationItem = {
  name: string;
  issuer: string;
  status: "Completed Learning Material" | "Verified Certification";
  date?: string;
  credentialId?: string;
  credentialUrl?: string;
  image?: string;
  note?: string;
};

export const certifications: CertificationItem[] = [
  {
    name: "MPOnline AIML",
    issuer: "MPOnline",
    status: "Verified Certification",
    date: "Sep 2026",
  },
  {
    name: "MPOnline SE",
    issuer: "MPOnline",
    status: "Verified Certification",
    date: "Sep 2026",
  },
  {
    name: "Google IT Support",
    issuer: "Google (Coursera)",
    status: "Verified Certification",
    date: "Jan 2026",
  },
  {
    name: "Operating Systems and You",
    issuer: "Coursera",
    status: "Verified Certification",
    date: "Dec 2025",
  },
  {
    name: "The Bits and Bytes of Computer Networking",
    issuer: "Coursera",
    status: "Verified Certification",
    date: "Oct 2025",
  },
  {
    name: "AWS Builder",
    issuer: "Amazon Web Services (AWS)",
    status: "Verified Certification",
    date: "Sep 2025",
  },
  {
    name: "AWS Technical Essentials",
    issuer: "Amazon Web Services (AWS)",
    status: "Verified Certification",
    date: "Sep 2025",
  },
  {
    name: "EF SET Certificate",
    issuer: "EF SET",
    status: "Verified Certification",
    date: "Sep 2025",
  },
  {
    name: "Introduction to Machine Learning",
    issuer: "NPTEL",
    status: "Verified Certification",
    date: "May 2025",
  },
  {
    name: "Problem Solving (Intermediate)",
    issuer: "HackerRank",
    status: "Verified Certification",
    date: "May 2024",
  },
  {
    name: "Python (Basic)",
    issuer: "HackerRank",
    status: "Verified Certification",
    date: "Apr 2024",
  },
  {
    name: "Problem Solving (Basic)",
    issuer: "HackerRank",
    status: "Verified Certification",
    date: "Apr 2024",
  },
  {
    name: "AWS Cloud Practitioner Essentials",
    issuer: "Amazon Web Services (AWS)",
    status: "Completed Learning Material",
    note: "Completed learning material — not an official AWS Certified Cloud Practitioner exam credential.",
  },
];

export type PublicationItem = {
  title: string;
  authors: string[];
  affiliation: string;
  venue: string;
  status: string;
  abstract: string;
  highlights: string[];
  keywords: string[];
  doi?: string;
  url?: string;
};

export const publications: PublicationItem[] = [
  {
    title:
      "AI-Powered Proctored Examination Application: A Low-Bandwidth Multi-Modal Decision-Support Architecture",
    authors: [
      "Aashutosh Sharma",
      "Sameer Gupta",
      "Dr. G. R. Hemalakshmi",
      "Shreyansh Dipak Kumar Pande",
      "Daksh Dugar",
      "Md Eaman Adeep",
    ],
    affiliation: "School of Computing Science and Engineering, VIT Bhopal University",
    venue: "DASA'26",
    status: "Published · Major Revisions",
    abstract:
      "Presents a human-in-the-loop remote examination platform combining a JavaFX ExamLock lockdown client, five-second JPEG environmental snapshots, Spring Cloud microservices, asymmetric RS256/gRPC security, and a FastAPI multi-modal AI analytics pipeline—designed to support authorized human reviewers instead of issuing automatic disqualification decisions.",
    highlights: [
      "Three-tier architecture: JavaFX ExamLock client + Spring Cloud Gateway / Eureka microservices (PostgreSQL 17) + FastAPI AI analytics (MTCNN, FaceNet, 68-point PnP head pose, YOLOv8, audio classifier).",
      "Polymorphic QuestionCodec engine (5 question types) with reproducible seeded shuffling, configurable grading, and server-side attempt expiry.",
      "RS256 JWT signing with JWKS public-key verification and gRPC/Protocol Buffers for internal account verification (3.2 ms mean vs. 9.7 ms REST/JSON across 1,000 sequential calls).",
      "Prototype validation: 322 passing service/gateway checks (~78% JaCoCo backend line coverage), 212 ms p95 API latency (200 virtual users, 5 min), and 0.4 s mean single-frame CPU inference.",
    ],
    keywords: [
      "Online Proctoring",
      "Decision Support System",
      "Microservice Architecture",
      "Computer Vision",
      "Multi-Modal Analytics",
    ],
  },
];

export type ProjectCategory = "all" | "fullstack" | "backend" | "ml" | "frontend";

export const projectFilters: { id: ProjectCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "fullstack", label: "Full Stack" },
  { id: "backend", label: "Backend" },
  { id: "ml", label: "ML / AI" },
  { id: "frontend", label: "Frontend" },
];

export type Project = {
  title: string;
  year: string;
  type: string;
  category: Exclude<ProjectCategory, "all">;
  description: string;
  highlights?: string[];
  note?: string;
  stack: string[];
  github?: string;
  demo?: string;
  visibility?: "private";
  image: string;
  accent: string;
  icon: "brain" | "hands" | "leaf" | "book" | "stethoscope" | "database" | "fileSearch" | "shoppingBag";
};

export const projects: Project[] = [
  {
    title: "Farmify-AI",
    year: "2024",
    type: "Full Stack / AI",
    category: "fullstack" as const,
    description:
      "An AI-powered smart agriculture platform with crop recommendations and analytics, weather insights, leaf-image plant disease detection, an AI farming assistant, and a peer-to-peer marketplace.",
    highlights: [
      "Crop recommendations, analytics, and weather insights",
      "Plant disease detection using leaf images via Hugging Face integration",
      "AI farming assistant and peer-to-peer agricultural marketplace",
    ],
    note: "Involved in both frontend and backend development.",
    stack: ["Next.js", "FastAPI", "MongoDB", "Groq API", "Hugging Face"],
    github: "https://github.com/Aashu4you/Farmify-AI",
    demo: "https://farmify-ai.vercel.app/",
    image: "/projects/farmify.png",
    accent: "#16a34a",
    icon: "leaf",
  },
  {
    title: "Prescripto",
    year: "2025",
    type: "Full Stack",
    category: "fullstack" as const,
    description:
      "A healthcare appointment system focused on appointment management with authentication, AI assistance, email notifications, and Google Calendar integration.",
    highlights: [
      "Appointment scheduling and management backed by MySQL",
      "JWT-based authentication with Nodemailer email notifications",
      "Groq API integration and Google Calendar synchronization",
    ],
    stack: ["Next.js", "Node.js", "MySQL", "JWT", "Groq API", "Nodemailer", "Google Calendar"],
    github: "https://github.com/Aashu4you/Healthcare-Appointment-System",
    demo: "https://healthcare-appointment-system-gilt.vercel.app/",
    image: "/projects/Prescripto.png",
    accent: "#2563eb",
    icon: "stethoscope",
  },
  {
    title: "DBM Inventory",
    year: "Private",
    type: "Backend / Full Stack",
    category: "backend" as const,
    description:
      "A private inventory and billing management system built around a real stationery shop workflow — covering products, categories, suppliers, purchases, customers, sales, stock movements, and reporting.",
    highlights: [
      "Purchase and sale reversals with historical cost tracking",
      "Idempotency protection to prevent duplicate billing requests",
      "Dashboard and reports for inventory visibility",
      "Designed around offline-first requirements (future sync planned)",
    ],
    note: "Built with Cursor assistance. Offline synchronization is planned rather than claimed as completed.",
    stack: ["Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "Alembic", "Docker"],
    visibility: "private",
    image: "/projects/DBM Inventory Dashboard Showcase.png",
    accent: "#0d9488",
    icon: "database",
  },
  {
    title: "ContextPapa",
    year: "AI / RAG",
    type: "Full Stack / AI",
    category: "fullstack" as const,
    description:
      "An AI-powered document question-answering and knowledge assistant combining PDF ingestion, vector search, embeddings, backend APIs, and LLM integration.",
    highlights: [
      "PDF uploads with document processing and chunking",
      "Embedding generation via Sentence Transformers and storage in pgvector",
      "Semantic search and Retrieval-Augmented Generation (RAG) via Groq API",
    ],
    stack: ["Next.js", "TypeScript", "FastAPI", "PostgreSQL", "pgvector", "SQLAlchemy", "Docker", "Sentence Transformers", "Groq API"],
    github: "https://github.com/Aashu4you/ContextPapa",
    image: "/projects/ContextPapa AI Document Assistant.png",
    accent: "#2563eb",
    icon: "fileSearch",
  },
  {
    title: "Smart Retail Platform",
    year: "2026",
    type: "Internship / AI",
    category: "ml" as const,
    description:
      "A smart retail platform built during my AIML internship at MPOnline (May 2026 – Aug 2026).",
    highlights: [
      "Built during the MPOnline AIML Internship (May 2026 – Aug 2026)",
      "Focused on applying AI/ML workflows to a smart retail platform",
      "Source code available in the MP-Online-AIML GitHub repository",
    ],
    note: "Developed as part of the MPOnline AIML Internship.",
    stack: ["AI / ML"],
    github: "https://github.com/Aashu4you/MP-Online-AIML",
    image: "/projects/Smart Retail AI Dashboard Showcase.png",
    accent: "#0284c7",
    icon: "shoppingBag",
  },
  {
    title: "MediPred",
    year: "2024",
    type: "ML / AI",
    category: "ml" as const,
    description:
      "A healthcare prediction application with machine learning models, authentication, and MongoDB-backed record tracking.",
    highlights: [
      "Machine learning-backed healthcare prediction workflows",
      "JWT authentication and MongoDB-backed record storage",
      "Responsive web UI built with Next.js, TypeScript, and Tailwind CSS",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "MongoDB", "JWT", "ML"],
    github: "https://github.com/Aashu4you/MediPred01",
    image: "/projects/medipred.png",
    accent: "#0d9488",
    icon: "brain",
  },
  {
    title: "SignBridge",
    year: "2024",
    type: "ML / AI",
    category: "ml" as const,
    description:
      "A speech-to-sign language application combining a speech-to-text workflow with sign language animation integration for gesture-based visual communication.",
    highlights: [
      "Speech-to-text input workflow for visual sign communication",
      "Sign language animation integration powered by Blender",
      "React frontend integrated with Python and FastAPI backend services",
    ],
    note: "Contributed frontend development and integration work.",
    stack: ["React", "FastAPI", "Blender", "Python"],
    github: "https://github.com/Aashu4you/SignBridge",
    image: "/projects/SignBridge.png",
    accent: "#7c3aed",
    icon: "hands",
  },
  {
    title: "Book Mart Website",
    year: "2023",
    type: "Frontend",
    category: "frontend" as const,
    description:
      "An online bookstore UI with discovery flows, cart management, and structured product browsing.",
    highlights: [
      "Structured product browsing and book discovery flows",
      "Interactive shopping cart management powered by Redux",
      "Component-based bookstore interface built with React",
    ],
    stack: ["React", "Redux", "Node.js"],
    github: "https://github.com/Aashu4you",
    image: "/projects/book-mart.svg",
    accent: "#c2410c",
    icon: "book",
  },
];

export const services = [
  {
    title: "Full-Stack Web Apps",
    description: "Build and ship web products with modern React/Next.js frontends and reliable APIs.",
    items: ["Next.js / React apps", "REST APIs", "Database design"],
    color: "#0d9488",
  },
  {
    title: "UI Engineering",
    description: "Turn designs into responsive, accessible interfaces with strong visual hierarchy.",
    items: ["Design systems", "Responsive layouts", "Micro-interactions"],
    color: "#2563eb",
  },
  {
    title: "Product Polish",
    description: "Refresh existing sites with clearer branding, better UX, and faster performance.",
    items: ["Portfolio / landing redesigns", "Performance passes", "Component cleanup"],
    color: "#c2410c",
  },
];

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#education", label: "Education" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#research", label: "Research" },
  { href: "#certifications", label: "Certifications" },
  { href: "#services", label: "Services" },
  { href: "#contact", label: "Contact" },
];
