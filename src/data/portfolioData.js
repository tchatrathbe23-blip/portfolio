export const personalInfo = {
  name: "Tarun Chatrath",
  title: "Full Stack Software Engineer & Systems Builder",
  subtitle: "B.E. Computer Engineering @ Thapar Institute of Engineering & Technology",
  location: "Patiala, Punjab, India",
  phone: "+91 98880 63069",
  email: "tarunchatrath10d@gmail.com",
  github: "https://github.com/tchatrathbe23-blip",
  linkedin: "https://www.linkedin.com/in/tarun-chatrath-b14355300",
  bio: "Passionate software engineer with a deep focus on distributed systems, clean software architectures (MVC, Repository, Observer), resilient API design, and algorithm engineering. Built 3 production-grade platforms independently in Year 1 with 200+ LeetCode problems solved.",
  status: "Available for Software Engineering Internships & Full-time Roles",
  stats: [
    { label: "LeetCode Solved", value: "200+", detail: "DP, Graphs & Optimizations" },
    { label: "Production Systems", value: "3", detail: "Built independently in Year 1" },
    { label: "Academic CGPA", value: "8.08", detail: "Thapar Institute (COE)" },
    { label: "High School Score", value: "90%+", detail: "CBSE Class X (93%) & XII (90%)" },
  ]
};

export const educationData = [
  {
    institution: "Thapar Institute of Engineering and Technology, Patiala",
    degree: "Bachelor of Engineering – Computer Engineering (COE)",
    timeline: "Aug 2023 – May 2027",
    score: "CGPA: 8.08",
    description: "Core coursework: Data Structures & Algorithms, Object-Oriented Programming, Database Management Systems, Operating Systems, Computer Networks, Software Engineering, and Advanced Mathematics.",
    highlights: [
      "Built 3 production-grade systems independently in Year 1",
      "Focused research on distributed systems, concurrency control, and algorithm engineering",
      "Active competitive programmer with 200+ algorithmic problems solved"
    ]
  },
  {
    institution: "Govt. Senior Secondary School",
    degree: "CBSE (10+2, PCM - Physics, Chemistry, Math)",
    timeline: "2022 – 2023",
    score: "Percentage: 90%",
    description: "Strong foundational training in analytical thinking, calculus, physics, and computer science basics.",
    highlights: ["Top percentile performer in science and mathematics stream"]
  },
  {
    institution: "Govt. Senior Secondary School",
    degree: "CBSE (Class X)",
    timeline: "2020 – 2021",
    score: "Percentage: 93%",
    description: "Distinction with excellence across all academic subjects and science exhibitions.",
    highlights: ["Academic excellence award and top-tier school rank"]
  }
];

export const skillsData = {
  csFundamentals: {
    title: "CS Fundamentals & Architecture",
    icon: "Cpu",
    items: [
      { name: "Data Structures & Algorithms", level: 92, tag: "DSA" },
      { name: "Object-Oriented Programming", level: 90, tag: "OOP" },
      { name: "Database Management Systems", level: 88, tag: "DBMS" },
      { name: "System Design & Distributed Systems", level: 85, tag: "High-Throughput" },
      { name: "Software Engineering", level: 90, tag: "Clean Code" },
      { name: "Design Patterns (MVC, Repository, Observer, Factory)", level: 92, tag: "Patterns" }
    ]
  },
  languages: {
    title: "Languages",
    icon: "Code2",
    items: [
      { name: "JavaScript (ES2022+)", level: 94, tag: "Primary" },
      { name: "TypeScript", level: 88, tag: "Type-Safe" },
      { name: "Python", level: 86, tag: "Data & ML" },
      { name: "C++", level: 85, tag: "DSA & CP" },
      { name: "SQL", level: 88, tag: "Relational" }
    ]
  },
  backend: {
    title: "Backend & Systems",
    icon: "Server",
    items: [
      { name: "Node.js", level: 92, tag: "Runtime" },
      { name: "Express.js", level: 94, tag: "Web APIs" },
      { name: "REST API Design & Swagger", level: 95, tag: "20+ Endpoints" },
      { name: "WebSockets & Event-Driven", level: 86, tag: "Real-Time" },
      { name: "JWT Auth & RBAC Security", level: 92, tag: "Auth" },
      { name: "Microservices Architecture", level: 75, tag: "Learning" }
    ]
  },
  frontend: {
    title: "Frontend Development",
    icon: "Layout",
    items: [
      { name: "React.js", level: 90, tag: "Core" },
      { name: "Tailwind CSS", level: 95, tag: "Modern UI" },
      { name: "HTML5 / Semantic Web", level: 95, tag: "Standards" },
      { name: "CSS3 / Modern Animations", level: 90, tag: "3D & Motion" }
    ]
  },
  databases: {
    title: "Databases & Storage",
    icon: "Database",
    items: [
      { name: "MongoDB", level: 92, tag: "Aggregations" },
      { name: "PostgreSQL", level: 85, tag: "ACID Relational" },
      { name: "Redis", level: 78, tag: "Caching / Learning" },
      { name: "Mongoose ORM", level: 92, tag: "Schema Design" }
    ]
  },
  aiMl: {
    title: "AI / ML & Data Analytics",
    icon: "Brain",
    items: [
      { name: "NumPy & Pandas", level: 85, tag: "Data Processing" },
      { name: "Scikit-learn", level: 80, tag: "ML Models" },
      { name: "Matplotlib & Seaborn", level: 85, tag: "Visualization" },
      { name: "NLP (Intent Pipelines)", level: 88, tag: "Chatbots" },
      { name: "Prompt Engineering & LLM APIs", level: 90, tag: "AI Agents" }
    ]
  },
  devOpsTools: {
    title: "DevOps & Developer Tools",
    icon: "Terminal",
    items: [
      { name: "Git & GitHub", level: 92, tag: "VCS" },
      { name: "Docker", level: 78, tag: "Containerization" },
      { name: "Postman", level: 90, tag: "API Testing" },
      { name: "Linux / Shell Scripting", level: 84, tag: "Environment" },
      { name: "CI/CD Pipelines", level: 75, tag: "Workflows" }
    ]
  }
};

export const projectsData = [
  {
    id: "housecare",
    title: "HouseCare",
    tagline: "Enterprise Home Services Platform",
    category: "Full Stack & Distributed Systems",
    icon: "Home",
    badge: "Enterprise Architecture",
    featured: true,
    techStack: ["Node.js", "Express.js", "React.js", "MongoDB", "PostgreSQL", "JWT Auth", "Payment Gateways", "RBAC"],
    shortDesc: "Architected a multi-role enterprise platform applying MVC design pattern with strict layer separation across 3 stakeholder roles (consumer, provider, admin), idempotent payments, and MongoDB BI pipelines.",
    architecture: "Multi-Tier MVC Pattern (Controllers → Services → Repositories)",
    metrics: [
      { label: "API Endpoints", value: "20+ RESTful with RBAC" },
      { label: "Layer Coupling", value: "0% Cross-layer coupling" },
      { label: "Payment Reliability", value: "Idempotent & Exponential Backoff" },
      { label: "Concurrency", value: "Optimistic Locking on Bookings" }
    ],
    highlights: [
      "Architected a multi-role enterprise platform applying MVC design pattern with strict layer separation (controllers → services → repositories) across 3 stakeholder roles — consumer, provider, admin — enabling independent testing and zero cross-layer coupling.",
      "Designed and documented 20+ RESTful API endpoints with JWT-based Role-Based Access Control (RBAC), bcrypt credential hashing, input validation middleware, and consistent HTTP error semantics — enterprise-grade security from day one.",
      "Integrated a third-party payment gateway with idempotent order creation, webhook-driven event processing, and automatic retry with exponential backoff — achieving financial-grade transaction reliability.",
      "Built MongoDB aggregation pipelines for real-time business intelligence dashboards (revenue by category, provider performance scores, booking funnel drop-off) and a service scheduling engine with conflict detection and optimistic locking for concurrent bookings."
    ],
    systemWorkflow: [
      { step: "1. Client Request", detail: "Consumer / Provider / Admin sends authenticated JWT request via React SPA" },
      { step: "2. RBAC & Validation Layer", detail: "Middleware verifies token, role permission matrix, sanitizes payload & checks rate limits" },
      { step: "3. Service & Scheduling Engine", detail: "Conflict detection algorithm runs with optimistic locking to prevent double bookings" },
      { step: "5. MongoDB Aggregation BI", detail: "Real-time aggregation pipelines compute provider metrics & revenue analytics" }
    ],
    github: "https://github.com/tchatrathbe23-blip",
    liveDemo: "#",
    color: "from-cyan-500 to-blue-600"
  },
  {
    id: "whatsapp-chatbot",
    title: "WhatsApp Chatbot Ticketing",
    tagline: "Intelligent Process Automation & Resilient State Machine",
    category: "AI / NLP & Backend Systems",
    icon: "MessageSquare",
    badge: "70% Manual Reduction",
    featured: true,
    techStack: ["Node.js", "WhatsApp Cloud API", "NLP Intent Classifier", "MongoDB", "REST APIs", "Observer Pattern"],
    shortDesc: "Engineered an intelligent conversational state machine with NLP intent classification, confidence routing, atomic MongoDB writes for 100+ parallel flows, and zero data-loss persistence.",
    architecture: "Event-Driven Observer Pattern & Finite State Machine (FSM)",
    metrics: [
      { label: "Human Touchpoints", value: "~70% Reduction" },
      { label: "Parallel Sessions", value: "100+ Atomic Concurrent Flows" },
      { label: "Session Persistence", value: "Zero Data Loss on Network Drops" },
      { label: "Localization", value: "Multilingual (EN + Regional)" }
    ],
    highlights: [
      "Engineered an intelligent process automation solution eliminating manual ticketing — NLP intent-classification pipeline with confidence-threshold routing and rule-based fallback handling ambiguous inputs, reducing human-intervention touchpoints by ~70%.",
      "Designed a multi-step conversational state machine using Observer pattern for event-driven state transitions — sessions persist across network drops and app restarts, resuming from last confirmed state (zero data loss on interruption).",
      "Architected concurrent session management with atomic MongoDB writes eliminating race conditions across 100+ parallel booking flows; added multilingual locale detection (English + regional) expanding addressable user base without duplicating business logic.",
      "Integrated WhatsApp Business Cloud API — inbound webhook event handling, interactive message templates (buttons, lists, quick replies), and outbound e-ticket delivery — full-lifecycle messaging integration."
    ],
    systemWorkflow: [
      { step: "1. Webhook Ingestion", detail: "WhatsApp Cloud API pushes user message event to Node.js webhook handler" },
      { step: "2. NLP Intent Classification", detail: "Confidence scoring determines user intent; routes or triggers rule-based fallback" },
      { step: "3. Observer State Machine", detail: "Observer notifies state transitions, validating user inputs against step schemas" },
      { step: "4. Atomic DB Operations", detail: "MongoDB atomic updates save state snapshot preventing race conditions across 100+ flows" },
      { step: "5. Outbound Ticket Delivery", detail: "Generates secure digital ticket with interactive confirmation payload back to user" }
    ],
    github: "https://github.com/tchatrathbe23-blip",
    liveDemo: "#",
    color: "from-emerald-500 to-teal-600"
  },
  {
    id: "codetrack-pro",
    title: "CodeTrack Pro",
    tagline: "Algorithm-Driven Learning Platform",
    category: "Algorithms & Full Stack Analytics",
    icon: "BarChart3",
    badge: "+40% Retention",
    featured: true,
    techStack: ["React.js", "JavaScript", "Python", "Pandas", "Matplotlib", "REST APIs", "SRS SM-2 Algorithm"],
    shortDesc: "Implemented a custom SM-2 Spaced Repetition Scheduling (SRS) engine with parameterized decay functions, decoupled API-first architecture, and real-time retention analytics.",
    architecture: "Decoupled API-First Engine + Data Pipeline (Pandas / Matplotlib)",
    metrics: [
      { label: "D7 Retention Rate", value: "+40% Simulated Increase" },
      { label: "Architecture", value: "API-First Composable Engine" },
      { label: "Analytics", value: "Real-time Streak & Difficulty Rings" },
      { label: "Data Integrity", value: "Versioned Schema Migrations" }
    ],
    highlights: [
      "Translated complex business requirements into clean software: designed and implemented a custom Spaced Repetition Scheduling (SRS) algorithm — SM-2 variant with parameterised decay functions and ease-factor modelling — improving simulated D7 retention rate by 40% over unstructured practice.",
      "Applied API-first architecture — scheduling engine exposed as a composable internal REST API (input: performance vector; output: next-action signal) decoupled from UI, enabling future mobile and CLI client integration without refactoring.",
      "Built real-time analytics dashboards (streak heatmaps, topic completion rings, difficulty distribution) with server-side aggregation and implemented versioned schema migration — zero data loss on app updates, validated using Python (Pandas, Matplotlib) retention curve analysis."
    ],
    systemWorkflow: [
      { step: "1. Problem Interaction", detail: "Learner solves a DSA problem and submits difficulty & recall ratings" },
      { step: "2. SM-2 Calculation", detail: "Algorithm updates Ease Factor & calculates optimal next review interval using decay function" },
      { step: "3. Composable REST API", detail: "Scheduling micro-engine returns next review timestamps & performance vectors" },
      { step: "4. Real-time Aggregation", detail: "Server aggregates active streaks, topic masteries, and heatmaps" },
      { step: "5. Python Analytics Verification", detail: "Pandas & Matplotlib pipelines continuously analyze retention curves" }
    ],
    github: "https://github.com/tchatrathbe23-blip",
    liveDemo: "#",
    color: "from-indigo-500 to-purple-600"
  }
];

export const achievementsData = [
  {
    title: "200+ LeetCode Problems Solved",
    category: "Data Structures & Algorithms",
    icon: "Award",
    highlight: "Deep Mastery in DP & Graphs",
    description: "Consistent focus on dynamic programming, graph algorithms (Dijkstra, BFS/DFS, Topological Sort), and optimization; strong DSA foundation applied directly in system design and algorithm engineering.",
    tags: ["Dynamic Programming", "Graph Theory", "Tree Traversal", "Greedy", "Binary Search", "Two Pointers"]
  },
  {
    title: "3 Independent Production Systems in Year 1",
    category: "Software Engineering & Architecture",
    icon: "Rocket",
    highlight: "End-to-End System Delivery",
    description: "Built 3 production-grade systems independently in Year 1: requirement analysis → architecture → development → integration → data-driven iteration, with zero prior internship experience.",
    tags: ["MVC Pattern", "Observer Pattern", "RBAC", "Idempotency", "Atomic Concurrency", "API First"]
  },
  {
    title: "Consistent Academic Record (CGPA 8.08)",
    category: "Academic Excellence",
    icon: "GraduationCap",
    highlight: "Thapar COE & High School Distinction",
    description: "Consistent academic performer with CGPA 8.08 at Thapar Institute (COE), 90% in Class XII (CBSE 10+2 PCM), and 93% in Class X.",
    tags: ["Thapar Institute", "CBSE 90% (10+2)", "CBSE 93% (Class X)", "Engineering Honors"]
  },
  {
    title: "Continuous Upskilling & Modern DevOps/AI",
    category: "Technical Evolution",
    icon: "TrendingUp",
    highlight: "Bridging SWE with DevOps & AI/ML",
    description: "Actively upskilling in Docker containerization, CI/CD pipelines, Redis caching, and Scikit-learn — bridging full-stack software engineering with modern DevOps and AI/ML depth relevant to enterprise software delivery.",
    tags: ["Docker", "CI/CD", "Redis", "Scikit-Learn", "Prompt Engineering"]
  }
];

export const terminalCommands = {
  help: "Available commands:\n  • about        - Summary of Tarun's profile & background\n  • skills       - Technical skills across backend, frontend, AI/ML & DevOps\n  • projects     - Flagship engineering projects (HouseCare, Chatbot, CodeTrack)\n  • leetcode     - DSA & competitive programming stats\n  • education    - Academic timeline at Thapar Institute\n  • contact      - Phone, Email, WhatsApp & Social channels\n  • resume       - Open Tarun's interactive resume viewer\n  • clear        - Clear terminal screen",
  about: `Tarun Chatrath | Computer Engineering @ Thapar Institute of Engineering and Technology (2023-2027)
CGPA: 8.08 | Location: Patiala, Punjab, India
Full Stack Software Engineer specializing in resilient backend architectures, clean design patterns, and algorithmic systems.`,
  skills: `Core Languages: JavaScript (ES2022), TypeScript, Python, C++, SQL
Backend & APIs: Node.js, Express.js, REST API Design, WebSockets, JWT Auth, Microservices
Frontend: React.js, Tailwind CSS, HTML5, CSS3
Databases: MongoDB, PostgreSQL, Redis, Mongoose ORM
AI/ML: NumPy, Pandas, Scikit-learn, NLP, Prompt Engineering
DevOps: Git, GitHub, Docker, Postman, Linux, CI/CD`,
  projects: `1. HouseCare: Enterprise Home Services Platform (MVC, RBAC, Idempotent Payments, Mongo Aggregation)
2. WhatsApp Chatbot: NLP Intent Classification, Observer FSM, Atomic Session Writes (~70% touchpoint drop)
3. CodeTrack Pro: SM-2 Spaced Repetition Engine (+40% D7 retention), Composable REST API`,
  leetcode: `LeetCode: 200+ Problems Solved
Specializations: Dynamic Programming, Graph Algorithms, System Optimization, Complexity Reduction.`,
  education: `1. Thapar Institute of Engineering and Technology (2023-2027) - B.E. Computer Engineering | CGPA: 8.08
2. Govt. Senior Secondary School (CBSE 10+2 PCM) - 90%
3. Govt. Senior Secondary School (CBSE Class X) - 93%`,
  contact: `Email: tarunchatrath10d@gmail.com
Phone / WhatsApp: +91 98880 63069
Location: Patiala, Punjab, India
GitHub: https://github.com/tchatrathbe23-blip
LinkedIn: https://www.linkedin.com/in/tarun-chatrath-b14355300`
};
