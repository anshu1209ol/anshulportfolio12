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
  available: true,
  fileName: 'Anshul_Sikarwar_Resume_ATS.pdf',
  pdfUrl: '/resume/Anshul_Sikarwar_Resume_ATS.pdf',
  lastUpdated: '2026',
  note:
    'Verified résumé PDF available for in-browser viewing or direct download.',
};

export const WORKBENCH_SYSTEMS = [
  {
    id: 'agrolink-ai',
    title: 'AgroLink AI',
    status: 'Full-Stack + AI Demo',
    accent: '#22c55e',
    summary:
      'Multi-tier farmer-to-consumer platform connecting React/TypeScript web and Expo mobile clients through an Express API to Supabase, Firebase, and a Python Flask price-suggestion service.',
    repo: 'https://github.com/anshu1209ol/AgroLink',
    liveProbeEnabled: false,
    edges: [
      { from: '01', to: '03', label: 'REST / JWT' },
      { from: '02', to: '03', label: 'Mobile API' },
      { from: '03', to: '04', label: 'HTTP Proxy' },
      { from: '03', to: '05', label: 'SQL Queries' },
      { from: '03', to: '06', label: 'Admin SDK' },
    ],
    nodes: [
      {
        step: '01',
        x: 16,
        y: 26,
        layer: 'Web Dashboard',
        module: 'React 19 + TypeScript + Vite',
        detail:
          'Admin and retailer dashboard (`web-app`) for inventory tracking, farmer verification workflows, and demand visibility.',
        artifacts: ['web-app/src/', 'vite.config.ts', 'tsconfig.json'],
        tradeoff:
          'Adopted TypeScript in the web dashboard to keep marketplace, verification, and rental payload shapes consistent.',
      },
      {
        step: '02',
        x: 16,
        y: 74,
        layer: 'Mobile Client',
        module: 'React Native + Expo',
        detail:
          'Cross-platform mobile client (`mobile-app`) for farmers and consumers featuring produce listings, local market discovery, and equipment sharing.',
        artifacts: ['mobile-app/App.js', 'mobile-app/src/', 'eas.json'],
        tradeoff:
          'Shared backend APIs across web and mobile rather than duplicating business logic in client apps.',
      },
      {
        step: '03',
        x: 50,
        y: 50,
        layer: 'Core Backend & Auth',
        module: 'Node.js + Express 5 + JWT',
        detail:
          'Central orchestration server (`backend/server.js`) handling `/api/farmers/verify`, `/api/ai/price-suggest`, `/api/ai/recommendations`, and `/api/orders/notify`.',
        artifacts: ['backend/server.js', 'jsonwebtoken', 'multer'],
        tradeoff:
          'Separated transactional marketplace APIs in Node/Express from Python ML inference so each service scales independently.',
      },
      {
        step: '04',
        x: 84,
        y: 20,
        layer: 'Price Suggestion Engine',
        module: 'Python + Flask',
        detail:
          'Microservice (`ai-engine/app.py`) serving `/api/ai/price-suggestion` and `/api/ai/recommendations` for produce rate guidance.',
        artifacts: ['ai-engine/app.py', 'ai-engine/requirements.txt', 'farmer_products_500.csv'],
        tradeoff:
          'Currently runs deterministic/mock market-rate estimation in `app.py` while `training/` holds ML training dependencies.',
      },
      {
        step: '05',
        x: 84,
        y: 52,
        layer: 'Primary Database',
        module: 'Supabase PostgreSQL',
        detail:
          'Active relational datastore queried by `backend/server.js` (`supabase.from("profiles")`) for verified farmer records and marketplace data.',
        artifacts: ['supabase_schema.sql', '@supabase/supabase-js'],
        tradeoff:
          'Uses Supabase Postgres as the active datastore; `mongoose` and `sqlite3` in package.json are inactive dependencies.',
      },
      {
        step: '06',
        x: 84,
        y: 84,
        layer: 'Auth & Cloud Fallback',
        module: 'Firebase Admin + Firestore',
        detail:
          'Initializes `firebase-admin` when `serviceAccountKey.json` is present and defines Firestore/Storage security rules.',
        artifacts: ['firebase.json', 'firestore.rules', 'storage.rules'],
        tradeoff:
          'Provides cloud sync and mobile auth fallback alongside relational Supabase tables.',
      },
    ],
  },
  {
    id: 'floodguard-ai',
    title: 'FloodGuard AI',
    status: 'Research / Demo',
    accent: '#38bdf8',
    summary:
      'ML-based flood risk prediction prototype analyzing 20 environmental and rainfall factors via a FastAPI + Scikit-learn/XGBoost backend, React/Leaflet dashboards, and Expo mobile client.',
    repo: 'https://github.com/anshu1209ol/FloodGuardAi',
    liveProbeEnabled: false,
    edges: [
      { from: '01', to: '03', label: '20 Factors' },
      { from: '02', to: '03', label: 'POST /predict' },
      { from: '03', to: '04', label: 'Scale + Infer' },
      { from: '03', to: '05', label: 'High Risk >0.7' },
      { from: '03', to: '06', label: 'Risk Feed' },
    ],
    nodes: [
      {
        step: '01',
        x: 16,
        y: 26,
        layer: 'Environmental Inputs',
        module: '20-Factor Pydantic Schema',
        detail:
          'Captures MonsoonIntensity, TopographyDrainage, RiverManagement, Deforestation, Urbanization, and 15 additional environmental metrics.',
        artifacts: ['FloodFeatures (main.py)', 'images/feature_importance.png'],
        tradeoff:
          'Strict Pydantic float validation ensures malformed sensor or manual inputs are rejected before model inference.',
      },
      {
        step: '02',
        x: 16,
        y: 74,
        layer: 'Monitoring Dashboard',
        module: 'React + Leaflet + Three.js',
        detail:
          'Interactive monitoring UI featuring Leaflet spatial maps, Chart.js risk gauges, i18next localization, and a Three.js spatial view (`3d_website/`).',
        artifacts: ['frontend/src/', 'react-leaflet', '3d_website/'],
        tradeoff:
          'Kept primary prediction controls in a 2D React/Leaflet dashboard while isolating Three.js spatial views.',
      },
      {
        step: '03',
        x: 50,
        y: 48,
        layer: 'Prediction API',
        module: 'Python + FastAPI',
        detail:
          'Serves `/predict` with optional `X-API-Key` security, computes severity (`Low <0.4`, `Moderate 0.4–0.7`, `High >0.7`), and queues alerts.',
        artifacts: ['backend/main.py', 'verify_api_key()', 'BackgroundTasks'],
        tradeoff:
          'Chose FastAPI for strict schema validation and async background tasks without blocking HTTP responses.',
      },
      {
        step: '04',
        x: 84,
        y: 22,
        layer: 'Ensemble ML Pipeline',
        module: 'Scikit-learn + XGBoost + Joblib',
        detail:
          'Loads `flood_model.pkl` and `scaler.pkl` on startup to scale the 20 features and compute flood probability.',
        artifacts: ['models/flood_model.pkl', 'models/scaler.pkl', 'Dockerfile'],
        tradeoff:
          'Uses a pre-trained pickled ensemble + scaler rather than live satellite/weather feeds in this demonstration build.',
      },
      {
        step: '05',
        x: 84,
        y: 74,
        layer: 'Alert Dispatch Stub',
        module: 'FastAPI BackgroundTasks',
        detail:
          'Triggers `send_email_alert()` asynchronously when severity reaches High; currently logs simulated email alerts unless SMTP credentials are set.',
        artifacts: ['send_email_alert()', 'alert_dashboard.html'],
        tradeoff:
          'Demonstrates async alert triggering cleanly without hardcoding live SMTP credentials.',
      },
      {
        step: '06',
        x: 50,
        y: 84,
        layer: 'Mobile Companion',
        module: 'React Native + Expo',
        detail:
          'Mobile interface (`mobile_app/`) with Home, Map, Report, and Emergency screens for on-the-go risk monitoring.',
        artifacts: ['mobile_app/src/screens/', 'BackgroundTask.js'],
        tradeoff:
          'Designed as a companion demonstration client consuming the FastAPI endpoints.',
      },
    ],
  },
  {
    id: 'ansul-exe-platform',
    title: 'Ansul.exe Portfolio Platform',
    status: 'Live Architecture',
    accent: '#ffb000',
    summary:
      'Interactive Three.js + GSAP exhibition frontend paired with a hardened Fastify 5 + MongoDB serverless API.',
    repo: 'https://github.com/anshu1209ol/anshulportfolio12',
    liveProbeEnabled: true,
    edges: [
      { from: '01', to: '02', label: 'Typed Actions' },
      { from: '02', to: '03', label: 'JSON + Timeout' },
      { from: '03', to: '04', label: 'Cached Pool' },
    ],
    nodes: [
      {
        step: '01',
        x: 14,
        y: 50,
        layer: 'Exhibition Client',
        module: 'React 19 + Three.js + GSAP',
        detail:
          'WebGL shader opening, GSAP ScrollTrigger storytelling stages, spatial workbench, and command palette (`⌘K`).',
        artifacts: ['HeroCanvas.jsx', 'SpatialWorkbench.jsx', 'ProjectExhibition.jsx'],
        tradeoff:
          'Lazy-loads the Three.js scene and adapts rendering for reduced-motion and mobile devices.',
      },
      {
        step: '02',
        x: 38,
        y: 50,
        layer: 'API & Guard Layer',
        module: 'Centralized Fetch + Honeypot',
        detail:
          'Timeout-guarded `api.js` client paired with client/server validation, honeypot field, and per-IP rate limiting.',
        artifacts: ['src/lib/api.js', 'POST /api/contact', 'Rate Limiter'],
        tradeoff:
          'In-memory rate limiting resets on cold serverless starts, keeping zero external Redis overhead.',
      },
      {
        step: '03',
        x: 62,
        y: 50,
        layer: 'Serverless Runtime',
        module: 'Fastify 5 on Vercel Node',
        detail:
          'Idempotent `initApp()` serverless handler with comma-separated `FRONTEND_URL` CORS and safe `503` fallback when `MONGO_URI` is unset.',
        artifacts: ['backend/server.js', 'backend/vercel.json', '@fastify/cors'],
        tradeoff:
          'Fails safely without hardcoded credentials or `process.exit(1)` crashes.',
      },
      {
        step: '04',
        x: 86,
        y: 50,
        layer: 'Database Persistence',
        module: 'Mongoose 9 + MongoDB',
        detail:
          'Caches active connection promise across warm invocations to serve `Certificate` and `Message` collections.',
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
    slug: 'agrolink-ai',
    workbenchId: 'agrolink-ai',
    category: 'Full-Stack',
    accent: '#22c55e',
    title: 'AgroLink AI — Multi-Tier Agriculture Platform',
    status: 'Prototype / Demo',
    year: '2025',
    tagline:
      'Farmer-to-consumer platform with React + TypeScript web dashboard, Expo mobile app, Express + Supabase/Firebase backend, and Flask price-suggestion service.',
    whyCreated:
      'Explore how direct-to-buyer marketplaces, farmer identity verification, and regional rate guidance can reduce friction in agricultural supply chains.',
    intendedUsers: 'Small-scale farmers, regional produce retailers, and agricultural equipment owners.',
    problem:
      'Small-scale farmers lose margin to supply-chain intermediaries and lack transparent price guidance and shared equipment access.',
    objective:
      'Connect farmers directly with buyers and retailers while integrating verification workflows and price-suggestion endpoints.',
    contribution:
      'Built the React + TypeScript web dashboard, React Native Expo app, Express API with Supabase PostgreSQL & Firebase Admin integration, and the Python Flask price service.',
    architecture:
      'Monorepo with `web-app` (React + TypeScript), `mobile-app` (Expo), `backend` (Node/Express + Supabase + Firebase Admin), and `ai-engine` (Python Flask).',
    decisions:
      'Separated relational Supabase queries (`profiles`) and Express API routes from the Python Flask microservice so each service can evolve independently.',
    challenges:
      'Coordinating relational Supabase schemas alongside Firebase cloud configuration and a separate Python microservice.',
    futureImprovements: [
      'Connect live regional mandi APIs to replace static `MARKET_RATES` estimation in `ai-engine/app.py`.',
      'Complete end-to-end automated integration tests across web, mobile, and Express.',
    ],
    screenshot: null,
    tech: ['React.js', 'TypeScript', 'React Native (Expo)', 'Node.js', 'Express.js', 'Supabase', 'Firebase', 'Python (Flask)'],
    github: 'https://github.com/anshu1209ol/AgroLink',
    live: null,
  },
  {
    id: 'floodguard-ai',
    slug: 'floodguard-ai',
    workbenchId: 'floodguard-ai',
    category: 'AI & ML',
    accent: '#38bdf8',
    title: 'FloodGuard AI — Flood Risk Prediction System',
    status: 'Research / Demo',
    year: '2025',
    tagline:
      'Research/demonstration flood prediction system analyzing 20 environmental factors via FastAPI + Scikit-learn/XGBoost with Leaflet spatial maps and alert stubs.',
    whyCreated:
      'Investigate how multi-factor environmental datasets can be paired with fast web APIs and spatial map visualizations for early risk awareness.',
    intendedUsers: 'Disaster preparedness researchers, local monitoring teams, and academic reviewers.',
    problem:
      'Regional flood monitoring requires accessible risk probability estimation tools that combine multi-factor inputs with spatial map visualization.',
    objective:
      'Build a 20-feature ensemble ML prediction API and interactive React/Leaflet monitoring dashboard with async high-risk alert triggering.',
    contribution:
      'Implemented the FastAPI prediction service (`flood_model.pkl` + `scaler.pkl`), Pydantic 20-feature validation, React + Leaflet + Chart.js dashboard, and Expo mobile prototype.',
    architecture:
      'React + Vite frontend (Leaflet, Chart.js, Three.js) communicating with a Python FastAPI backend (`backend/main.py`) and BackgroundTasks email alert stub.',
    decisions:
      'Used Pydantic `FloodFeatures` schema validation and FastAPI `BackgroundTasks` so high-risk alert dispatch never blocks prediction responses.',
    challenges:
      'Validating 20 environmental inputs cleanly and keeping high-risk alert dispatch asynchronous.',
    futureImprovements: [
      'Integrate live meteorological APIs (e.g., OpenWeather) with automated feature mapping.',
      'Configure production SMTP/webhook delivery outside local demonstration stubs.',
    ],
    screenshot: '/projects/floodguard-feature-importance.png',
    tech: ['React.js', 'Python', 'FastAPI', 'Scikit-learn', 'XGBoost', 'Leaflet', 'Three.js'],
    github: 'https://github.com/anshu1209ol/FloodGuardAi',
    live: null,
  },
  {
    id: 'taskflow-ai',
    slug: 'taskflow-ai',
    workbenchId: null,
    category: 'Cloud App',
    accent: '#a78bfa',
    title: 'TaskFlow — Cloud-Based Task Manager',
    status: 'Verification Pending',
    year: '2025',
    tagline:
      'Cloud-synced task management application listed on résumé (public repository verification pending).',
    whyCreated:
      'Build a lightweight multi-device task organizer backed by real-time cloud synchronization.',
    intendedUsers: 'Students and individual developers organizing daily tasks across desktop and mobile.',
    problem:
      'Local-only task lists fail to stay synchronized across devices without user-scoped cloud persistence.',
    objective:
      'Provide a responsive React + Tailwind CSS task interface backed by Firebase Authentication and Cloud Firestore.',
    contribution:
      'Listed on résumé as designed and built with React.js, Firebase Firestore, and Tailwind CSS alongside a system design report; public source repository is pending upload/verification.',
    architecture:
      'React.js SPA with Firebase Authentication and Cloud Firestore (source code verification pending).',
    decisions:
      'Focused on real-time Firestore listeners and user-scoped security rules.',
    challenges:
      'Public repository not yet published on GitHub (`anshu1209ol`), so implementation details are pending code verification.',
    futureImprovements: [
      'Publish source code repository and system design documentation for public inspection.',
    ],
    screenshot: null,
    tech: ['React.js', 'Firebase', 'Tailwind CSS'],
    github: null,
    live: null,
  },
  {
    id: 'ansul-exe',
    slug: 'ansul-exe',
    workbenchId: 'ansul-exe-platform',
    category: 'Full-Stack',
    accent: '#e86a42',
    title: 'Ansul.exe Portfolio & API',
    status: 'Completed',
    year: '2026',
    tagline: 'Multi-page interactive React + Three.js platform backed by a hardened Fastify + MongoDB serverless API.',
    whyCreated:
      'Create an expressive personal engineering platform that demonstrates real full-stack, 3D, and architectural craft.',
    intendedUsers: 'Engineering recruiters, technical collaborators, and freelance clients.',
    problem:
      'Standard developer portfolios often rely on static mocks, expose hardcoded fallback URIs, or hide broken contact and document flows.',
    objective:
      'Build an original, fast, database-backed personal platform with honest API states, hardened validation, and interactive architecture exploration.',
    contribution:
      'Designed and implemented the multi-page React + Vite + Three.js frontend, refactored the Fastify serverless backend, removed unsafe DB fallbacks, and added rate-limited contact persistence.',
    architecture:
      'React 19 SPA with React Router communicating via a centralized fetch client to Fastify 5 serverless endpoints backed by Mongoose and MongoDB.',
    decisions:
      'Lazy-loaded Three.js and React Flow chunks per route so initial page loads stay fast while delivering rich interactive pages.',
    challenges:
      'Handling Vercel serverless cold starts and connection reuse without leaking credentials or crashing when environment variables are absent.',
    futureImprovements: [
      'Connect staging and production MongoDB Atlas snapshots with automated CI verification.',
    ],
    screenshot: null,
    tech: ['React', 'React Router', 'Three.js', 'Fastify', 'MongoDB', 'Mongoose', 'Vercel'],
    github: 'https://github.com/anshu1209ol/anshulportfolio12',
    live: 'https://www.anshulsingh.me/',
  },
];

export const EXPERIMENTS = [
  {
    id: 'password-entropy',
    title: 'Local Password Strength & Entropy Analysis',
    stage: 'Verified Tool',
    demoKey: 'password',
    objective:
      'Evaluate password resilience locally in the browser using character-pool entropy and predictable-pattern detection without transmitting input.',
    approach:
      'Calculates Shannon-style pool bit-entropy across character classes and flags repeated characters or common keyboard/numeric sequences.',
    findings:
      'Length above 12 characters combined with mixed symbol classes provides stronger entropy gains than short complex strings.',
    limitations:
      'Client-side heuristic check only; does not query external breached-password databases (e.g., HaveIBeenPwned) to preserve zero network transmission.',
    repo: 'https://github.com/anshu1209ol/Password-Strength-Analyzer',
  },
  {
    id: 'flood-threshold-sim',
    title: '20-Factor Flood Risk Threshold Research',
    stage: 'Research Prototype',
    demoKey: 'flood',
    objective:
      'Study how rainfall intensity, drainage quality, deforestation, and urbanization shift ensemble flood probability across severity bands.',
    approach:
      'Mirrors the `FloodFeatures` input schema and `calculate_severity()` thresholds (<0.40 Low, 0.40–0.70 Moderate, >0.70 High) from `FloodGuardAi`.',
    findings:
      'Combining monsoon intensity with drainage degradation rapidly pushes probability past the 0.70 alert threshold.',
    limitations:
      'Interactive browser widget is an illustrative weighted simulation rather than live inference against the 335 MB pickled `flood_model.pkl` artifact.',
    repo: 'https://github.com/anshu1209ol/FloodGuardAi',
  },
];

export const ABOUT_STORY = {
  intro:
    "I'm Ansul, a Full Stack Web Developer based in Gwalior, Madhya Pradesh, currently pursuing a B.Tech in Information Technology at Amity University, Gwalior (2024–2028).",
  interests:
    'I enjoy building complete software systems — from responsive React and TypeScript interfaces down to REST APIs, database schemas, and applied machine-learning services.',
  experienceNote:
    'In 2025, I handled Operations & Website Management at Arunya NGO, managing content updates, hosting, domain uptime, and responsive improvements while coordinating with faculty and volunteer teams.',
  learning:
    'Right now, I am strengthening Data Structures & Algorithms, TypeScript, Next.js, and production backend reliability.',
  aspirations:
    'My goal is to work on impactful full-stack and AI-integrated products where thoughtful interface design meets dependable engineering.',
};

export const JOURNAL_ENTRIES = [
  {
    slug: 'serverless-mongodb-hardening-fastify',
    title: 'Hardening Serverless MongoDB Connectivity in Fastify',
    category: 'Backend Architecture',
    date: '2026',
    readTime: '3 min read',
    summary:
      'Replacing hardcoded localhost fallbacks and process.exit() calls with cached connection promises and safe 503 degradation.',
    body: [
      'In serverless runtimes like Vercel Node, calling process.exit(1) when a database connection fails crashes the entire invocation rather than returning a structured HTTP error.',
      'By caching a single connectionPromise on mongoose.connect() and checking mongoose.connection.readyState === 1, concurrent cold-start requests share the same handshake while missing MONGO_URI configurations degrade safely to HTTP 503.',
      'On the contact endpoint, combining client-side constraints with server-side length/email validation, a honeypot field, and per-IP window rate limiting prevents noisy automated submissions without adding external cache dependencies.',
    ],
  },
  {
    slug: 'agrolink-multi-tier-architecture',
    title: 'Separating Marketplace APIs and Python Inference in AgroLink AI',
    category: 'System Design',
    date: '2025',
    readTime: '3 min read',
    summary:
      'Structuring React/TypeScript, Expo mobile, Node/Express, Supabase, and Flask into clear service boundaries.',
    body: [
      'AgroLink AI spans four distinct folders: a Vite + React + TypeScript web dashboard, an Expo mobile client, an Express API server, and a Python Flask price-suggestion service.',
      'Keeping transactional farmer verification and listing queries in Express + Supabase PostgreSQL while isolating rate estimation behind a lightweight Flask endpoint allows each runtime to use its native ecosystem cleanly.',
    ],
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
    title: 'Latest Innovations in IT Field — AI-Driven Cyber Security PPT',
    issuer: 'Amity School of Engineering and Technology, Amity University MP',
    description:
      'Presented PPT titled "Securing the future with AI driven cyber security" at Amity University Madhya Pradesh, Gwalior.',
    pdfUrl: '/certificates/Certificate inovation .pdf',
    date: '27 Sep 2024',
    featured: true,
  },
  {
    title: 'HACKSAGON 2026 — Ideation Phase',
    issuer: 'ABV-IIITM IEEE Student Branch & IEEE MP Section',
    description:
      'Certificate of Participation in the Ideation Phase of HACKSAGON 2026.',
    pdfUrl: '/certificates/f787c04f-7d83-4fbb-9b4f-21b4c329f798.pdf',
    date: '2026',
    featured: true,
  },
  {
    title: 'Code Slayer 2k25',
    issuer: 'National Institute of Technology (NIT), Delhi (Unstop)',
    description:
      'Certificate of Participation in Code Slayer 2k25 organised by NIT Delhi.',
    pdfUrl: '/certificates/393d1059-7fb9-4bb4-bdbd-64b8d1925d9f.pdf',
    date: '2025',
    featured: true,
  },
  {
    title: 'Build With Gemini — Prototype & Demo Video Submission',
    issuer: 'Cluster Innovation Centre, University of Delhi (Unstop)',
    description:
      'Certificate of Participation in Prototype and Demo video submission of Build With Gemini.',
    pdfUrl: '/certificates/62e905a6-5479-43e5-b6d2-4fccd2211654.pdf',
    date: 'Unstop Verified',
    featured: false,
  },
  {
    title: 'Ideathon 1.0 — From Idea to Prototype',
    issuer: 'Lloyd Institute of Engineering and Technology (Unstop)',
    description:
      'Certificate of Participation in Ideathon 1.0 – From Idea to Prototype.',
    pdfUrl: '/certificates/92e1f762-b8c4-48ff-a68b-e5ec21d3a7f5.pdf',
    date: 'Unstop Verified',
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
