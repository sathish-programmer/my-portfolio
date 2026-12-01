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
    'Senior software engineering leader with 7.5+ years of experience designing modular NestJS & Node.js microservices, high-throughput PostgreSQL & Redis backends, AWS infrastructure, and modern React & Angular webstores.',
  location: 'Chennai, 600090, India',
  phone: '(+91) 9597042107',
  email: 'sathishkumarksk007@gmail.com',
  linkedin: 'https://www.linkedin.com/in/sathish-kumar-ksk',
  github: 'https://github.com/sathish-programmer',
  portfolioUrl: 'https://sathish-programmer.github.io/portfolio/',
  resumeUrl: './Sathish_Kumar_K_Resume.pdf',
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
  '7.5+ Years FinTech & Full-Stack',
  'NestJS, Node.js & PostgreSQL',
  'Modern Webstores & React/Angular',
  'AWS, Redis, Docker & Kubernetes',
];

export const HERO_METRICS = [
  { value: '7.5+', label: 'Years Experience', detail: 'FinTech & Enterprise' },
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
