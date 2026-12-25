import { PROJECT_URLS } from '../config/env'

export const recruiterHighlights = [
  {
    icon: 'fa-solid fa-briefcase',
    title: 'Current Role',
    val: 'Software Engineer I @ GrowthAxl',
    sub: 'Full-time • Aug 2024 – Present',
    accent: '#3b82f6'
  },
  {
    icon: 'fa-solid fa-location-dot',
    title: 'Location & Mobility',
    val: 'Hyderabad, India',
    sub: 'Open to Relocation / Remote',
    accent: '#0ea5e9'
  },
  {
    icon: 'fa-solid fa-bolt',
    title: 'Availability',
    val: 'Immediate to 30 Days',
    sub: 'Active for Full Stack & AI Roles',
    accent: '#10b981',
    live: true
  },
  {
    icon: 'fa-solid fa-code-commit',
    title: 'Production Core',
    val: 'FastAPI, LangChain, React, Trino',
    sub: 'Python, TypeScript, Node.js',
    accent: '#f59e0b'
  }
]

export const keyImpactMetrics = [
  {
    metric: '99.9%',
    target: 99.9,
    decimals: 1,
    suffix: '%',
    prefix: '',
    label: 'FastAPI Uptime',
    detail: 'High-concurrency async microservices orchestrating AI workflows & distributed queries.',
    accent: '#3b82f6',
    spark: [92, 95, 96, 98, 99, 99.4, 99.9]
  },
  {
    metric: '< 1.0s',
    target: 1.0,
    decimals: 1,
    suffix: 's',
    prefix: '< ',
    label: 'Lakehouse Query Latency',
    detail: 'Sub-second natural language SQL queries using Trino federation over Apache Iceberg.',
    accent: '#06b6d4',
    spark: [62, 54, 48, 36, 28, 22, 18]
  },
  {
    metric: '30%',
    target: 30,
    decimals: 0,
    suffix: '%',
    prefix: '-',
    label: 'Conflict Reduction',
    detail: 'Engineered automated appointment & notification dispatch algorithms for Telehealth.',
    accent: '#10b981',
    spark: [80, 74, 65, 58, 49, 38, 30]
  },
  {
    metric: '8.5',
    target: 8.5,
    decimals: 1,
    suffix: ' / 10',
    prefix: '',
    label: 'B.Tech CGPA (AI & ML)',
    detail: 'Computer Science specializing in AI & Machine Learning from VNR VJIET.',
    accent: '#0ea5e9',
    spark: [72, 76, 79, 81, 83, 84, 85]
  }
]

export const skillCategories = [
  {
    id: 'ai',
    title: 'AI Engineering',
    subtitle: 'RAG, agents, semantic retrieval, and streaming LLM systems',
    icon: 'fa-solid fa-brain',
    accent: '#3b82f6',
    core: [
      'RAG Architectures',
      'LangChain Agents',
      'Vector Search',
      'Semantic Retrieval & Embeddings',
      'Autonomous Query Planning',
      'Streaming LLM Responses',
      'NLP'
    ],
    integrated: [
      'OpenAI APIs',
      'Token Budgeting & Guardrails',
      'Prompt Grounding'
    ]
  },
  {
    id: 'backend',
    title: 'Backend Engineering',
    subtitle: 'Async APIs, transaction safety, and concurrent Python/Node services',
    icon: 'fa-solid fa-server',
    accent: '#0ea5e9',
    core: [
      'Python',
      'FastAPI',
      'Node.js',
      'Express.js',
      'Async Processing',
      'Database Transaction Management',
      'REST APIs'
    ],
    integrated: [
      'JWT & RBAC Auth',
      'Bcrypt',
      'Prisma ORM',
      'Pydantic'
    ]
  },
  {
    id: 'frontend',
    title: 'Frontend Engineering',
    subtitle: 'Reactive SPAs, type-safe interfaces, and accessible UI craft',
    icon: 'fa-solid fa-layer-group',
    accent: '#06b6d4',
    core: [
      'React.js',
      'Next.js',
      'TypeScript',
      'JavaScript (ESNext)',
      'HTML5 & Modern CSS3'
    ],
    integrated: [
      'Tailwind CSS',
      'Chart.js',
      'Canvas APIs'
    ]
  },
  {
    id: 'data',
    title: 'Data Engineering',
    subtitle: 'Federated lakehouse queries, ETL ingestion, and relational modeling',
    icon: 'fa-solid fa-database',
    accent: '#10b981',
    core: [
      'Trino',
      'Apache Iceberg',
      'Pandas',
      'ETL Pipelines',
      'Distributed Query Federation',
      'PostgreSQL',
      'Data Modeling'
    ],
    integrated: [
      'MySQL',
      'Cloud Object Stores'
    ]
  },
  {
    id: 'systems',
    title: 'System Design',
    subtitle: 'Distributed services, real-time messaging, and reliable integration',
    icon: 'fa-solid fa-diagram-project',
    accent: '#f59e0b',
    core: [
      'Microservices',
      'API Gateway',
      'WebSockets',
      'Event-Driven Architecture',
      'Real-Time Systems',
      'System Integration'
    ],
    integrated: [
      'Docker',
      'Redis / Task Queues',
      'Git & GitHub',
      'CI/CD Pipelines',
      'Linux',
      'Vercel'
    ]
  }
]

export const marqueeTechRow1 = [
  { label: 'React.js', icon: 'fa-brands fa-react', color: '#38bdf8' },
  { label: 'Next.js', icon: 'fa-solid fa-bolt', color: '#a1a1aa' },
  { label: 'TypeScript', icon: 'fa-solid fa-code', color: '#3b82f6' },
  { label: 'Python', icon: 'fa-brands fa-python', color: '#eab308' },
  { label: 'FastAPI', icon: 'fa-solid fa-gauge-high', color: '#10b981' },
  { label: 'LangChain', icon: 'fa-solid fa-link', color: '#22d3ee' },
  { label: 'OpenAI APIs', icon: 'fa-solid fa-wand-magic-sparkles', color: '#0ea5e9' },
  { label: 'Trino', icon: 'fa-solid fa-database', color: '#ec4899' }
]

export const marqueeTechRow2 = [
  { label: 'Apache Iceberg', icon: 'fa-solid fa-cubes', color: '#06b6d4' },
  { label: 'Node.js', icon: 'fa-brands fa-node-js', color: '#22c55e' },
  { label: 'PostgreSQL', icon: 'fa-solid fa-server', color: '#60a5fa' },
  { label: 'Docker', icon: 'fa-brands fa-docker', color: '#0ea5e9' },
  { label: 'WebSockets', icon: 'fa-solid fa-satellite-dish', color: '#f59e0b' },
  { label: 'Vector Search', icon: 'fa-solid fa-circle-nodes', color: '#14b8a6' },
  { label: 'CI/CD', icon: 'fa-solid fa-gears', color: '#f43f5e' },
  { label: 'Linux', icon: 'fa-brands fa-linux', color: '#94a3b8' }
]

export const experiences = [
  {
    role: 'Software Engineer I',
    company: 'GrowthAxl',
    period: '08/2024 – Present',
    location: 'Hyderabad, India',
    summary: 'Shipping AI-native lakehouse analytics, HIPAA-compliant telehealth systems, and real-time operational telemetry.',
    highlights: [
      {
        id: 'dataaxl',
        project: 'DataAxl — AI-Powered Lakehouse Analytics Platform',
        tag: 'AI & Data Platform',
        accent: '#3b82f6',
        metrics: ['< 1.0s SQL', '99.9% Uptime', 'Petabyte Scale'],
        flow: ['Natural Language', 'LangChain RAG', 'Trino Federation', 'Apache Iceberg'],
        points: [
          'Architected an end-to-end AI analytics platform enabling non-technical stakeholders to query petabyte-scale lakehouses using natural language.',
          'Engineered a high-precision RAG pipeline with LangChain semantic retrieval and vector embeddings to deliver grounded, citation-backed answers with reduced hallucination rates.',
          'Integrated Trino query federation with Apache Iceberg tables to achieve sub-second execution speeds over massive lakehouse datasets.',
          'Built high-concurrency FastAPI microservices with 99.9% uptime and reactive Next.js dashboards featuring streaming AI chat.'
        ]
      },
      {
        id: 'telehealth',
        project: 'Telehealth Communication & Consultation Platform',
        tag: 'Full Stack & Security',
        accent: '#10b981',
        metrics: ['HIPAA Ready', '-30% Conflicts', 'E2E Encrypted'],
        flow: ['React Client', 'Node.js API', 'Dispatch Engine', 'PostgreSQL'],
        points: [
          'Engineered a HIPAA-compliant virtual healthcare platform with encrypted communication channels utilizing Node.js, React.js, and PostgreSQL.',
          'Designed an automated scheduling and dispatch engine that lowered booking collisions and calendar deadlocks by 30%.'
        ]
      },
      {
        id: 'ops',
        project: 'Mobile Application Operations & Analytics Dashboard',
        tag: 'Observability UI',
        accent: '#0ea5e9',
        metrics: ['Live Telemetry', 'React.js SPA', 'High-Volume'],
        flow: ['App Events', 'Aggregation API', 'Live Stream', 'Ops Dashboard'],
        points: [
          'Delivered an operational telemetry dashboard in React.js for high-volume consumer apps, giving engineering teams real-time visibility into mission-critical metrics.'
        ]
      }
    ]
  }
]

export const projects = [
  {
    id: 1,
    category: 'web',
    visualType: 'dispatch',
    title: 'LifeFlow-FE — Emergency Blood & Medical Platform',
    shortTitle: 'LifeFlow-FE',
    tag: 'Frontend Platform & Real-Time Dispatch',
    badge: 'Active Project',
    role: 'Lead Frontend Engineer',
    status: 'Active Development',
    year: '2025',
    repoUrl: PROJECT_URLS.lifeflow.repo,
    demoUrl: PROJECT_URLS.lifeflow.demo,
    description:
      'Real-time emergency blood coordination web app connecting hospitals and donors with live geolocation dispatch and inventory telemetry.',
    problem:
      'During urgent blood shortages, hospitals still rely on manual phone chains and static spreadsheets, adding critical minutes before matching donors respond.',
    solution:
      'Built a reactive TypeScript + React dispatch console backed by WebSocket streams that broadcast blood-group requests to nearby eligible donors and update hospital inventory live.',
    architecture: 'Microservices Frontend • WebSocket Live Feed • Geolocation Matrix',
    flow: ['Hospital Alert', 'Geo Matching', 'WS Broadcast', 'Donor Confirm'],
    deliverables: ['Live request dispatch console', 'Donor proximity radius filter', 'Hospital blood-bank inventory grid', 'Mobile-first emergency responder view'],
    outcomes: ['Sub-second dispatch event delivery via persistent WebSockets', 'Clear blood-group scarcity alerts reducing manual lookup steps', 'Accessible high-contrast UI designed for high-stress triage'],
    keyFeatures: [
      'Real-time emergency blood request dispatch and donor proximity mapping.',
      'Automated donor response tracking with sub-second WebSocket updates.',
      'Accessible, mobile-optimized hospital dashboard with blood bank inventory tracking.'
    ],
    tech: ['React.js', 'TypeScript', 'Tailwind CSS', 'WebSockets', 'REST APIs'],
    accent: '#f43f5e',
    gradient: 'linear-gradient(135deg, #be123c 0%, #fb923c 100%)',
    metrics: ['<200ms WS', 'Live Geo']
  },
  {
    id: 2,
    category: 'ai',
    visualType: 'neural',
    title: 'AI-Service — LLM & Autonomous Workflow Engine',
    shortTitle: 'AI-Service',
    tag: 'AI Architecture & LangChain',
    badge: 'Core AI',
    role: 'AI & Backend Engineer',
    status: 'Core Service',
    year: '2025',
    repoUrl: PROJECT_URLS.aiService.repo,
    demoUrl: PROJECT_URLS.aiService.demo,
    description:
      'Async FastAPI microservice powering semantic vector search, autonomous query-planning agents, and token-budgeted streaming LLM output.',
    problem:
      'Naive LLM wrappers hallucinate facts, blow through token budgets, and block HTTP workers under concurrent multi-step agent queries.',
    solution:
      'Engineered an async FastAPI pipeline combining semantic vector retrieval, LangChain query-planning agents, strict output validation, and SSE streaming with per-request token budgeting.',
    architecture: 'FastAPI Microservice • Vector Embeddings Index • OpenAI / LangChain',
    flow: ['User Prompt', 'Vector Lookup', 'Agent Planner', 'Stream Output'],
    deliverables: ['Async FastAPI orchestration layer', 'Embedding ingestion & similarity search', 'Multi-step LangChain query planner', 'Dockerized deployment config'],
    outcomes: ['Non-blocking concurrency with async I/O & streaming chunks', 'Grounded answers linked to retrieved context snippets', 'Predictable LLM spend via hard token budgets & guardrails'],
    keyFeatures: [
      'Semantic retrieval and vector search pipeline reducing unsupported LLM outputs.',
      'Autonomous query planning agents converting natural language questions into structured queries.',
      'Async high-concurrency pipeline with streaming responses and token budgeting.'
    ],
    tech: ['Python', 'FastAPI', 'LangChain', 'OpenAI APIs', 'Vector Embeddings', 'Docker'],
    accent: '#0071e3',
    gradient: 'linear-gradient(135deg, #005bb5 0%, #0e7490 100%)',
    metrics: ['RAG Engine', 'Streaming']
  },
  {
    id: 3,
    category: 'backend',
    visualType: 'gateway',
    title: 'Api-Gateway — Unified Routing & Auth Layer',
    shortTitle: 'Api-Gateway',
    tag: 'Distributed Backend Infrastructure',
    badge: 'Infrastructure',
    role: 'Backend Systems Engineer',
    status: 'Production Pattern',
    year: '2025',
    repoUrl: PROJECT_URLS.apiGateway.repo,
    demoUrl: PROJECT_URLS.apiGateway.demo,
    description:
      'Stateless reverse proxy gateway enforcing JWT auth context injection, dynamic token-bucket rate limiting, and unified telemetry.',
    problem:
      'Duplicating JWT checks, CORS headers, rate limiting, and request logging inside every microservice creates security drift and operational sprawl.',
    solution:
      'Centralized ingress traffic behind a stateless Node.js reverse proxy validating JWT signatures once, injecting verified identity headers downstream, and throttling abusive bursts via token buckets.',
    architecture: 'Reverse Proxy • Token Bucket Rate Limiter • JWT Validation',
    flow: ['Client Req', 'Rate Limiter', 'JWT Verify', 'Service Route'],
    deliverables: ['Stateless JWT verification middleware', 'Per-IP & per-token rate limiting', 'Upstream routing & timeout handling', 'Structured request/latency telemetry'],
    outcomes: ['Single consistent security boundary across all services', 'Reduced boilerplate inside downstream auth/ledger/AI repos', 'Immediate burst protection via configurable token buckets'],
    keyFeatures: [
      'Centralized authentication with stateless JWT token verification and user context injection.',
      'Dynamic rate limiting and DDoS protection per client IP/API token.',
      'Unified request routing and telemetry across internal microservice endpoints.'
    ],
    tech: ['Node.js', 'Express.js', 'JWT', 'Reverse Proxy', 'Security Headers'],
    accent: '#0ea5e9',
    gradient: 'linear-gradient(135deg, #0369a1 0%, #0f766e 100%)',
    metrics: ['Rate Limit', 'Zero-Trust']
  },
  {
    id: 4,
    category: 'backend',
    visualType: 'shield',
    title: 'User-Service & Auth Management',
    shortTitle: 'User-Service',
    tag: 'Identity & Access Architecture',
    badge: 'Microservice',
    role: 'Backend Engineer',
    status: 'Production Pattern',
    year: '2025',
    repoUrl: PROJECT_URLS.userService.repo,
    demoUrl: PROJECT_URLS.userService.demo,
    description:
      'Granular RBAC identity service with salted Bcrypt credentials, refresh token rotation, and strictly validated REST contracts.',
    problem:
      'Flat boolean admin flags and long-lived static JWTs break down quickly as multi-tenant teams require scoped permissions and safe session revocation.',
    solution:
      'Designed a relational PostgreSQL RBAC schema paired with salted Bcrypt password hashing, short-lived access tokens, rotating refresh tokens, and strict schema validation at every endpoint.',
    architecture: 'PostgreSQL Relational Storage • Bcrypt Hashing • RBAC Policies',
    flow: ['Auth Request', 'Bcrypt Check', 'RBAC Policy', 'Token Rotate'],
    deliverables: ['User registration & login API', 'Role & permission assignment tree', 'Refresh token rotation lifecycle', 'Containerized PostgreSQL setup'],
    outcomes: ['Least-privilege access control across roles and resources', 'Mitigated replay risk through rotating refresh tokens', 'Deterministic error contracts across all auth endpoints'],
    keyFeatures: [
      'Role-based access control (RBAC) with granular permission trees.',
      'Secure password hashing with salted Bcrypt and session refresh rotation.',
      'RESTful identity management APIs with comprehensive validation layers.'
    ],
    tech: ['Node.js', 'Express.js', 'PostgreSQL', 'Bcrypt', 'Docker'],
    accent: '#10b981',
    gradient: 'linear-gradient(135deg, #047857 0%, #0e7490 100%)',
    metrics: ['RBAC Tree', 'ACID DB']
  },
  {
    id: 5,
    category: 'backend',
    visualType: 'ledger',
    title: 'Finance-Service & Ledger-Service',
    shortTitle: 'Finance-Service',
    tag: 'Financial Data & Double-Entry Accounting',
    badge: 'FinTech',
    role: 'Backend & Data Engineer',
    status: 'Production Pattern',
    year: '2025',
    repoUrl: PROJECT_URLS.financeService.repo,
    demoUrl: PROJECT_URLS.financeService.demo,
    description:
      'Strict double-entry accounting ledger built on ACID transactions, idempotent webhook processing, and immutable audit trails.',
    problem:
      'Mutable balance columns silently drift under retries, concurrent transfers, and partial failures — making financial reconciliation unreliable.',
    solution:
      'Modeled every movement as paired debit/credit ledger entries committed atomically via PostgreSQL ACID transactions, guarded by idempotency keys and append-only audit snapshots.',
    architecture: 'Double-Entry Accounting • ACID Transactions • Prisma ORM',
    flow: ['Idempotent Key', 'Debit Entry', 'Credit Entry', 'Audit Commit'],
    deliverables: ['Double-entry journal posting engine', 'Idempotent payment webhook consumer', 'Prisma-managed PostgreSQL schema', 'Immutable historical balance snapshots'],
    outcomes: ['Zero-drift accounting invariant (debits always equal credits)', 'Safe webhook retries with duplicate-charge prevention', 'Full auditability for every historical balance change'],
    keyFeatures: [
      'Strict double-entry ledger architecture ensuring zero discrepancy in transaction balances.',
      'Idempotent payment webhook consumers preventing duplicate charges.',
      'Audit log trail with immutable historical transaction snapshots.'
    ],
    tech: ['Node.js', 'PostgreSQL', 'Prisma', 'REST API', 'Data Integrity'],
    accent: '#f59e0b',
    gradient: 'linear-gradient(135deg, #b45309 0%, #be123c 100%)',
    metrics: ['Double-Entry', 'Idempotent']
  },
  {
    id: 6,
    category: 'web',
    visualType: 'chart',
    title: 'Finance-pro-dashboard',
    shortTitle: 'Finance Pro UI',
    tag: 'Analytics & Financial Telemetry',
    badge: 'Dashboard',
    role: 'Frontend Engineer & Designer',
    status: 'Shipped UI',
    year: '2025',
    repoUrl: PROJECT_URLS.financeDashboard.repo,
    demoUrl: PROJECT_URLS.financeDashboard.demo,
    description:
      'Responsive financial telemetry console with live forecasting curves, burn-rate analytics, filtering, CSV export, and adaptive themes.',
    problem:
      'Dense financial spreadsheets bury cash-flow trends, while slow chart re-renders cause distracting layout shifts during live filtering.',
    solution:
      'Built a modular React + Vite SPA using Chart.js canvases with reserved geometry to eliminate CLS, instant client-side filtering/sorting, CSV exports, and adaptive dark/light styling.',
    architecture: 'Reactive SPA • Chart.js Canvas • Modular State Store',
    flow: ['Financial API', 'State Filter', 'Chart Canvas', 'CSV Export'],
    deliverables: ['Burn-rate & revenue forecast charts', 'Faceted transaction table & sorting', 'One-click CSV export pipeline', 'Adaptive dark/light UI system'],
    outcomes: ['Zero cumulative layout shift during async fetches', 'Fast slice-and-dice exploration across transaction periods', 'Clean executive-ready data hierarchy on desktop & mobile'],
    keyFeatures: [
      'Interactive financial forecasting, burn rate charts, and revenue projections.',
      'Real-time transaction filtering, sorting, and CSV export capabilities.',
      'Adaptive light/dark mode UI with zero layout shift during asynchronous data fetches.'
    ],
    tech: ['React.js', 'Chart.js', 'Tailwind CSS', 'Vite', 'Financial APIs'],
    accent: '#0ea5e9',
    gradient: 'linear-gradient(135deg, #0369a1 0%, #1d4ed8 100%)',
    metrics: ['Zero CLS', 'Live Charts']
  },
  {
    id: 7,
    category: 'backend',
    visualType: 'queue',
    title: 'Communication-Service & Task-Service',
    shortTitle: 'Comm-Service',
    tag: 'Event-Driven Messaging & Queues',
    badge: 'Cloud Services',
    role: 'Backend Engineer',
    status: 'Production Pattern',
    year: '2025',
    repoUrl: PROJECT_URLS.communicationService.repo,
    demoUrl: PROJECT_URLS.communicationService.demo,
    description:
      'Multi-channel notification hub combining WebSocket connection pools, email/push dispatch, and exponential-backoff worker queues.',
    problem:
      'Sending emails and push alerts synchronously inside API handlers causes slow response times and drops critical notifications during transient provider outages.',
    solution:
      'Decoupled event producers from delivery via background worker queues with exponential-backoff retries, template-based email dispatch, and heartbeat-managed WebSocket pools.',
    architecture: 'Event-Driven Message Bus • WebSocket Hub • Background Workers',
    flow: ['Domain Event', 'Task Queue', 'Retry Worker', 'Multi-Channel'],
    deliverables: ['HTML email & push dispatch adapters', 'Exponential-backoff retry worker', 'Heartbeat WebSocket connection pool', 'Notification template manager'],
    outcomes: ['Non-blocking API latencies by moving delivery async', 'Graceful recovery across transient SMTP/network blips', 'Consistent multi-channel delivery from one event contract'],
    keyFeatures: [
      'Multi-channel notification engine (HTML email, push alerts, in-app notifications).',
      'Asynchronous task worker handling retries with exponential backoff.',
      'High-throughput WebSocket connection pool with automatic heartbeat and reconnection.'
    ],
    tech: ['Node.js', 'WebSockets', 'Nodemailer', 'Redis/Queues', 'REST API'],
    accent: '#67e8f9',
    gradient: 'linear-gradient(135deg, #0f766e 0%, #0284c7 100%)',
    metrics: ['Retry Queue', 'WS Pool']
  },
  {
    id: 8,
    category: 'ai',
    visualType: 'etl',
    title: 'Data-Extraction-Service',
    shortTitle: 'Data-Extractor',
    tag: 'Automated Ingestion & ETL Pipeline',
    badge: 'Data Platform',
    role: 'Data & Python Engineer',
    status: 'Core Pipeline',
    year: '2025',
    repoUrl: PROJECT_URLS.dataExtraction.repo,
    demoUrl: PROJECT_URLS.dataExtraction.demo,
    description:
      'High-throughput ETL service parsing unstructured documents into Pydantic-validated relational records for downstream analytics.',
    problem:
      'Raw PDFs, reports, and semi-structured files require tedious manual cleanup and frequently introduce malformed rows into analytics warehouses.',
    solution:
      'Built a FastAPI + Pandas extraction engine combining deterministic regex rules with NLP parsers, enforcing strict Pydantic schemas before batch loading into PostgreSQL.',
    architecture: 'High-Throughput ETL • Regex & NLP Parsers • Pandas Processing',
    flow: ['Raw Docs', 'NLP / Regex', 'Pydantic Gate', 'PostgreSQL'],
    deliverables: ['Unstructured document ingestion API', 'Table & key-value NLP extractors', 'Pydantic schema validation gate', 'Batch PostgreSQL loader'],
    outcomes: ['Eliminated manual re-keying of structured table entities', 'Rejected malformed payloads early before warehouse ingest', 'Reusable batch pipeline supporting cloud object stores'],
    keyFeatures: [
      'Automated extraction of structured tables and key-value entities from raw unstructured docs.',
      'High-speed batch processing pipeline with validation against strict Pydantic schemas.',
      'Seamless database loading layer supporting PostgreSQL and cloud object stores.'
    ],
    tech: ['Python', 'FastAPI', 'Pandas', 'NLP', 'ETL Pipelines'],
    accent: '#06b6d4',
    gradient: 'linear-gradient(135deg, #0e7490 0%, #047857 100%)',
    metrics: ['NLP Parser', 'Pydantic']
  },
  {
    id: 9,
    category: 'web',
    visualType: 'neural',
    title: 'FocusFlow — Tasks, Notes & AI Workspace',
    shortTitle: 'FocusFlow',
    tag: 'Productivity Web App & Local-First AI',
    badge: 'Live Build',
    role: 'Full Stack & UI Engineer',
    status: 'Active Development',
    year: '2026',
    repoUrl: PROJECT_URLS.focusflow.repo,
    demoUrl: PROJECT_URLS.focusflow.demo,
    description:
      'Local-first productivity web app combining tasks with recurring schedules, rich-text notes, inbox triage, calendar, and a context-aware AI studio.',
    problem:
      'Switching between separate todo lists, note editors, calendars, and AI chat windows breaks focus and scatters personal and career planning.',
    solution:
      'Built a fast React + Vite workspace with optional LifeFlow microservice sync (Api-Gateway, User, Task, Notes, AI), gliding motion primitives, offline AI fallback, and JSON backup/restore.',
    architecture: 'React SPA • Optional FastAPI Microservices • Local-First Sync',
    flow: ['Capture', 'AI Organize', 'Focus Timer', 'Sync / Export'],
    deliverables: [
      'Recurring tasks with natural quick-add & Kanban board',
      'Freeform rich-text notes with color tools & Markdown export',
      'AI Studio organized across Life, Career, Learning & Goals',
      'Optional User-Service login with guest local-first mode'
    ],
    outcomes: [
      'Zero-friction guest workspace with one-click JSON backup & restore',
      'Context-aware AI turns replies directly into notes or scheduled tasks',
      'Mobile-responsive layout with crisp light/dark themes'
    ],
    keyFeatures: [
      'Tasks cockpit with Daily/Weekdays/Weekly/Monthly recurrence, estimates, and celebration feedback.',
      'Distraction-free rich-text notes with text & highlight colors, checklists, and Markdown export.',
      'Multi-thread AI Studio connecting tasks, notes, and learning guides in one place.'
    ],
    tech: ['React.js', 'Vite', 'FastAPI', 'REST APIs', 'SSE Streaming'],
    accent: '#0071e3',
    gradient: 'linear-gradient(135deg, #0071e3 0%, #0e7490 100%)',
    metrics: ['Local-First', 'AI Studio']
  }
]

export const educations = [
  {
    degree: 'Bachelor of Technology',
    major: 'Computer Science (AI & ML)',
    period: '2021 – 2024',
    institution: 'VNR VJIET, Hyderabad',
    grade: '8.5 / 10',
    score: 85,
    accent: '#3b82f6'
  },
  {
    degree: 'Diploma',
    major: 'Computer Engineering',
    period: '2018 – 2021',
    institution: 'GPT, Hyderabad',
    grade: '8.23 / 10',
    score: 82.3,
    accent: '#0ea5e9'
  }
]

export const certifications = [
  { name: 'Google UX Design Professional Certificate', issuer: 'Coursera', icon: 'fa-solid fa-pen-nib', color: '#3b82f6' },
  { name: 'Full Stack Web Development', issuer: 'Udemy', icon: 'fa-solid fa-code', color: '#10b981' },
  { name: 'Python for Data Science and AI', issuer: 'Pixel Quest Solutions', icon: 'fa-brands fa-python', color: '#f59e0b' }
]
