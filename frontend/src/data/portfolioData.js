/**
 * Centralized verified content store for Ansul.exe.
 * Updating personal info, projects, education, or resume metadata happens here
 * without modifying UI components.
 */

export const PROFILE = {
  brand: 'Ansul.exe',
  name: 'Anshul Sikarwar',
  role: 'Full-Stack Developer',
  headline: 'Building web systems that hold up beyond the demo.',
  summary:
    'B.Tech Information Technology undergraduate at Amity University Madhya Pradesh, focusing on full-stack web applications, API architecture, and applied machine learning workflows.',
  location: 'Gwalior, Madhya Pradesh, India',
  email: 'anshulsikarwar84@gmail.com',
  github: 'https://github.com/anshu1209ol',
  linkedin:
    'https://www.linkedin.com/in/ansul-4265a135a?utm_source=share_via&utm_content=profile&utm_medium=member_android',
  availability: 'Open to internships, full-stack roles, and freelance engineering builds.',
};

export const RESUME_CONFIG = {
  available: false,
  fileName: 'Anshul_Sikarwar_Resume.pdf',
  pdfUrl: '',
  lastUpdated: 'Pending updated PDF upload',
  note:
    'The updated résumé PDF is currently being integrated. You can print this structured engineering dossier or request the PDF directly via email.',
};

export const WORKBENCH_SYSTEMS = [
  {
    id: 'ansul-exe-platform',
    title: 'Ansul.exe Portfolio Platform',
    status: 'Live Architecture',
    summary:
      'Production full-stack portfolio pairing a React + Vite monograph frontend with a Fastify + MongoDB serverless API.',
    repo: 'https://github.com/anshu1209ol/anshulportfolio12',
    liveProbeEnabled: true,
    nodes: [
      {
        step: '01',
        layer: 'Client Interface',
        module: 'React 19 + Vite + Tailwind v4',
        detail:
          'Single-source content architecture with centralized API client, timeout guards, and reduced-motion compliance.',
        artifacts: ['src/lib/api.js', 'src/data/portfolioData.js', 'src/components/SystemsWorkbench.jsx'],
        tradeoff:
          'Removed heavy 3D/particle scripts in favor of semantic HTML, fast font loading, and clean CSS drafting grids.',
      },
      {
        step: '02',
        layer: 'Validation & Spam Guard',
        module: 'Client + Fastify Request Guards',
        detail:
          'Validates name, email syntax, and message length before persistence, paired with honeypot filtering and per-IP rate limiting.',
        artifacts: ['POST /api/contact', 'Honeypot field', 'In-memory IP window'],
        tradeoff:
          'In-memory rate limiting resets on cold serverless starts, keeping zero external Redis overhead for portfolio scale.',
      },
      {
        step: '03',
        layer: 'Serverless API Runtime',
        module: 'Fastify 5 on Vercel Node',
        detail:
          'Exports an idempotent initApp() handler for Vercel serverless while supporting local Fastify listen() during development.',
        artifacts: ['backend/server.js', 'backend/vercel.json', '@fastify/cors'],
        tradeoff:
          'Fails safely with HTTP 503 if MONGO_URI is unconfigured instead of falling back to hardcoded credentials.',
      },
      {
        step: '04',
        layer: 'Database Persistence',
        module: 'Mongoose 9 + MongoDB',
        detail:
          'Caches the active connection promise across warm invocations and serves Certificate and Message collections.',
        artifacts: ['models/Certificate.js', 'models/Message.js', 'GET /api/certificates'],
        tradeoff:
          'Frontend falls back to verified static certificate records if the backend is offline, clearly labeling data source.',
      },
    ],
  },
  {
    id: 'ecoquest-pro',
    title: 'EcoQuest Pro',
    status: 'Evolved Build',
    summary:
      'TypeScript evolution of the EcoQuest sustainability platform, restructured for type safety and modular frontend scaling.',
    repo: 'https://github.com/anshu1209ol/EcoquestPro',
    liveProbeEnabled: false,
    nodes: [
      {
        step: '01',
        layer: 'Type-Safe Domain',
        module: 'TypeScript Interfaces',
        detail:
          'Replaced untyped JavaScript data structures with explicit TypeScript types to catch state mismatches at compile time.',
        artifacts: ['Typed component props', 'Structured data models'],
        tradeoff:
          'Higher upfront schema discipline in exchange for safer refactoring as features expanded.',
      },
      {
        step: '02',
        layer: 'Component Architecture',
        module: 'Modular UI Separation',
        detail:
          'Separated presentation blocks from state and activity logic so pages remain maintainable as new eco-initiatives are added.',
        artifacts: ['Modular layout sections', 'Reusable UI primitives'],
        tradeoff:
          'Focused on clean folder boundaries rather than introducing heavy global state libraries prematurely.',
      },
      {
        step: '03',
        layer: 'Responsive Delivery',
        module: 'Modern Build Pipeline',
        detail:
          'Configured modern frontend tooling for consistent layout behaviour across desktop and mobile viewports.',
        artifacts: ['Responsive breakpoints', 'Vite/TS build config'],
        tradeoff:
          'Prioritized fast page interactivity over decorative animations.',
      },
    ],
  },
  {
    id: 'movie-prediction',
    title: 'Movie Prediction Model',
    status: 'Experiment',
    summary:
      'Data analysis and prediction workflow examining movie metadata to estimate outcomes, paired with a structured results interface.',
    repo: 'https://github.com/anshu1209ol/Moviepredictionmodel',
    liveProbeEnabled: false,
    nodes: [
      {
        step: '01',
        layer: 'Data Preparation',
        module: 'Python Analysis Pipeline',
        detail:
          'Cleaned and structured movie-related datasets to extract features relevant to outcome prediction.',
        artifacts: ['Python preprocessing scripts', 'Feature inspection'],
        tradeoff:
          'Focused on interpretable feature relationships over opaque black-box tuning.',
      },
      {
        step: '02',
        layer: 'Prediction Logic',
        module: 'Model Evaluation',
        detail:
          'Applied prediction logic in Python to generate repeatable estimates from structured input attributes.',
        artifacts: ['Prediction module', 'Evaluation checks'],
        tradeoff:
          'Kept model dependencies lean so results could be inspected and iterated quickly.',
      },
      {
        step: '03',
        layer: 'Results Interface',
        module: 'Frontend Presentation',
        detail:
          'Built a frontend structure to present prediction outputs clearly to non-technical users.',
        artifacts: ['Results view', 'Input-to-output mapping'],
        tradeoff:
          'Designed for clarity of output rather than complex real-time streaming.',
      },
    ],
  },
];

export const PROJECTS = [
  {
    id: 'ansul-exe',
    title: 'Ansul.exe Portfolio & API',
    status: 'Completed',
    year: '2026',
    tagline: 'Full-stack engineering monograph and serverless Fastify + MongoDB backend.',
    problem:
      'Standard developer portfolios often rely on static mocks, expose hardcoded fallback URIs, or hide broken contact/document flows.',
    objective:
      'Build an original, fast, database-backed personal platform with honest API states, hardened validation, and an interactive architecture workbench.',
    contribution:
      'Designed and implemented the entire React + Vite frontend, refactored the Fastify serverless backend, removed unsafe DB fallbacks, and added rate-limited contact persistence.',
    architecture:
      'React 19 SPA communicating via a centralized fetch client to Fastify 5 serverless endpoints backed by Mongoose and MongoDB.',
    challenges:
      'Handling Vercel serverless cold starts and connection reuse without leaking credentials or crashing when environment variables are absent.',
    tech: ['React', 'Tailwind CSS', 'Fastify', 'MongoDB', 'Mongoose', 'Vercel'],
    github: 'https://github.com/anshu1209ol/anshulportfolio12',
    live: 'https://www.anshulsingh.me/',
  },
  {
    id: 'ecoquest-pro',
    title: 'EcoQuest Pro',
    status: 'Completed',
    year: '2025',
    tagline: 'TypeScript-first sustainability web application with structured frontend architecture.',
    problem:
      'The initial EcoQuest prototype lacked type safety and modular separation, making feature additions error-prone.',
    objective:
      'Re-architect the platform in TypeScript with cleaner component boundaries and scalable project organization.',
    contribution:
      'Led the TypeScript migration, defined structured frontend modules, and improved UI consistency across viewports.',
    architecture:
      'Modular TypeScript frontend organized by feature responsibilities and reusable UI components.',
    challenges:
      'Refactoring untyped DOM/script patterns into strict TypeScript components while preserving all existing user flows.',
    tech: ['TypeScript', 'Frontend Architecture', 'Responsive UI'],
    github: 'https://github.com/anshu1209ol/EcoquestPro',
    live: null,
  },
  {
    id: 'ecoquest',
    title: 'EcoQuest',
    status: 'Completed',
    year: '2024',
    tagline: 'Environmental awareness and sustainability participation platform.',
    problem:
      'Encouraging everyday participation in sustainability initiatives requires clear, low-friction web interfaces.',
    objective:
      'Create an accessible, responsive web platform that introduces eco-friendly activities cleanly.',
    contribution:
      'Designed and built the responsive layout, interactive activity sections, and core JavaScript behaviours.',
    architecture:
      'Lightweight semantic HTML, CSS, and vanilla JavaScript frontend.',
    challenges:
      'Balancing visual engagement with fast load times on mobile connections without heavy frameworks.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/anshu1209ol/Ecoquest',
    live: null,
  },
  {
    id: 'movie-prediction',
    title: 'Movie Prediction Model',
    status: 'Experiment',
    year: '2024',
    tagline: 'Python data analysis and outcome prediction workflow with a frontend results view.',
    problem:
      'Raw movie datasets are noisy and difficult to interpret without structured feature analysis and a clear presentation layer.',
    objective:
      'Analyze movie metadata, build repeatable prediction logic, and surface results in a clean frontend structure.',
    contribution:
      'Implemented the Python data analysis and prediction logic alongside the frontend results interface.',
    architecture:
      'Python data-processing and prediction pipeline paired with a structured web presentation layer.',
    challenges:
      'Selecting clean, meaningful features from raw datasets and translating model outputs into understandable UI states.',
    tech: ['Python', 'Data Analysis', 'Prediction Logic', 'Frontend UI'],
    github: 'https://github.com/anshu1209ol/Moviepredictionmodel',
    live: null,
  },
];

export const EDUCATION = [
  {
    level: 'University',
    institution: 'Amity University Madhya Pradesh',
    degree: 'B.Tech in Information Technology',
    location: 'Gwalior, Madhya Pradesh',
    duration: '2024 – Present',
    points: [
      'Studying core computer science: Programming, Data Structures, Software Engineering, and Database Management.',
      'Building full-stack web applications and applied AI/ML student projects.',
      'Participating in hackathons, technical paper presentations, and developer events.',
    ],
  },
  {
    level: 'Senior Secondary (Class 12)',
    institution: 'Ebenezer Hr. Sec. School',
    degree: 'CBSE — Science Stream (Mathematics & Computer Science)',
    location: 'Gwalior, Madhya Pradesh',
    duration: '2024',
    points: [
      'Built a strong analytical foundation in Mathematics and Computer Science.',
      'Participated in school academic and technical activities.',
    ],
  },
  {
    level: 'Secondary School (Class 10)',
    institution: 'Ebenezer Hr. Sec. School',
    degree: 'Central Board of Secondary Education (CBSE)',
    location: 'Gwalior, Madhya Pradesh',
    duration: '2022',
    points: [
      'Developed early interest in computing, programming, and technical problem-solving.',
      'Participated in school projects and academic competitions.',
    ],
  },
];

export const EXPERIENCE = [
  {
    role: 'Full-Stack / Web Developer (Student & Independent Projects)',
    organization: 'Personal & Academic Engineering Builds',
    duration: '2024 – Present',
    summary:
      'Built and shipped multiple full-stack web applications and data-driven tools while pursuing B.Tech IT at Amity University Madhya Pradesh.',
    highlights: [
      'Designed responsive frontend interfaces in React, TypeScript, and Tailwind CSS with accessible navigation.',
      'Built REST APIs with Node.js/Fastify and MongoDB/Mongoose, including validation and serverless deployment on Vercel.',
      'Practiced disciplined Git/GitHub workflows, branch recovery, and iterative architecture refactoring.',
    ],
  },
];

export const SKILL_GROUPS = [
  {
    category: 'Frontend',
    items: ['React.js', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'HTML / CSS', 'Redux'],
  },
  {
    category: 'Backend & APIs',
    items: ['Node.js', 'Fastify', 'Express.js', 'Python', 'Django', 'REST APIs', 'GraphQL'],
  },
  {
    category: 'Databases',
    items: ['MongoDB', 'Mongoose', 'PostgreSQL', 'MySQL', 'Firebase', 'Supabase'],
  },
  {
    category: 'Tooling & Workflow',
    items: ['Git', 'GitHub', 'Vite', 'Docker', 'Postman', 'Vercel'],
  },
];

export const FALLBACK_CERTIFICATES = [
  {
    title: 'Certificate of Innovation (IIIM)',
    issuer: 'IIIM',
    description:
      'Awarded for innovation and research methodologies demonstrated during the program.',
    pdfUrl: '/certificates/Certificate inovation .pdf',
    date: '2024',
    featured: true,
  },
  {
    title: 'Certificate of Participation',
    issuer: 'Event Organizers',
    description: 'Recognized for active participation and contribution to the technical event.',
    pdfUrl: '/certificates/393d1059-7fb9-4bb4-bdbd-64b8d1925d9f.pdf',
    date: '2023',
    featured: true,
  },
  {
    title: 'Achievement Award',
    issuer: 'Tech Institute',
    description: 'Awarded for completing the required coursework with distinction.',
    pdfUrl: '/certificates/62e905a6-5479-43e5-b6d2-4fccd2211654.pdf',
    date: '2023',
    featured: false,
  },
  {
    title: 'Completion Certificate',
    issuer: 'Online Academy',
    description: 'Acknowledging the completion of the advanced training module.',
    pdfUrl: '/certificates/92e1f762-b8c4-48ff-a68b-e5ec21d3a7f5.pdf',
    date: '2022',
    featured: false,
  },
  {
    title: 'Excellence Certification',
    issuer: 'Skill Development Board',
    description: 'Certified for demonstrating excellence in practical implementations.',
    pdfUrl: '/certificates/f787c04f-7d83-4fbb-9b4f-21b4c329f798.pdf',
    date: '2024',
    featured: false,
  },
];

export const AWARDS_AND_ACTIVITIES = [
  {
    title: 'Best Presentation Prize',
    event: 'National Science Day 2025',
    organization: 'Amity University Madhya Pradesh',
    description:
      'Awarded for research paper presentation on Entrepreneurship & Innovation.',
  },
  {
    title: "Amity Scholar's Award 2025",
    event: 'Scholarship Program',
    organization: 'Amity University Madhya Pradesh',
    description: 'Recognized as an Amity Scholar for academic performance.',
  },
  {
    title: 'DevFest 2024',
    event: 'Developer Conference Participation',
    organization: 'GDG Gwalior',
    description: 'Participated in the regional developer event organized by Google Developer Groups.',
  },
  {
    title: 'Blood Donation Camp',
    event: 'Community Contribution',
    organization: 'J.A. Hospital, Gwalior',
    description: "Volunteered and donated blood ('B' Positive) during the community camp.",
  },
];

export const SERVICES = [
  {
    id: 'web-apps',
    title: 'Custom Web Applications',
    scope: 'React · TypeScript · Next.js',
    description:
      'End-to-end web interfaces and client portals engineered for speed, responsiveness, and maintainable code structure.',
  },
  {
    id: 'backend-apis',
    title: 'API & Database Systems',
    scope: 'Node.js · Fastify · MongoDB / PostgreSQL',
    description:
      'Validated REST backends, schema design, and serverless deployments with clean error handling and data persistence.',
  },
  {
    id: 'business-systems',
    title: 'Business & Inventory Dashboards',
    scope: 'Internal Tools · Operations · Reporting',
    description:
      'Focused operational tools for tracking records, workflows, and sales/inventory data without bloated SaaS overhead.',
  },
  {
    id: 'automation',
    title: 'Workflow Automation & Data Tools',
    scope: 'Python · Scripting · Integrations',
    description:
      'Practical scripts and lightweight pipelines that connect datasets, automate repetitive tasks, and surface clear outputs.',
  },
];
