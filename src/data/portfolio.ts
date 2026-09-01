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
  siteUrl: "https://portfolio-self.vercel.app",
};

export const stats = [
  { value: 5, suffix: "", label: "Featured Projects", icon: "code" },
  { value: 12, suffix: "+", label: "Technologies Used", icon: "layers" },
  { value: 2, suffix: "+", label: "Years Building", icon: "calendar" },
  { value: 24, suffix: "h", label: "Typical Reply Time", icon: "smile" },
];

export const aboutDetails = [
  "Indore, Madhya Pradesh, India",
  "B.Tech — Computer Science",
  "Open Source Contributor",
  "Available for freelance & full-time",
];

export type SkillTab = "frontend" | "backend" | "tools";

export const skillTabs: { id: SkillTab; label: string }[] = [
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend" },
  { id: "tools", label: "Tools & Others" },
];

export const skillCategoryCopy: Record<SkillTab, string> = {
  frontend: "Building responsive interfaces, component systems, and polished user experiences.",
  backend: "Designing APIs, data models, and server-side logic that stays maintainable.",
  tools: "Version control, deployment, design handoff, and day-to-day dev workflow.",
};

export const skills: Record<SkillTab, { name: string; color: string }[]> = {
  frontend: [
    { name: "HTML5", color: "#e34f26" },
    { name: "CSS3", color: "#264de4" },
    { name: "JavaScript", color: "#c9a227" },
    { name: "React", color: "#2dd4bf" },
    { name: "Next.js", color: "#111827" },
    { name: "Tailwind CSS", color: "#38bdf8" },
    { name: "TypeScript", color: "#3178c6" },
  ],
  backend: [
    { name: "Node.js", color: "#3c873a" },
    { name: "Python", color: "#3776ab" },
    { name: "Express.js", color: "#ff6b35" },
    { name: "FastAPI", color: "#009688" },
    { name: "MongoDB", color: "#47a248" },
    { name: "PostgreSQL", color: "#336791" },
    { name: "Redis", color: "#dc382d" },
  ],
  tools: [
    { name: "Git / GitHub", color: "#f05032" },
    { name: "Docker", color: "#2496ed" },
    { name: "Firebase", color: "#ff9a00" },
    { name: "Figma", color: "#f24e1e" },
    { name: "Postman", color: "#ff6c37" },
    { name: "Vercel", color: "#111827" },
    { name: "AWS", color: "#0d9488" },
  ],
};

export type ProjectCategory = "all" | "fullstack" | "ml" | "frontend";

export const projectFilters: { id: ProjectCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "fullstack", label: "Full Stack" },
  { id: "ml", label: "ML / AI" },
  { id: "frontend", label: "Frontend" },
];

export type Project = {
  title: string;
  year: string;
  type: string;
  category: Exclude<ProjectCategory, "all">;
  description: string;
  stack: string[];
  github: string;
  demo?: string;
  image: string;
  accent: string;
  icon: "brain" | "hands" | "leaf" | "book" | "stethoscope";
};

export const projects: Project[] = [
  {
    title: "Farmify-AI",
    year: "2024",
    type: "Full Stack / AI",
    category: "fullstack" as const,
    description:
      "A smart agriculture platform that combines crop scheduling, inventory management, weather insights, and AI-powered predictions to help farmers make data-driven decisions.",
    stack: ["React", "Node.js", "MongoDB", "Python", "ML", "Tailwind"],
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
      "A healthcare appointment platform with patient, doctor, and admin portals — slot booking, symptom intake, AI pre-visit summaries, email, and Google Calendar integration.",
    stack: ["Next.js", "PostgreSQL", "JWT", "LLM", "Tailwind"],
    github: "https://github.com/Aashu4you/Healthcare-Appointment-System",
    demo: "https://healthcare-appointment-system-gilt.vercel.app/",
    image: "/projects/Prescripto.png",
    accent: "#2563eb",
    icon: "stethoscope",
  },
  {
    title: "MediPred",
    year: "2024",
    type: "ML / AI",
    category: "ml" as const,
    description:
      "An AI-powered disease prediction platform that assesses risk for diabetes, heart disease, Parkinson's, and more — with personalized recommendations and test history tracking.",
    stack: ["Next.js", "TypeScript", "MongoDB", "JWT", "ML"],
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
      "An AI-assisted app that explores converting spoken language into sign-language-oriented output using NLP and computer vision concepts.",
    stack: ["Python", "TensorFlow", "Flask", "OpenCV"],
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
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#services", label: "Services" },
  { href: "#contact", label: "Contact" },
];
