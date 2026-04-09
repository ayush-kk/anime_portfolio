// ============================================================
// PORTFOLIO DATA — Edit this file to update your portfolio
// ============================================================

export const personal = {
  name: "Ayush Kumar",
  title: "Software Developer",
  subtitle: ".NET · React · Generative AI",
  tagline: "Building enterprise platforms & AI-powered tools",
  email: "ayush.k.professional@gmail.com",
  phone: "+91 9376009607",
  portfolio: "https://portfolio-1sod.vercel.app",
  github: "https://github.com/ayushkumar",
  linkedin: "https://linkedin.com/in/ayushkumar",
  summary:
    "Software Developer with 3+ years of professional experience at Capgemini Engineering, building and delivering features for enterprise SaaS platforms across EHSQ and GRC domains. Skilled in full-stack development using C#, .NET Core, ASP.NET MVC, and React.js. Experienced in REST API design, database development with SQL Server and PostgreSQL, and working within Agile teams alongside global clients. Recently applied Generative AI by building an internal AI assistant (SuperBot) and independently developing a document Q&A tool using LangChain and a RAG pipeline.",
};

export const skills = [
  // Backend
  { name: "C# / .NET Core", level: 95, category: "Backend", color: "#FF6B2B" },
  { name: "ASP.NET MVC", level: 92, category: "Backend", color: "#FF6B2B" },
  { name: "REST API Design", level: 90, category: "Backend", color: "#FF6B2B" },
  { name: "Entity Framework Core", level: 88, category: "Backend", color: "#FF6B2B" },
  { name: "FastAPI (Python)", level: 65, category: "Backend", color: "#FF6B2B" },
  // Frontend
  { name: "React.js", level: 90, category: "Frontend", color: "#00D4FF" },
  { name: "Redux / Redux-Saga", level: 85, category: "Frontend", color: "#00D4FF" },
  { name: "JavaScript ES6+", level: 88, category: "Frontend", color: "#00D4FF" },
  { name: "Tailwind CSS", level: 82, category: "Frontend", color: "#00D4FF" },
  { name: "HTML5 / CSS3", level: 90, category: "Frontend", color: "#00D4FF" },
  // Databases
  { name: "SQL Server", level: 88, category: "Database", color: "#FFD700" },
  { name: "PostgreSQL", level: 80, category: "Database", color: "#FFD700" },
  { name: "SQLite", level: 75, category: "Database", color: "#FFD700" },
  // AI & GenAI
  { name: "LangChain / RAG", level: 78, category: "AI & GenAI", color: "#FF2D55" },
  { name: "LLM Integration", level: 82, category: "AI & GenAI", color: "#FF2D55" },
  { name: "Prompt Engineering", level: 80, category: "AI & GenAI", color: "#FF2D55" },
  { name: "ChromaDB", level: 72, category: "AI & GenAI", color: "#FF2D55" },
  { name: "AWS Bedrock", level: 70, category: "AI & GenAI", color: "#FF2D55" },
  // DevOps
  { name: "GitHub Actions CI/CD", level: 82, category: "DevOps", color: "#7C3AED" },
  { name: "Vercel / Render", level: 80, category: "DevOps", color: "#7C3AED" },
  { name: "xUnit / Moq Testing", level: 78, category: "DevOps", color: "#7C3AED" },
];

export const experiences = [
  {
    id: 1,
    role: "Software Developer",
    company: "Capgemini Engineering",
    period: "December 2022 – Present",
    arc: "Arc 1: The Grand Line",
    color: "#FF6B2B",
    points: [
      "Developed new product features end-to-end, from data model and API design through to React UI for enterprise platforms serving clients in Europe and North America.",
      "Built and maintained RESTful APIs using C# and .NET Core, including request validation, error handling, and Swagger documentation for client-facing integrations.",
      "Developed responsive frontend components in React.js using Redux for state management and Redux-Saga for complex async data flows.",
      "Resolved 40+ Tier-3 escalations, production defects that required deep analysis of application architecture, database behaviour, and async execution.",
      "Built SuperBot, an internal AI assistant using .NET, React.js, and LLM APIs, enabling automated document generation and conversational Q&A.",
      "Collaborated with global client stakeholders in sprint planning, requirement gathering, and sprint reviews across multiple concurrent Agile projects.",
    ],
    tags: [".NET Core", "React.js", "SQL Server", "REST APIs", "Agile"],
  },
];

export const projects = [
  {
    id: 1,
    name: "SuperBot",
    subtitle: "AI-Powered Internal Assistant",
    period: "2025 – 2026",
    arc: "AI Arc",
    description:
      "Internal assistant that allows team members to generate structured documents (Excel, Word, PDF) and get answers to process-related questions using natural language. Integrated multiple LLM APIs with model-switching interface.",
    tags: ["React.js", "LLM Integration", "Prompt Engineering", ".NET", "JWT Auth"],
    color: "#FF2D55",
    github: "",
    live: "",
    category: "Professional",
    icon: "🤖",
    highlights: ["Multi-LLM model switching", "Document generation (Excel/Word/PDF)", "Session-based chat history", "JWT Authentication"],
  },
  {
    id: 2,
    name: "Intelex V6",
    subtitle: "Enterprise EHSQ Platform",
    period: "2024 – 2025",
    arc: "Enterprise Arc",
    description:
      "Delivered multiple product features including backend API endpoints, business logic, and React UI components across incident management and analytics modules. Optimized SQL Server query performance for reporting features.",
    tags: ["C#", "ASP.NET MVC", "LLBLGen ORM", "SQL Server", "React.js", "Redux"],
    color: "#FF6B2B",
    github: "",
    live: "",
    category: "Professional",
    icon: "⚡",
    highlights: ["SQL performance optimization", "Redux + Redux-Saga", "Reusable React components", "Execution plan analysis"],
  },
  {
    id: 3,
    name: "Famis 360",
    subtitle: "Enterprise GRC Platform",
    period: "2023 – 2024",
    arc: "Governance Arc",
    description:
      "Developed backend modules and REST API endpoints for governance and compliance features. Worked directly with client stakeholders to clarify requirements and communicate fixes and timelines.",
    tags: ["C#", "ASP.NET MVC", "SQL Server", "REST APIs"],
    color: "#00D4FF",
    github: "",
    live: "",
    category: "Professional",
    icon: "🛡️",
    highlights: ["Client stakeholder collaboration", "Sprint-based delivery", "Production defect resolution", "Compliance feature development"],
  },
  {
    id: 4,
    name: "SmartBoard",
    subtitle: "Real-Time Kanban Task Manager",
    period: "2025",
    arc: "Personal Arc",
    description:
      "Full-stack Kanban application with real-time updates using SignalR WebSockets. Task card moves in one browser tab appear instantly in all others connected to the same board.",
    tags: [".NET 8", "SignalR", "React", "PostgreSQL", "GitHub Actions", "Render"],
    color: "#7C3AED",
    github: "https://github.com/ayushkumar",
    live: "",
    category: "Personal",
    icon: "📋",
    highlights: ["SignalR WebSockets real-time", "17 xUnit unit tests", "GitHub Actions CI/CD", "Drag-and-drop with @dnd-kit"],
  },
  {
    id: 5,
    name: "DocuMind",
    subtitle: "Document Q&A using RAG",
    period: "2025",
    arc: "AI Personal Arc",
    description:
      "Retrieval-Augmented Generation pipeline: PDF documents are chunked and embedded using HuggingFace models, stored in ChromaDB, and retrieved based on cosine similarity at query time.",
    tags: ["LangChain", "ChromaDB", "Groq (Llama 3)", "HuggingFace", "FastAPI", "React"],
    color: "#FFD700",
    github: "https://github.com/ayushkumar",
    live: "",
    category: "Personal",
    icon: "📚",
    highlights: ["RAG pipeline with ChromaDB", "HuggingFace embeddings", "Multi-model switching", "Source-chunk highlighting"],
  },
];

export const certifications = [
  { name: "AWS Partner: Generative AI Essentials", issuer: "Amazon Web Services", year: "2024", color: "#FF9500" },
  { name: "Building GenAI Apps using Amazon Bedrock", issuer: "Amazon Web Services", year: "2024", color: "#FF9500" },
  { name: "Oracle Cloud Infrastructure AI Foundations", issuer: "Oracle", year: "2024", color: "#FF2D55" },
  { name: "Foundational C# with Microsoft", issuer: "Microsoft / freeCodeCamp", year: "2023", color: "#00D4FF" },
  { name: "RESTful Web API – Complete Guide (.NET 7)", issuer: "Udemy", year: "2023", color: "#7C3AED" },
];

export const stats = [
  { value: "3+", label: "Years Experience", icon: "⚔️" },
  { value: "40+", label: "Tier-3 Escalations", icon: "🔥" },
  { value: "5+", label: "Projects Shipped", icon: "🚀" },
  { value: "2", label: "Continents Served", icon: "🌊" },
];
