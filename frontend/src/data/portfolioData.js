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
    status: 'Full-Stack + ML',
    summary:
      'Direct farmer-to-consumer agriculture platform combining a React/TypeScript web app, Express + MongoDB/Firebase backend, and a Python XGBoost price prediction engine.',
    repo: 'https://github.com/anshu1209ol/AgroLink',
    liveProbeEnabled: false,
    nodes: [
      {
        step: '01',
        layer: 'Web & Mobile Clients',
        module: 'React 19 + TypeScript + Tailwind',
        detail:
          'Responsive dashboards for farmers and buyers with multilingual accessibility (i18next), direct produce listings, and peer-to-peer equipment rental flows.',
        artifacts: ['web-app/src/', 'mobile-app/', 'i18next localization'],
        tradeoff:
          'Adopted TypeScript in the web client to keep marketplace, verification, and rental payload shapes consistent across views.',
      },
      {
        step: '02',
        layer: 'Core Backend & Auth',
        module: 'Node.js + Express 5 + JWT',
        detail:
          'Handles farmer verification, role-based access with JWT and bcrypt, file uploads via Multer, and marketplace order/rental workflows.',
        artifacts: ['backend/server.js', 'jsonwebtoken', 'multer'],
        tradeoff:
          'Separated transactional marketplace APIs in Node/Express from ML inference so each service can scale and deploy independently.',
      },
      {
        step: '03',
        layer: 'AI Price Prediction',
        module: 'Python + Flask + XGBoost',
        detail:
          'Dedicated AI engine predicting agricultural produce prices from seasonal trends and market demand data using Scikit-learn and XGBoost.',
        artifacts: ['ai-engine/app.py', 'ai-engine/models/', 'farmer_products_500.csv'],
        tradeoff:
          'Exposed the ML pipeline over a lightweight Flask REST service rather than running Python subprocesses inside Node.',
      },
      {
        step: '04',
        layer: 'Data & Cloud Sync',
        module: 'MongoDB + Firebase Firestore',
        detail:
          'Persists core marketplace and user records in MongoDB/Mongoose while leveraging Firebase services for real-time sync and verification.',
        artifacts: ['mongoose models', 'firebase.json', 'firestore.rules'],
        tradeoff:
          'Balanced MongoDB document flexibility for product catalogs with Firebase real-time capabilities.',
      },
    ],
  },
  {
    id: 'floodguard-ai',
    title: 'FloodGuard AI',
    status: 'ML + Disaster Tech',
    summary:
      'AI-powered flood prediction and disaster alert platform analyzing 20 environmental and rainfall factors via an ensemble model with spatial map visualization.',
    repo: 'https://github.com/anshu1209ol/FloodGuardAi',
    liveProbeEnabled: false,
    nodes: [
      {
        step: '01',
        layer: 'Monitoring Dashboard',
        module: 'React + Leaflet + Chart.js',
        detail:
          'Real-time risk monitoring interface featuring interactive Leaflet spatial flood-impact maps, probability gauges, and multilingual UI support.',
        artifacts: ['frontend/src/', 'react-leaflet', 'chart.js'],
        tradeoff:
          'Paired 2D Leaflet geographic mapping with optional Three.js spatial views to keep primary risk dashboards fast on ordinary browsers.',
      },
      {
        step: '02',
        layer: 'Prediction API',
        module: 'Python + FastAPI + Pydantic',
        detail:
          'Validates 20 environmental and rainfall parameters using Pydantic schemas and serves sub-second flood probability predictions.',
        artifacts: ['backend/main.py', 'Pydantic schemas', 'BackgroundTasks'],
        tradeoff:
          'Chose FastAPI for automatic request validation and async background task support when triggering high-risk alerts.',
      },
      {
        step: '03',
        layer: 'Ensemble ML Model',
        module: 'Scikit-learn + XGBoost + Pandas',
        detail:
          'Trained ensemble model (Random Forest + XGBoost) evaluating monsoon intensity, topography, drainage, and 17 additional risk factors.',
        artifacts: ['backend/models/', 'images/feature_importance.png'],
        tradeoff:
          'Used tree-based ensemble models for interpretable feature importance rankings over opaque deep-learning baselines.',
      },
      {
        step: '04',
        layer: 'Automated Alerting',
        module: 'Async Disaster Notifications',
        detail:
          'Automatically dispatches high-risk disaster notifications via background tasks when predicted flood probability crosses critical thresholds.',
        artifacts: ['alert_dashboard.html', 'mobile_app/'],
        tradeoff:
          'Offloaded alert dispatch to FastAPI BackgroundTasks so prediction API responses never block on notification delivery.',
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
    title: 'AgroLink AI — Full Stack AI Agriculture Platform',
    status: 'Completed',
    year: '2025',
    tagline:
      'Direct farmer-to-consumer marketplace with AI price prediction, farmer verification, equipment rental, and multilingual dashboards.',
    problem:
      'Small-scale farmers lose margin to supply-chain intermediaries and lack transparent, localized price forecasting and equipment access.',
    objective:
      'Build a unified full-stack platform connecting farmers directly with consumers while integrating AI-driven price estimates and peer-to-peer equipment rentals.',
    contribution:
      'Built the React + TypeScript web interface, Node.js/Express REST workflows with JWT authentication, MongoDB/Firebase data integration, and the Python/XGBoost price prediction service.',
    architecture:
      'Multi-service architecture: React + TypeScript web client (`web-app`), Express + MongoDB + Firebase Admin API (`backend`), and Python Flask + Scikit-learn/XGBoost inference engine (`ai-engine`).',
    challenges:
      'Coordinating authentication, verification state, and multilingual content cleanly across marketplace listings, equipment rentals, and ML prediction endpoints.',
    tech: ['React.js', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB', 'Firebase', 'Tailwind CSS'],
    github: 'https://github.com/anshu1209ol/AgroLink',
    live: null,
  },
  {
    id: 'floodguard-ai',
    title: 'FloodGuard AI — AI-Powered Flood Prediction System',
    status: 'Completed',
    year: '2025',
    tagline:
      'Ensemble ML flood risk system analyzing 20 environmental and rainfall factors with map-based spatial visualization and automated alerts.',
    problem:
      'Regional flood monitoring often lacks accessible real-time risk probability tools that combine multi-factor rainfall data with spatial impact maps.',
    objective:
      'Develop an ensemble ML prediction API and monitoring dashboard capable of evaluating 20 environmental factors and triggering automated high-risk alerts.',
    contribution:
      'Developed the Python FastAPI prediction service using Scikit-learn and XGBoost, built React monitoring dashboards with Leaflet map visualizations, and wired automated risk alerting.',
    architecture:
      'React + Vite frontend (Leaflet maps, Chart.js gauges) backed by a containerized Python FastAPI service running a Random Forest + XGBoost ensemble model.',
    challenges:
      'Handling 20-feature environmental input validation cleanly while keeping high-risk notification tasks non-blocking during prediction requests.',
    tech: ['React.js', 'Python', 'FastAPI', 'Scikit-learn', 'XGBoost', 'Pandas', 'Tailwind CSS'],
    github: 'https://github.com/anshu1209ol/FloodGuardAi',
    live: null,
  },
  {
    id: 'taskflow-ai',
    title: 'TaskFlow AI — Cloud-Based Smart To-Do List',
    status: 'Completed',
    year: '2025',
    tagline:
      'Cloud-synced task management application with Firebase Firestore real-time persistence and multi-device authentication.',
    problem:
      'Local-only task lists fail to stay synchronized across devices and lack structured user-scoped cloud persistence.',
    objective:
      'Deliver a responsive, component-driven task manager with real-time cloud sync, authentication, and documented system architecture.',
    contribution:
      'Designed and built the React + Tailwind CSS interface, implemented Firebase Authentication and Firestore real-time sync, and authored the formal system architecture and technical design report.',
    architecture:
      'Component-driven React.js SPA connected directly to Firebase Auth and Cloud Firestore for real-time multi-device state synchronization.',
    challenges:
      'Structuring Firestore security rules and real-time listeners so multi-device updates remain consistent without redundant re-renders.',
    tech: ['React.js', 'Firebase', 'Firestore', 'Tailwind CSS'],
    github: 'https://github.com/anshu1209ol',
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
