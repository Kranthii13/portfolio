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
    accent: '#8b5cf6'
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
    accent: '#8b5cf6',
    spark: [72, 76, 79, 81, 83, 84, 85]
  }
]

export const skillCategories = [
  {
    id: 'ai',
    title: 'AI Systems & Data Infrastructure',
    subtitle: 'Retrieval, agentic workflows & petabyte-scale query engines',
    icon: 'fa-solid fa-brain',
    accent: '#3b82f6',
    skills: [
      'RAG Architectures',
      'LangChain Agents',
      'Vector Search & Embeddings',
      'OpenAI APIs',
      'NLP',
      'Trino Query Engine',
      'Apache Iceberg',
      'PostgreSQL',
      'MySQL',
      'Data Modeling'
    ]
  },
  {
    id: 'backend',
    title: 'Backend & Distributed Systems',
    subtitle: 'Async APIs, event-driven queues & fault-tolerant services',
    icon: 'fa-solid fa-server',
    accent: '#8b5cf6',
    skills: [
      'FastAPI',
      'Node.js',
      'Express.js',
      'Microservices Architecture',
      'REST APIs',
      'High-Concurrency Workflows',
      'API Gateway'
    ]
  },
  {
    id: 'frontend',
    title: 'Frontend Architecture & UI Craft',
    subtitle: 'Fluid reactive interfaces, dashboards & design systems',
    icon: 'fa-solid fa-layer-group',
    accent: '#06b6d4',
    skills: [
      'React.js',
      'Next.js',
      'Tailwind CSS',
      'TypeScript',
      'JavaScript (ESNext)',
      'HTML5 & Modern CSS3'
    ]
  },
  {
    id: 'cloud',
    title: 'Languages & Cloud DevOps',
    subtitle: 'Polyglot engineering, containers & automated delivery',
    icon: 'fa-solid fa-terminal',
    accent: '#10b981',
    skills: [
      'Python',
      'TypeScript',
      'JavaScript',
      'Java',
      'C++',
      'Docker',
      'Git & GitHub',
      'CI/CD Pipelines',
      'Vercel',
      'Linux'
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
  { label: 'OpenAI APIs', icon: 'fa-solid fa-wand-magic-sparkles', color: '#8b5cf6' },
  { label: 'Trino', icon: 'fa-solid fa-database', color: '#ec4899' }
]

export const marqueeTechRow2 = [
  { label: 'Apache Iceberg', icon: 'fa-solid fa-cubes', color: '#06b6d4' },
  { label: 'Node.js', icon: 'fa-brands fa-node-js', color: '#22c55e' },
  { label: 'PostgreSQL', icon: 'fa-solid fa-server', color: '#60a5fa' },
  { label: 'Docker', icon: 'fa-brands fa-docker', color: '#0ea5e9' },
  { label: 'WebSockets', icon: 'fa-solid fa-satellite-dish', color: '#f59e0b' },
  { label: 'Vector Search', icon: 'fa-solid fa-circle-nodes', color: '#a855f7' },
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
          'Engineered a high-precision RAG pipeline with LangChain semantic retrieval and vector embeddings to deliver verified, hallucination-free answers.',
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
        accent: '#8b5cf6',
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
    repoUrl: 'https://github.com/Kranthii13/LifeFlow-FE',
    demoUrl: null,
    description:
      'Real-time emergency blood coordination web app connecting hospitals and donors with live geolocation dispatch and inventory telemetry.',
    architecture: 'Microservices Frontend • WebSocket Live Feed • Geolocation Matrix',
    keyFeatures: [
      'Real-time emergency blood request dispatch and donor proximity mapping.',
      'Automated donor response tracking with sub-second WebSocket updates.',
      'Accessible, mobile-optimized hospital dashboard with blood bank inventory tracking.'
    ],
    tech: ['React.js', 'TypeScript', 'Tailwind CSS', 'WebSockets', 'REST APIs'],
    accent: '#f43f5e',
    gradient: 'linear-gradient(135deg, #f43f5e 0%, #fb923c 100%)',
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
    repoUrl: 'https://github.com/Kranthii13/AI-Service',
    demoUrl: null,
    description:
      'Async FastAPI microservice powering semantic vector search, autonomous query-planning agents, and token-budgeted streaming LLM output.',
    architecture: 'FastAPI Microservice • Vector Embeddings Index • OpenAI / LangChain',
    keyFeatures: [
      'Semantic retrieval and vector search pipeline eliminating LLM hallucinations.',
      'Autonomous query planning agents converting natural language questions into structured queries.',
      'Async high-concurrency pipeline with streaming responses and token budgeting.'
    ],
    tech: ['Python', 'FastAPI', 'LangChain', 'OpenAI APIs', 'Vector Embeddings', 'Docker'],
    accent: '#3b82f6',
    gradient: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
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
    repoUrl: 'https://github.com/Kranthii13/Api-Gateway',
    demoUrl: null,
    description:
      'Stateless reverse proxy gateway enforcing JWT auth context injection, dynamic token-bucket rate limiting, and unified telemetry.',
    architecture: 'Reverse Proxy • Token Bucket Rate Limiter • JWT Validation',
    keyFeatures: [
      'Centralized authentication with stateless JWT token verification and user context injection.',
      'Dynamic rate limiting and DDoS protection per client IP/API token.',
      'Unified request routing and telemetry across internal microservice endpoints.'
    ],
    tech: ['Node.js', 'Express.js', 'JWT', 'Reverse Proxy', 'Security Headers'],
    accent: '#6366f1',
    gradient: 'linear-gradient(135deg, #6366f1 0%, #06b6d4 100%)',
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
    repoUrl: 'https://github.com/Kranthii13/User-Service',
    demoUrl: null,
    description:
      'Granular RBAC identity service with salted Bcrypt credentials, refresh token rotation, and strictly validated REST contracts.',
    architecture: 'PostgreSQL Relational Storage • Bcrypt Hashing • RBAC Policies',
    keyFeatures: [
      'Role-based access control (RBAC) with granular permission trees.',
      'Secure password hashing with salted Bcrypt and session refresh rotation.',
      'RESTful identity management APIs with comprehensive validation layers.'
    ],
    tech: ['Node.js', 'Express.js', 'PostgreSQL', 'Bcrypt', 'Docker'],
    accent: '#10b981',
    gradient: 'linear-gradient(135deg, #10b981 0%, #06b6d4 100%)',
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
    repoUrl: 'https://github.com/Kranthii13/Finance-Service',
    demoUrl: null,
    description:
      'Strict double-entry accounting ledger built on ACID transactions, idempotent webhook processing, and immutable audit trails.',
    architecture: 'Double-Entry Accounting • ACID Transactions • Prisma ORM',
    keyFeatures: [
      'Strict double-entry ledger architecture ensuring zero discrepancy in transaction balances.',
      'Idempotent payment webhook consumers preventing duplicate charges.',
      'Audit log trail with immutable historical transaction snapshots.'
    ],
    tech: ['Node.js', 'PostgreSQL', 'Prisma', 'REST API', 'Data Integrity'],
    accent: '#f59e0b',
    gradient: 'linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)',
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
    repoUrl: 'https://github.com/Kranthii13/Finance-pro-dashboard',
    demoUrl: null,
    description:
      'Responsive financial telemetry console with live forecasting curves, burn-rate analytics, filtering, CSV export, and adaptive themes.',
    architecture: 'Reactive SPA • Chart.js Canvas • Modular State Store',
    keyFeatures: [
      'Interactive financial forecasting, burn rate charts, and revenue projections.',
      'Real-time transaction filtering, sorting, and CSV export capabilities.',
      'Adaptive light/dark mode UI with zero layout shift during asynchronous data fetches.'
    ],
    tech: ['React.js', 'Chart.js', 'Tailwind CSS', 'Vite', 'Financial APIs'],
    accent: '#0ea5e9',
    gradient: 'linear-gradient(135deg, #0ea5e9 0%, #3b82f6 100%)',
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
    repoUrl: 'https://github.com/Kranthii13/Communication-Service',
    demoUrl: null,
    description:
      'Multi-channel notification hub combining WebSocket connection pools, email/push dispatch, and exponential-backoff worker queues.',
    architecture: 'Event-Driven Message Bus • WebSocket Hub • Background Workers',
    keyFeatures: [
      'Multi-channel notification engine (HTML email, push alerts, in-app notifications).',
      'Asynchronous task worker handling retries with exponential backoff.',
      'High-throughput WebSocket connection pool with automatic heartbeat and reconnection.'
    ],
    tech: ['Node.js', 'WebSockets', 'Nodemailer', 'Redis/Queues', 'REST API'],
    accent: '#a855f7',
    gradient: 'linear-gradient(135deg, #a855f7 0%, #ec4899 100%)',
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
    repoUrl: 'https://github.com/Kranthii13/data-extraction-service',
    demoUrl: null,
    description:
      'High-throughput ETL service parsing unstructured documents into Pydantic-validated relational records for downstream analytics.',
    architecture: 'High-Throughput ETL • Regex & NLP Parsers • Pandas Processing',
    keyFeatures: [
      'Automated extraction of structured tables and key-value entities from raw unstructured docs.',
      'High-speed batch processing pipeline with validation against strict Pydantic schemas.',
      'Seamless database loading layer supporting PostgreSQL and cloud object stores.'
    ],
    tech: ['Python', 'FastAPI', 'Pandas', 'NLP', 'ETL Pipelines'],
    accent: '#06b6d4',
    gradient: 'linear-gradient(135deg, #06b6d4 0%, #10b981 100%)',
    metrics: ['NLP Parser', 'Pydantic']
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
    accent: '#8b5cf6'
  }
]

export const certifications = [
  { name: 'Google UX Design Professional Certificate', issuer: 'Coursera', icon: 'fa-solid fa-pen-nib', color: '#3b82f6' },
  { name: 'Full Stack Web Development', issuer: 'Udemy', icon: 'fa-solid fa-code', color: '#10b981' },
  { name: 'Python for Data Science and AI', issuer: 'Pixel Quest Solutions', icon: 'fa-brands fa-python', color: '#f59e0b' }
]
