/**
 * Centralized verified content store for Ansul.exe.
 * Grounded in Anshul_Sikarwar_Resume_ATS(1).pdf and verified repository inspections.
 */

export const PROFILE = {
  brand: 'Ansul.exe',
  name: 'Ansul',
  role: 'Full Stack Web Developer',
  headline: 'Full-stack web systems, backend APIs, and applied AI.',
  summary:
    'Full Stack Web Developer pursuing a B.Tech in Information Technology at Amity University, Gwalior (2024–2028). I build responsive React and TypeScript applications, integrate Node.js/Express and Fastify backends with MongoDB and Firebase, and connect Python ML models into practical web workflows.',
  location: 'Gwalior, Madhya Pradesh, India',
  email: 'anshulsikarwar84@gmail.com',
  github: 'https://github.com/anshu1209ol',
  linkedin:
    'https://www.linkedin.com/in/ansul-4265a135a?utm_source=share_via&utm_content=profile&utm_medium=member_android',
  availability: 'Open to full-stack internships, software roles, and scoped freelance builds.',
};

export const RESUME_CONFIG = {
  available: false,
  fileName: 'Anshul_Sikarwar_Resume_ATS.pdf',
  pdfUrl: '',
  lastUpdated: '2026',
  note:
    'Structured engineering dossier aligned with the latest résumé. Print this page as a clean dossier or request the PDF directly via email.',
};

export const WORKBENCH_SYSTEMS = [
  {
    id: 'agrolink-ai',
    title: 'AgroLink AI',
    status: 'Full-Stack + AI Demo',
    summary:
      'Multi-tier farmer-to-consumer platform with React/TypeScript web dashboard, Expo mobile app, Node/Express + Supabase/Firebase backend, and a Python Flask price-suggestion service.',
    repo: 'https://github.com/anshu1209ol/AgroLink',
    liveProbeEnabled: false,
    nodes: [
      {
        step: '01',
        layer: 'Web & Mobile Clients',
        module: 'React 19 + TypeScript + Expo',
        detail:
          'Vite + React + TypeScript admin/retailer dashboard (`web-app`) paired with a React Native Expo client (`mobile-app`) for farmers and buyers.',
        artifacts: ['web-app/src/', 'mobile-app/App.js', 'supabase.ts'],
        tradeoff:
          'Adopted TypeScript in the web dashboard to keep marketplace, farmer verification, and rental payload shapes consistent.',
      },
      {
        step: '02',
        layer: 'Core Backend & Auth',
        module: 'Node.js + Express 5 + Supabase',
        detail:
          'Handles farmer verification (`/api/farmers/verify`), AI engine proxying (`/api/ai/price-suggest`), and order notification endpoints.',
        artifacts: ['backend/server.js', '@supabase/supabase-js', 'firebase-admin'],
        tradeoff:
          'Uses Supabase PostgreSQL as the active datastore with Firebase Admin fallback; `mongoose`/`sqlite3` in package.json are inactive dependencies.',
      },
      {
        step: '03',
        layer: 'Price Suggestion Service',
        module: 'Python + Flask',
        detail:
          'Dedicated Flask microservice (`/api/ai/price-suggestion`, `/api/ai/recommendations`) serving regional produce rate estimates and crop/buyer recommendations.',
        artifacts: ['ai-engine/app.py', 'ai-engine/requirements.txt', 'farmer_products_500.csv'],
        tradeoff:
          'Currently runs deterministic/mock market-rate estimation in `app.py` while `training/` holds ML training dependencies.',
      },
      {
        step: '04',
        layer: 'Database & Cloud Rules',
        module: 'Supabase Postgres + Firestore',
        detail:
          'Defines SQL schema (`supabase_schema.sql`) and Firestore/Storage rules (`firestore.rules`, `storage.rules`) for farmer profiles and listings.',
        artifacts: ['supabase_schema.sql', 'firestore.rules', 'firebase.json'],
        tradeoff:
          'Separated transactional SQL tables in Supabase from Firebase mobile/cloud rules.',
      },
    ],
  },
  {
    id: 'floodguard-ai',
    title: 'FloodGuard AI',
    status: 'Research / Demo',
    summary:
      'ML-based flood risk prediction prototype analyzing 20 environmental and rainfall factors via a FastAPI + Scikit-learn/XGBoost backend, React/Leaflet dashboards, and Expo mobile client.',
    repo: 'https://github.com/anshu1209ol/FloodGuardAi',
    liveProbeEnabled: false,
    nodes: [
      {
        step: '01',
        layer: 'Monitoring Dashboard',
        module: 'React + Leaflet + Chart.js + Three.js',
        detail:
          'Interactive monitoring UI featuring Leaflet spatial maps, Chart.js risk gauges, i18next localization, and a Three.js spatial view (`3d_website/`).',
        artifacts: ['frontend/src/', 'react-leaflet', '3d_website/'],
        tradeoff:
          'Kept primary prediction controls in a 2D React/Leaflet dashboard while isolating Three.js spatial views.',
      },
      {
        step: '02',
        layer: 'Prediction API',
        module: 'Python + FastAPI + Pydantic',
        detail:
          'Validates 20 environmental parameters (`FloodFeatures` Pydantic schema) on `/predict` and runs optional `X-API-Key` header verification.',
        artifacts: ['backend/main.py', 'FloodFeatures schema', 'BackgroundTasks'],
        tradeoff:
          'Chose FastAPI for strict schema validation and async background tasks without blocking HTTP responses.',
      },
      {
        step: '03',
        layer: 'Ensemble ML Pipeline',
        module: 'Scikit-learn + XGBoost + Joblib',
        detail:
          'Loads `flood_model.pkl` and `scaler.pkl` on startup to compute flood probability and categorize severity into Low (<0.4), Moderate (0.4–0.7), and High (>0.7).',
        artifacts: ['models/flood_model.pkl', 'models/scaler.pkl', 'images/feature_importance.png'],
        tradeoff:
          'Uses a pre-trained pickled ensemble + scaler rather than live satellite/weather feeds in this demonstration build.',
      },
      {
        step: '04',
        layer: 'Alert Dispatch Stub',
        module: 'FastAPI BackgroundTasks',
        detail:
          'Triggers `send_email_alert()` asynchronously when severity reaches High; currently logs simulated email alerts unless SMTP credentials are configured.',
        artifacts: ['send_email_alert()', 'alert_dashboard.html', 'mobile_app/'],
        tradeoff:
          'Demonstrates async alert triggering cleanly without hardcoding live SMTP credentials.',
      },
    ],
  },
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
          'Removed heavy decorative 3D/particle scripts in favor of semantic HTML, fast font loading, and clean CSS drafting grids.',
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
];

export const PROJECTS = [
  {
    id: 'agrolink-ai',
    title: 'AgroLink AI — Multi-Tier Agriculture Platform',
    status: 'Prototype / Demo',
    year: '2025',
    tagline:
      'Farmer-to-consumer platform with React + TypeScript web dashboard, Expo mobile app, Express + Supabase/Firebase backend, and Flask price-suggestion service.',
    problem:
      'Small-scale farmers lose margin to supply-chain intermediaries and lack transparent price guidance and shared equipment access.',
    objective:
      'Connect farmers directly with buyers and retailers while integrating verification workflows and price-suggestion endpoints.',
    contribution:
      'Built the React + TypeScript web dashboard, React Native Expo app, Express API with Supabase PostgreSQL & Firebase Admin integration, and the Python Flask price service.',
    architecture:
      'Monorepo with `web-app` (React + TypeScript), `mobile-app` (Expo), `backend` (Node/Express + Supabase + Firebase Admin), and `ai-engine` (Python Flask).',
    challenges:
      'Coordinating relational Supabase schemas (`profiles`, listings) alongside Firebase cloud configuration and a separate Python microservice.',
    tech: ['React.js', 'TypeScript', 'React Native (Expo)', 'Node.js', 'Express.js', 'Supabase', 'Firebase', 'Python (Flask)'],
    github: 'https://github.com/anshu1209ol/AgroLink',
    live: null,
  },
  {
    id: 'floodguard-ai',
    title: 'FloodGuard AI — Flood Risk Prediction System',
    status: 'Research / Demo',
    year: '2025',
    tagline:
      'Research/demonstration flood prediction system analyzing 20 environmental factors via FastAPI + Scikit-learn/XGBoost with Leaflet spatial maps and alert stubs.',
    problem:
      'Regional flood monitoring requires accessible risk probability estimation tools that combine multi-factor inputs with spatial map visualization.',
    objective:
      'Build a 20-feature ensemble ML prediction API and interactive React/Leaflet monitoring dashboard with async high-risk alert triggering.',
    contribution:
      'Implemented the FastAPI prediction service (`flood_model.pkl` + `scaler.pkl`), Pydantic 20-feature validation, React + Leaflet + Chart.js dashboard, and Expo mobile prototype.',
    architecture:
      'React + Vite frontend (Leaflet, Chart.js, Three.js) communicating with a Python FastAPI backend (`backend/main.py`) and BackgroundTasks email alert stub.',
    challenges:
      'Validating 20 environmental inputs cleanly and keeping high-risk alert dispatch asynchronous via FastAPI BackgroundTasks.',
    tech: ['React.js', 'Python', 'FastAPI', 'Scikit-learn', 'XGBoost', 'Leaflet', 'Three.js'],
    github: 'https://github.com/anshu1209ol/FloodGuardAi',
    live: null,
  },
  {
    id: 'taskflow-ai',
    title: 'TaskFlow — Cloud-Based Task Manager',
    status: 'Verification Pending',
    year: '2025',
    tagline:
      'Cloud-synced task management application listed on résumé (public repository verification pending).',
    problem:
      'Local-only task lists fail to stay synchronized across devices without user-scoped cloud persistence.',
    objective:
      'Provide a responsive React + Tailwind CSS task interface backed by Firebase Authentication and Cloud Firestore.',
    contribution:
      'Listed on résumé as designed and built with React.js, Firebase Firestore, and Tailwind CSS alongside a system design report; public source repository is pending upload/verification.',
    architecture:
      'React.js SPA with Firebase Authentication and Cloud Firestore (source code verification pending).',
    challenges:
      'Public repository not yet published on GitHub (`anshu1209ol`), so implementation details are pending code verification.',
    tech: ['React.js', 'Firebase', 'Tailwind CSS'],
    github: null,
    live: null,
  },
  {
    id: 'ansul-exe',
    title: 'Ansul.exe Portfolio & API',
    status: 'Completed',
    year: '2026',
    tagline: 'Full-stack engineering monograph and serverless Fastify + MongoDB backend.',
    problem:
      'Standard developer portfolios often rely on static mocks, expose hardcoded fallback URIs, or hide broken contact and document flows.',
    objective:
      'Build an original, fast, database-backed personal platform with honest API states, hardened validation, and an interactive architecture workbench.',
    contribution:
      'Designed and implemented the React + Vite frontend, refactored the Fastify serverless backend, removed unsafe DB fallbacks, and added rate-limited contact persistence.',
    architecture:
      'React 19 SPA communicating via a centralized fetch client to Fastify 5 serverless endpoints backed by Mongoose and MongoDB.',
    challenges:
      'Handling Vercel serverless cold starts and connection reuse without leaking credentials or crashing when environment variables are absent.',
    tech: ['React', 'Tailwind CSS', 'Fastify', 'MongoDB', 'Mongoose', 'Vercel'],
    github: 'https://github.com/anshu1209ol/anshulportfolio12',
    live: 'https://www.anshulsingh.me/',
  },
];

export const EDUCATION = [
  {
    level: 'University',
    institution: 'Amity University, Gwalior, MP',
    degree: 'B.Tech, Information Technology (CGPA: 7.3 / 10)',
    location: 'Gwalior, Madhya Pradesh',
    duration: '2024 – 2028',
    points: [
      'Pursuing B.Tech in Information Technology with focus on full-stack web development, REST APIs, databases, and applied ML integration.',
      'Strengthening Data Structures & Algorithms, TypeScript, and Next.js alongside academic coursework.',
    ],
  },
  {
    level: 'Senior Secondary (Class XII)',
    institution: 'Ebenezer Hr. Sec. School, Gwalior, MP',
    degree: 'Central Board of Secondary Education (CBSE)',
    location: 'Gwalior, Madhya Pradesh',
    duration: '2024',
    points: [
      'Completed Higher Secondary Education (Class XII, CBSE).',
    ],
  },
];

export const EXPERIENCE = [
  {
    role: 'Operations & Website Management',
    organization: 'Arunya NGO',
    duration: '2025',
    summary:
      'Coordinated day-to-day NGO operations with faculty and volunteer teams while managing the organization’s website end-to-end.',
    highlights: [
      'Managed content updates, hosting, uptime, and domain configuration end-to-end.',
      'Improved site structure and responsiveness to communicate programs clearly to visitors and donors.',
      'Handled technical troubleshooting and coordinated with hosting providers to resolve downtime and deployment issues.',
    ],
  },
  {
    role: 'Full Stack Web Developer (Independent & Academic Builds)',
    organization: 'Personal Engineering Projects',
    duration: '2024 – Present',
    summary:
      'Built and shipped production-style full-stack and AI-integrated web platforms using React.js, TypeScript, Node.js, Express/Fastify, MongoDB, and Python.',
    highlights: [
      'Designed REST APIs with JWT authentication, input validation, and MongoDB/Firebase persistence.',
      'Integrated Python Scikit-learn and XGBoost models into web dashboards and backend services.',
    ],
  },
];

export const SKILL_GROUPS = [
  {
    category: 'Languages',
    items: ['JavaScript', 'TypeScript', 'Java', 'Python'],
  },
  {
    category: 'Frontend',
    items: ['React.js', 'Next.js', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap', 'Responsive Design'],
  },
  {
    category: 'Backend & APIs',
    items: ['Node.js', 'Express.js', 'Fastify', 'REST API Design', 'JWT Authentication'],
  },
  {
    category: 'Databases',
    items: ['MongoDB', 'MySQL', 'Firebase / Firestore'],
  },
  {
    category: 'Tools, Platforms & ML',
    items: ['Git', 'GitHub', 'VS Code', 'Postman', 'Docker (Basics)', 'Vercel', 'Scikit-learn', 'XGBoost'],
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
    title: 'Full-Stack Web Applications',
    scope: 'React.js · TypeScript · Tailwind CSS',
    description:
      'Responsive, component-driven web platforms with clean state management, authentication, and multi-device cloud sync.',
  },
  {
    id: 'backend-apis',
    title: 'Backend Systems & REST APIs',
    scope: 'Node.js · Express / Fastify · MongoDB / Firebase',
    description:
      'Structured REST APIs, JWT authentication, database schema design, and reliable hosting/deployment workflows.',
  },
  {
    id: 'ai-integration',
    title: 'AI & ML Web Integration',
    scope: 'Python · Scikit-learn · XGBoost · FastAPI',
    description:
      'Connecting trained prediction models and data pipelines to interactive web dashboards and automated alert workflows.',
  },
  {
    id: 'org-sites',
    title: 'Organization & Operations Websites',
    scope: 'Content · Hosting · Uptime & Maintenance',
    description:
      'End-to-end website management, structural responsiveness upgrades, domain setup, and deployment troubleshooting.',
  },
];
