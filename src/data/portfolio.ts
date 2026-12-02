export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  current?: boolean;
  summary: string;
  highlights: string[];
  stack: string[];
}

export type ProjectCategory = 'All' | 'FinTech & Enterprise' | 'Webstore & E-Commerce' | 'Health & Mobile';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  year: string;
  description: string;
  architectureHighlights: string[];
  stack: string[];
  githubUrl?: string;
  extraLinks?: { label: string; url: string }[];
  featured?: boolean;
}

export interface ServiceItem {
  id: string;
  num: string;
  title: string;
  description: string;
  tags: string[];
}

export interface EstimatorModule {
  id: string;
  label: string;
  description: string;
  days: number;
  complexity: number;
}

export interface OpenSourcePackage {
  name: string;
  tagline: string;
  description: string;
  installCmd: string;
  language: string;
  githubUrl: string;
  highlights: string[];
}

export interface SkillGroup {
  title: string;
  subtitle: string;
  iconName: 'server' | 'layout' | 'database' | 'cloud' | 'shield';
  skills: string[];
}

export interface OrbitTech {
  name: string;
  iconClass: string;
  angle: string;
}

export const PROFILE = {
  name: 'Sathish Kumar K',
  initials: 'KSK',
  headlineRole: 'Senior Chief Manager · FinTech & Full-Stack Architect',
  heroLine1: 'I architect scalable',
  heroHighlight: 'FinTech & Web Systems',
  heroSubtitle:
    'Senior software engineering leader with 8+ years of experience designing modular NestJS & Node.js microservices, high-throughput PostgreSQL & Redis backends, AWS infrastructure, and modern React & Angular webstores.',
  location: 'Chennai, 600090, India',
  phone: '(+91) 9597042107',
  email: 'sathishkumarksk007@gmail.com',
  linkedin: 'https://www.linkedin.com/in/sathish-kumar-ksk',
  github: 'https://github.com/sathish-programmer',
  portfolioUrl: 'https://sathish-programmer.github.io/portfolio/',
  resumeUrl: './Sathish_Kumar_K_Resume.pdf',
  /** Drop a square photo in /public (e.g. avatar.jpg) and set './avatar.jpg' to use it everywhere. */
  photoUrl: '',
  missionQuote:
    'To transform complex financial and product ideas into resilient, lightning-fast digital platforms with clean, scalable architecture.',
  education: {
    degree: 'Bachelor of Engineering in Computer Science',
    institution: 'SKP Engineering College, Tiruvannamalai',
    period: '2014 – 2018',
  },
  certifications: [
    {
      title: 'Core Java & J2EE',
      detail: '4 Months Intensive Certification Training',
      issuer: 'Enterprise Java Track',
    },
    {
      title: 'Oracle Database',
      detail: '3 Months Intensive Certification Training',
      issuer: 'Relational SQL & Schema Architecture',
    },
  ],
};

export const ORBIT_TECHS: OrbitTech[] = [
  { name: 'Node.js', iconClass: 'devicon-nodejs-plain colored', angle: '-155deg' },
  { name: 'NestJS', iconClass: 'devicon-nestjs-original colored', angle: '-125deg' },
  { name: 'TypeScript', iconClass: 'devicon-typescript-plain colored', angle: '-55deg' },
  { name: 'React', iconClass: 'devicon-react-original colored', angle: '-25deg' },
  { name: 'Angular', iconClass: 'devicon-angularjs-plain colored', angle: '22deg' },
  { name: 'PostgreSQL', iconClass: 'devicon-postgresql-plain colored', angle: '55deg' },
  { name: 'AWS', iconClass: 'devicon-amazonwebservices-plain-wordmark colored', angle: '125deg' },
  { name: 'Docker', iconClass: 'devicon-docker-plain colored', angle: '155deg' },
];

export const HERO_CHECKS = [
  '8+ Years FinTech & Full-Stack',
  'NestJS, Node.js & PostgreSQL',
  'Modern Webstores & React/Angular',
  'AWS, Redis, Docker & Kubernetes',
];

export const HERO_METRICS = [
  { value: '8+', label: 'Years Experience', detail: 'FinTech & Enterprise' },
  { value: '18+', label: 'Public Repos', detail: 'Active on GitHub' },
  { value: '3+', label: 'npm Packages', detail: 'Published Open Source' },
  { value: '6+', label: 'Core Domains', detail: 'Finance, E-Com & Health' },
];

export const TRUST_PILLARS = [
  {
    title: 'Direct Communication',
    description: 'Clear technical alignment from executive stakeholders to engineering squads.',
  },
  {
    title: '100% Production Ownership',
    description: 'Clean, maintainable codebases designed for long-term team velocity.',
  },
  {
    title: 'Agile & Fast Delivery',
    description: 'Iterative architecture milestones backed by automated Cypress & CI/CD pipelines.',
  },
  {
    title: 'Mentorship & Leadership',
    description: 'Guiding junior developers, code reviews, and cross-functional system design.',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'fintech-backend',
    num: '01',
    title: 'FinTech Backend & Microservices',
    description:
      'High-security, modular API architectures powered by Node.js, NestJS, PostgreSQL query tuning, and Redis caching & queuing.',
    tags: ['NestJS', 'Node.js', 'PostgreSQL', 'Redis'],
  },
  {
    id: 'webstore-ecom',
    num: '02',
    title: 'Modern E-Commerce & Webstores',
    description:
      'Complete multi-tier webstore platforms—responsive React storefronts, inventory & order APIs, payment hooks, and admin dashboards.',
    tags: ['React.js', 'Express.js', 'Admin Portal', 'JWT Auth'],
  },
  {
    id: 'fullstack-apps',
    num: '03',
    title: 'Full-Stack Enterprise Web Apps',
    description:
      'End-to-end single-page applications built with TypeScript, Angular, React, and Redux with automated Cypress E2E reliability.',
    tags: ['React', 'Angular', 'TypeScript', 'Cypress'],
  },
  {
    id: 'cloud-devops',
    num: '04',
    title: 'AWS Cloud, Queuing & CI/CD',
    description:
      'Scalable, cost-effective cloud deployments using AWS, Docker, Kubernetes, RabbitMQ, SQS, and Azure DevOps pipelines.',
    tags: ['AWS', 'Docker', 'Kubernetes', 'Azure DevOps'],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'cholamandalam',
    company: 'Cholamandalam Investment and Finance Company Limited',
    role: 'Senior Chief Manager',
    period: 'Aug 2024 – Present',
    location: 'Chennai, India',
    current: true,
    summary:
      'Leading backend engineering and system architecture for enterprise-grade financial applications at scale.',
    highlights: [
      'Leading backend development and modular microservice architecture for enterprise financial platforms.',
      'Building secure, high-throughput APIs using Node.js and NestJS.',
      'Optimizing PostgreSQL schemas, indexing strategies, and complex transactional queries.',
      'Implementing distributed caching and asynchronous job queuing with Redis.',
      'Ensuring AWS cloud infrastructure is scalable, secure, and cost-effective.',
      'Mentoring junior developers and leading cross-functional technical discussions.',
    ],
    stack: ['Node.js', 'NestJS', 'TypeScript', 'PostgreSQL', 'Redis', 'AWS', 'Docker', 'Kubernetes'],
  },
  {
    id: 'finforz-senior',
    company: 'Finforz Technologies',
    role: 'Senior Software Developer',
    period: 'Jan 2024 – Aug 2024',
    location: 'Chennai, India',
    summary:
      'Delivered full-stack fintech web platforms and cross-platform hybrid mobile experiences with end-to-end test automation.',
    highlights: [
      'Full-stack development using Angular, React.js, Node.js, and AWS.',
      'Built hybrid mobile apps with the Ionic Framework.',
      'Implemented Redux for predictable global state management.',
      'Wrote automated unit and integration tests with Cypress.',
    ],
    stack: ['Angular', 'React.js', 'Node.js', 'AWS', 'Ionic', 'Redux', 'Cypress'],
  },
  {
    id: 'finforz-dev',
    company: 'Finforz Technologies',
    role: 'Software Developer',
    period: 'Jan 2023 – Dec 2023',
    location: 'Chennai, India',
    summary:
      'Built containerized microservices and automated CI/CD release workflows for financial products.',
    highlights: [
      'Developed microservices using Node.js and MongoDB.',
      'Built responsive front-end applications with Angular and React.js.',
      'Used Azure DevOps for automated CI/CD pipelines.',
    ],
    stack: ['Node.js', 'MongoDB', 'Angular', 'React.js', 'RxJS', 'Azure DevOps', 'Material UI'],
  },
  {
    id: 'imperium',
    company: 'Imperium Software Technologies',
    role: 'Software Engineer',
    period: 'Nov 2021 – Dec 2022',
    location: 'Bengaluru, India',
    summary:
      'Designed single-page web applications and multi-database REST services in close collaboration with UI/UX designers.',
    highlights: [
      'Built SPAs using Angular and React.js.',
      'Implemented modular REST APIs with Node.js and Express.js.',
      'Worked with MongoDB, MySQL, and MSSQL persistence layers.',
      'Collaborated with designers to improve UI/UX polish.',
    ],
    stack: ['Angular', 'React.js', 'Node.js', 'Express.js', 'MongoDB', 'MySQL', 'MSSQL', 'GitLab'],
  },
  {
    id: 'jubilant',
    company: 'Jubilant Services',
    role: 'Senior Back-End Developer',
    period: 'Feb 2021 – Nov 2021',
    location: 'Chennai, India',
    summary:
      'Owned API architecture and relational database optimization using Python and Django REST Framework.',
    highlights: [
      'Designed REST APIs with Django REST Framework.',
      'Managed PostgreSQL and MySQL databases.',
      'Developed and optimized core backend logic.',
    ],
    stack: ['Python', 'Django REST', 'PostgreSQL', 'MySQL', 'REST APIs'],
  },
  {
    id: 'eprodix',
    company: 'EPRODIX IT SOLUTIONS',
    role: 'Web Developer & Junior Web Developer',
    period: 'Sep 2018 – Feb 2021',
    location: 'Chennai, India',
    summary:
      'Progressed from Junior Web Developer (Sep 2018 – Sep 2020) to Web Developer (Sep 2020 – Feb 2021), shipping full-stack web apps.',
    highlights: [
      'Developed applications with Angular, PHP, and Node.js.',
      'Built responsive UI with HTML5, CSS3, JavaScript, and Angular.',
      'Integrated MySQL and MongoDB databases.',
    ],
    stack: ['Angular', 'Node.js', 'PHP', 'JavaScript', 'HTML5', 'CSS3', 'MySQL', 'MongoDB'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'silaimart',
    title: 'SilaiMart E-Commerce Webstore Suite',
    subtitle: 'Full-Stack Storefront, REST Backend & Admin Control Panel',
    category: 'Webstore & E-Commerce',
    year: '2026',
    featured: true,
    description:
      'A complete three-tier modern e-commerce webstore built for SilaiMart — featuring a responsive customer storefront, a Node.js/Express commerce API, and a dedicated React Admin dashboard for catalog, orders, and inventory analytics.',
    architectureHighlights: [
      'Customer Storefront (silaimart-ecommerce-user): Modern React.js webstore UI with mobile-first product browsing and EC2 deployment config.',
      'Commerce Backend (silaimart-ecommerce-backend): Node.js + Express REST API structured for authentication, product management, order processing, and payment gateway integration.',
      'Admin Portal (silaimart-ecommerce-admin): Dedicated React dashboard for inventory tracking, orders, customer management, and analytics.',
    ],
    stack: ['React.js', 'Node.js', 'Express.js', 'PostgreSQL', 'MongoDB', 'JWT', 'AWS EC2'],
    githubUrl: 'https://github.com/sathish-programmer/silaimart-ecommerce-user',
    extraLinks: [
      { label: 'Backend API Repo', url: 'https://github.com/sathish-programmer/silaimart-ecommerce-backend' },
      { label: 'Admin Panel Repo', url: 'https://github.com/sathish-programmer/silaimart-ecommerce-admin' },
    ],
  },
  {
    id: 'financeos',
    title: 'FinanceOS',
    subtitle: 'Modern Financial Operations & Portfolio Workspace',
    category: 'FinTech & Enterprise',
    year: '2026',
    featured: true,
    description:
      'A sleek, TypeScript-first financial operations web application built with React and Vite, structured with strict type-aware linting and modular UI components for financial clarity.',
    architectureHighlights: [
      'Built on React + TypeScript + Vite for fast HMR and lean production bundles.',
      'Configured with type-aware Oxlint rules and strict TypeScript compiler checks.',
      'Designed for responsive executive financial workflows.',
    ],
    stack: ['TypeScript', 'React.js', 'Vite', 'Modern CSS'],
    githubUrl: 'https://github.com/sathish-programmer/financeOS',
  },
  {
    id: 'vasoolbook',
    title: 'Vasoolbook Financial Ledger',
    subtitle: 'End-to-End Customer & Vendor Financial Management',
    category: 'FinTech & Enterprise',
    year: '2021',
    featured: true,
    description:
      'Comprehensive financial workflow platform built to manage collections, vendor payables, and customer transaction histories with strict relational integrity.',
    architectureHighlights: [
      'Designed RESTful backend services using Python and Django REST Framework.',
      'Normalized multi-entity ledger schemas across PostgreSQL and MySQL.',
      'Engineered audit-friendly transaction workflows for financial tracking.',
    ],
    stack: ['Python', 'Django REST', 'PostgreSQL', 'MySQL'],
    githubUrl: 'https://github.com/sathish-programmer/django-rest-framework',
  },
  {
    id: 'fastgluco',
    title: 'FastGluco',
    subtitle: 'TypeScript Health-Tech Tracking Application',
    category: 'Health & Mobile',
    year: '2026',
    description:
      'A modern TypeScript web application focused on fast, accessible glucose and daily wellness tracking with clean responsive interactions.',
    architectureHighlights: [
      'Type-safe front-end architecture implemented in TypeScript.',
      'Built for rapid data entry and mobile-friendly readability.',
    ],
    stack: ['TypeScript', 'React.js', 'Responsive UI'],
    githubUrl: 'https://github.com/sathish-programmer/fastgluco',
  },
  {
    id: 'ionic-amplify',
    title: 'Angular Ionic Android & AWS Cognito Suite',
    subtitle: 'Cross-Platform Hybrid Mobile & Cloud Auth Architecture',
    category: 'Health & Mobile',
    year: '2024',
    description:
      'Production-ready workflow for converting Angular web apps into native Android builds using Ionic Framework, paired with AWS Amplify & Cognito authentication.',
    architectureHighlights: [
      'Packaged Angular single-page applications into native Android binaries via Ionic Framework.',
      'Integrated AWS Cognito user pools and Amplify cloud workflows for secure identity.',
      'Paired with Redux state orchestration and automated Cypress testing.',
    ],
    stack: ['Angular', 'Ionic Framework', 'TypeScript', 'AWS Amplify', 'AWS Cognito'],
    githubUrl: 'https://github.com/sathish-programmer/angular-ionic-android',
    extraLinks: [
      { label: 'AWS Cognito Repo', url: 'https://github.com/sathish-programmer/amplify-cognito-quiz' },
    ],
  },
  {
    id: 'call-billing',
    title: 'Enterprise Call & Operations Portal',
    subtitle: 'MEAN Stack Real-Time Operations Dashboard',
    category: 'FinTech & Enterprise',
    year: '2022',
    description:
      'Full-stack enterprise portal built with Angular, TypeScript, Node.js, and MongoDB to streamline call billing records, reporting, and operational workflows.',
    architectureHighlights: [
      'Built modular Angular SPA views backed by Express & Node.js REST APIs.',
      'Designed MongoDB aggregation pipelines for billing summaries and fast lookup.',
      'Delivered consistent UI patterns with Material UI and Bootstrap.',
    ],
    stack: ['Angular', 'TypeScript', 'Node.js', 'MongoDB', 'REST API'],
    githubUrl: 'https://github.com/sathish-programmer/angular-node',
  },
];

export const OPEN_SOURCE_PACKAGES: OpenSourcePackage[] = [
  {
    name: 'ai-code-explainer',
    tagline: 'Plain-English Code Explanations via OpenAI',
    description:
      'Lightweight Node.js package using the OpenAI API to explain multi-language code snippets in clear, plain English for learners and engineering teams.',
    installCmd: 'npm install ai-code-explainer',
    language: 'JavaScript / Node.js',
    githubUrl: 'https://github.com/sathish-programmer/ai-code-explainer',
    highlights: ['Multi-language snippet analysis', 'Simple Promise-based API', 'Zero-bloat Node wrapper'],
  },
  {
    name: 'humanize-bytes-india',
    tagline: 'Byte Formatter with Indian Numbering (Lakh / Crore)',
    description:
      'Developer utility converting raw byte values into readable KB/MB/GB strings with built-in support for Indian numbering units like Lakh and Crore.',
    installCmd: 'npm install humanize-bytes-india',
    language: 'JavaScript',
    githubUrl: 'https://github.com/sathish-programmer/humanize-bytes-india',
    highlights: ['SI & Indian unit formatting', 'Lightweight utility', 'Published on npm'],
  },
  {
    name: 'who-modified',
    tagline: 'Instant Line-Level Git Blame CLI',
    description:
      'Developer CLI tool (npx who-modified) that inspects any file and line number using git blame to surface author and modification date immediately.',
    installCmd: 'npx who-modified <file> --line <n>',
    language: 'JavaScript CLI',
    githubUrl: 'https://github.com/sathish-programmer/who-modified',
    highlights: ['Works globally or via npx', 'Clean formatted CLI output', 'Built for rapid debugging'],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Backend & API Architecture',
    subtitle: 'High-throughput services & modular microservices',
    iconName: 'server',
    skills: ['Node.js', 'NestJS', 'Express.js', 'TypeScript', 'JavaScript', 'Django REST', 'PHP', 'Swagger / OpenAPI'],
  },
  {
    title: 'Frontend & Hybrid Mobile',
    subtitle: 'Modern SPAs, webstores & cross-platform apps',
    iconName: 'layout',
    skills: ['React.js', 'Angular', 'Redux', 'RxJS', 'Ionic Framework', 'Tailwind CSS', 'Bootstrap', 'Material UI', 'HTML5 / CSS3'],
  },
  {
    title: 'Databases & Caching',
    subtitle: 'Schema design, query tuning & in-memory speed',
    iconName: 'database',
    skills: ['PostgreSQL', 'Redis Cache', 'MongoDB', 'MySQL', 'MSSQL'],
  },
  {
    title: 'Cloud, DevOps & Queuing',
    subtitle: 'Scalable, resilient & cost-optimized infra',
    iconName: 'cloud',
    skills: ['AWS (EC2, SQS, Cognito)', 'Docker', 'Kubernetes', 'RabbitMQ', 'Azure DevOps', 'Jenkins', 'GitHub / GitLab'],
  },
  {
    title: 'Testing & Engineering Rigor',
    subtitle: 'Automated quality gates & developer workflows',
    iconName: 'shield',
    skills: ['Cypress E2E', 'Unit & Integration Testing', 'Git', 'RESTful Security', 'Code Mentoring'],
  },
];

export const ESTIMATOR_MODULES: EstimatorModule[] = [
  {
    id: 'ecom',
    label: 'Modern Webstore / E-Commerce',
    description: 'Responsive product catalog, cart, checkout UX & order tracking',
    days: 10,
    complexity: 25,
  },
  {
    id: 'api',
    label: 'NestJS / Node.js Microservice API',
    description: 'Hardened REST API, PostgreSQL schema & Redis caching layer',
    days: 8,
    complexity: 22,
  },
  {
    id: 'admin',
    label: 'Admin Portal & Analytics',
    description: 'Role-based dashboard for inventory, users & operational metrics',
    days: 7,
    complexity: 18,
  },
  {
    id: 'auth',
    label: 'Auth, RBAC & AWS Cognito',
    description: 'JWT sessions, MFA-ready user flows & permission guards',
    days: 4,
    complexity: 12,
  },
  {
    id: 'payments',
    label: 'Payment & Webhook Pipelines',
    description: 'Gateway integration, idempotent webhooks & ledger logs',
    days: 5,
    complexity: 15,
  },
  {
    id: 'cloud',
    label: 'AWS, Docker & CI/CD Setup',
    description: 'Containerized deployment, health checks & GitHub/Azure pipelines',
    days: 4,
    complexity: 12,
  },
];

/* ───────────────────────── Tech marquee ───────────────────────── */
export const TECH_MARQUEE: { name: string; iconClass: string }[] = [
  { name: 'Node.js', iconClass: 'devicon-nodejs-plain colored' },
  { name: 'NestJS', iconClass: 'devicon-nestjs-original colored' },
  { name: 'TypeScript', iconClass: 'devicon-typescript-plain colored' },
  { name: 'React', iconClass: 'devicon-react-original colored' },
  { name: 'Angular', iconClass: 'devicon-angularjs-plain colored' },
  { name: 'PostgreSQL', iconClass: 'devicon-postgresql-plain colored' },
  { name: 'Redis', iconClass: 'devicon-redis-plain colored' },
  { name: 'MongoDB', iconClass: 'devicon-mongodb-plain colored' },
  { name: 'AWS', iconClass: 'devicon-amazonwebservices-plain-wordmark colored' },
  { name: 'Docker', iconClass: 'devicon-docker-plain colored' },
  { name: 'Kubernetes', iconClass: 'devicon-kubernetes-plain colored' },
  { name: 'RabbitMQ', iconClass: 'devicon-rabbitmq-original colored' },
  { name: 'Python', iconClass: 'devicon-python-plain colored' },
  { name: 'Django', iconClass: 'devicon-django-plain' },
  { name: 'Ionic', iconClass: 'devicon-ionic-original colored' },
  { name: 'Redux', iconClass: 'devicon-redux-original colored' },
  { name: 'Cypress', iconClass: 'devicon-cypressio-plain' },
  { name: 'Azure DevOps', iconClass: 'devicon-azuredevops-plain colored' },
  { name: 'Tailwind', iconClass: 'devicon-tailwindcss-original colored' },
];

/* ───────────────────────── Reference architecture ───────────────────────── */
export interface ArchNode {
  id: string;
  label: string;
  sub: string;
  tier: 'client' | 'edge' | 'service' | 'data' | 'infra';
  tech: string[];
  details: string[];
}

export const ARCH_NODES: ArchNode[] = [
  {
    id: 'web',
    label: 'Web & Mobile Clients',
    sub: 'React · Angular · Ionic',
    tier: 'client',
    tech: ['React.js', 'Angular', 'Ionic', 'Redux', 'RxJS'],
    details: [
      'Type-safe SPAs with Redux / RxJS state flows and lazy-loaded feature modules.',
      'Angular apps packaged to Android via Ionic for field & customer journeys.',
      'Cypress E2E suites gate every release on critical money-movement flows.',
    ],
  },
  {
    id: 'gateway',
    label: 'API Gateway & Auth',
    sub: 'JWT · RBAC · Cognito',
    tier: 'edge',
    tech: ['JWT', 'AWS Cognito', 'Rate limiting', 'Swagger / OpenAPI'],
    details: [
      'Stateless JWT sessions with role-based guards enforced at the edge.',
      'AWS Cognito user pools for MFA-ready identity on mobile apps.',
      'Versioned, OpenAPI-documented contracts so client teams can ship in parallel.',
    ],
  },
  {
    id: 'services',
    label: 'NestJS Microservices',
    sub: 'Loans · Ledger · Payments · Notify',
    tier: 'service',
    tech: ['NestJS', 'Node.js', 'TypeScript', 'DTO validation'],
    details: [
      'Modular, domain-bounded services: each owns its schema and its API.',
      'Dependency-injected providers, DTO validation pipes and global exception filters.',
      'Idempotency keys on payment & webhook endpoints to make retries safe.',
    ],
  },
  {
    id: 'queue',
    label: 'Async Messaging',
    sub: 'Redis queues · RabbitMQ · SQS',
    tier: 'service',
    tech: ['Redis', 'RabbitMQ', 'AWS SQS'],
    details: [
      'Long-running work (statements, notifications, reconciliation) moved off the request path.',
      'Retry with back-off and dead-letter queues for poison messages.',
      'Consumers scale independently of the API tier.',
    ],
  },
  {
    id: 'postgres',
    label: 'PostgreSQL',
    sub: 'Transactional source of truth',
    tier: 'data',
    tech: ['PostgreSQL', 'Indexes', 'Query plans', 'Transactions'],
    details: [
      'Normalized ledger schemas with ACID transactions for every balance change.',
      'Composite & partial indexes driven by EXPLAIN ANALYZE, not guesswork.',
      'Audit-friendly, append-only transaction history tables.',
    ],
  },
  {
    id: 'redis',
    label: 'Redis Cache',
    sub: 'Cache-aside · sessions · locks',
    tier: 'data',
    tech: ['Redis', 'TTL strategy', 'Distributed locks'],
    details: [
      'Cache-aside for hot reads (masters, product config) with explicit TTLs.',
      'Write-path invalidation so cached data never outlives the source of truth.',
      'Short-lived locks to stop duplicate processing across replicas.',
    ],
  },
  {
    id: 'cloud',
    label: 'AWS · Docker · Kubernetes',
    sub: 'CI/CD · observability · scale',
    tier: 'infra',
    tech: ['AWS EC2', 'Docker', 'Kubernetes', 'Azure DevOps', 'Jenkins'],
    details: [
      'Containerized services with health checks and rolling deployments.',
      'Pipeline: lint → unit → build → E2E → deploy, on every merge.',
      'Right-sized compute and caching to keep cloud spend predictable.',
    ],
  },
];

export interface CodePattern {
  id: string;
  title: string;
  file: string;
  why: string;
  code: string;
}

export const CODE_PATTERNS: CodePattern[] = [
  {
    id: 'nest',
    title: 'Modular NestJS service',
    file: 'payments/payments.controller.ts',
    why: 'Thin controllers, validated DTOs and idempotent writes keep financial APIs predictable under retries.',
    code: `@Controller('payments')
@UseGuards(JwtAuthGuard, RolesGuard)
export class PaymentsController {
  constructor(private readonly payments: PaymentsService) {}

  @Post()
  @Roles('ops', 'system')
  create(
    @Headers('idempotency-key') key: string,
    @Body() dto: CreatePaymentDto,   // class-validator pipe
  ) {
    return this.payments.createOnce(key, dto);
  }
}`,
  },
  {
    id: 'cache',
    title: 'Redis cache-aside',
    file: 'common/cache.service.ts',
    why: 'Hot reads come from memory; the database stays the single source of truth.',
    code: `async getOrSet<T>(key: string, ttl: number,
  load: () => Promise<T>): Promise<T> {
  const hit = await this.redis.get(key);
  if (hit) return JSON.parse(hit) as T;

  const fresh = await load();          // PostgreSQL
  await this.redis.set(key, JSON.stringify(fresh),
    'EX', ttl);
  return fresh;
}`,
  },
  {
    id: 'sql',
    title: 'PostgreSQL tuning',
    file: 'migrations/ledger_indexes.sql',
    why: 'Indexes are shaped by real query plans — the hot path should never sequential-scan.',
    code: `-- Hot path: latest entries for one account
CREATE INDEX CONCURRENTLY idx_ledger_acct_time
  ON ledger_entries (account_id, created_at DESC);

-- Only pending rows are polled by workers
CREATE INDEX CONCURRENTLY idx_ledger_pending
  ON ledger_entries (created_at)
  WHERE status = 'PENDING';

EXPLAIN ANALYZE SELECT ...;  -- verify, then ship`,
  },
  {
    id: 'queue',
    title: 'Queue worker with retries',
    file: 'workers/statement.processor.ts',
    why: 'Slow work runs async with back-off, so the API answers in milliseconds.',
    code: `@Processor('statements')
export class StatementProcessor {
  @Process({ concurrency: 5 })
  async handle(job: Job<StatementJob>) {
    const pdf = await this.render(job.data);
    await this.storage.put(job.data.key, pdf);
    await this.notify.send(job.data.customerId);
  }
}
// queue.add(data, { attempts: 5,
//   backoff: { type: 'exponential', delay: 2000 } })`,
  },
];

/* ───────────────────────── Derived: years with each technology ───────────────────────── */
const MONTHS: Record<string, number> = {
  Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5, Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11,
};

function parseMonth(token: string, now: Date): number {
  const t = token.trim();
  if (/present/i.test(t)) return now.getFullYear() * 12 + now.getMonth();
  const [mon, year] = t.split(/\s+/);
  return Number(year) * 12 + (MONTHS[mon] ?? 0);
}

/**
 * Technologies implied by another one in the same role (Angular is written in TypeScript,
 * every Node/React/Angular role is also JavaScript).
 */
const IMPLIED_TECH: Record<string, string[]> = {
  Angular: ['TypeScript', 'JavaScript'],
  'React.js': ['JavaScript'],
  'Node.js': ['JavaScript'],
  NestJS: ['TypeScript', 'Node.js'],
  'Express.js': ['Node.js'],
};

/**
 * Manual corrections, in years. Anything listed here wins over the value computed from the
 * timeline — use it when you used a technology before/outside the roles listed above.
 * Example: { NestJS: 5, Docker: 4 }
 */
export const TECH_YEARS_OVERRIDE: Record<string, number> = {
  'Node.js': 7.4,
  Angular: 7.3,
  TypeScript: 7.2,
  'Express.js': 7.2,
  MongoDB: 7.3,
  MySQL: 7.1,
  PostgreSQL: 7.1,
  NestJS: 7.1,
  'React.js': 7.1,
  Redis: 6,
  AWS: 5,
  Python: 5,
  Docker: 4,
};
/** Month the override values above were true; they keep growing automatically after this. */
export const TECH_YEARS_AS_OF = 'Dec 2026';

/**
 * Years of hands-on experience per technology = time since it was first used in a role,
 * up to today (the usual way experience is quoted on a CV).
 */
export function computeTechYears(now = new Date()): { tech: string; years: number; roles: number; since: number }[] {
  const firstUsed = new Map<string, number>();
  const roles = new Map<string, number>();
  const nowM = now.getFullYear() * 12 + now.getMonth();
  for (const exp of EXPERIENCES) {
    if (!/[A-Za-z]{3}\s+\d{4}/.test(exp.period)) continue; // skip education-style periods
    const [start] = exp.period.split(/[–-]/);
    const startM = parseMonth(start, now);
    const techs = new Set(exp.stack.flatMap((t) => [t, ...(IMPLIED_TECH[t] ?? [])]));
    for (const tech of techs) {
      firstUsed.set(tech, Math.min(firstUsed.get(tech) ?? Infinity, startM));
      roles.set(tech, (roles.get(tech) ?? 0) + 1);
    }
  }
  for (const tech of Object.keys(TECH_YEARS_OVERRIDE)) {
    if (!firstUsed.has(tech)) roles.set(tech, 0);
    firstUsed.set(tech, parseMonth(TECH_YEARS_AS_OF, now) - Math.round(TECH_YEARS_OVERRIDE[tech] * 12));
  }
  return [...firstUsed.entries()]
    .map(([tech, m]) => ({
      tech,
      years: Math.round(((nowM - m) / 12) * 10) / 10,
      roles: roles.get(tech) ?? 0,
      since: Math.floor(m / 12),
    }))
    .sort((a, b) => b.years - a.years || b.roles - a.roles);
}

/** "8+ yrs" style label used across the site. */
export function formatYears(years: number): string {
  if (years < 1) return '<1 yr';
  return `${years.toFixed(1)} yrs`;
}

export const CAREER_START = 'Sep 2018';
