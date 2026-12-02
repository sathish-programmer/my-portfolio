import {
  EXPERIENCES,
  OPEN_SOURCE_PACKAGES,
  PROFILE,
  PROJECTS,
  SERVICES,
  SKILL_GROUPS,
  computeTechYears,
  formatYears,
  type ExperienceItem,
  type ProjectItem,
} from '../data/portfolio';

export type ChatAction = 'resume' | 'projects' | 'contact' | 'architecture' | 'estimator';

export interface BotReply {
  text: string;
  action?: ChatAction;
  suggestions?: string[];
}

/* ───────────────────────── Normalisation ───────────────────────── */

function normalize(input: string): string {
  return ` ${input
    .toLowerCase()
    .replace(/[’']/g, '')
    .replace(/[^a-z0-9.+#\s-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()} `;
}

/** Whole-word / whole-phrase match against a normalised string. */
function has(q: string, ...terms: string[]): boolean {
  return terms.some((t) => q.includes(` ${t} `) || q.includes(` ${t}s `) || q.includes(` ${t}? `));
}

function pick<T>(items: T[], seed: number): T {
  return items[Math.abs(seed) % items.length];
}

/* ───────────────────────── Entity dictionaries ───────────────────────── */

const TECH_ALIASES: Record<string, string[]> = {
  'Node.js': ['node', 'nodejs', 'node.js'],
  NestJS: ['nest', 'nestjs', 'nest.js'],
  TypeScript: ['typescript', 'ts'],
  JavaScript: ['javascript', 'js'],
  'React.js': ['react', 'reactjs', 'react.js'],
  Angular: ['angular', 'angularjs'],
  PostgreSQL: ['postgres', 'postgresql', 'psql', 'pg'],
  Redis: ['redis', 'cache', 'caching'],
  MongoDB: ['mongo', 'mongodb'],
  MySQL: ['mysql'],
  MSSQL: ['mssql', 'sql server'],
  AWS: ['aws', 'amazon', 'ec2', 'sqs', 'cognito', 'amplify'],
  Docker: ['docker', 'container', 'containers'],
  Kubernetes: ['kubernetes', 'k8s'],
  Python: ['python'],
  'Django REST': ['django', 'drf'],
  PHP: ['php'],
  Ionic: ['ionic', 'mobile', 'android', 'hybrid'],
  Redux: ['redux'],
  RxJS: ['rxjs'],
  Cypress: ['cypress', 'testing', 'e2e', 'test'],
  'Azure DevOps': ['azure', 'devops', 'ci cd', 'cicd', 'pipeline', 'pipelines'],
  RabbitMQ: ['rabbitmq', 'rabbit', 'queue', 'queues', 'queuing'],
  'Express.js': ['express', 'expressjs'],
};

const COMPANY_ALIASES: Record<string, string[]> = {
  cholamandalam: ['chola', 'cholamandalam', 'current company', 'current job'],
  'finforz-senior': ['finforz'],
  imperium: ['imperium'],
  jubilant: ['jubilant'],
  eprodix: ['eprodix', 'first job', 'first company'],
};

const PROJECT_ALIASES: Record<string, string[]> = {
  silaimart: ['silaimart', 'silai', 'ecommerce', 'e-commerce', 'webstore', 'store', 'shop'],
  financeos: ['financeos', 'finance os'],
  vasoolbook: ['vasoolbook', 'vasool', 'ledger'],
  fastgluco: ['fastgluco', 'gluco', 'glucose', 'health'],
  'ionic-amplify': ['ionic app', 'cognito', 'amplify'],
  'call-billing': ['call billing', 'billing', 'mean stack', 'operations portal'],
};

function findTech(q: string): string | null {
  for (const [tech, aliases] of Object.entries(TECH_ALIASES)) {
    if (has(q, ...aliases)) return tech;
  }
  return null;
}

function findCompany(q: string): ExperienceItem | null {
  for (const [id, aliases] of Object.entries(COMPANY_ALIASES)) {
    if (has(q, ...aliases)) return EXPERIENCES.find((e) => e.id === id) ?? null;
  }
  return null;
}

function findProject(q: string): ProjectItem | null {
  for (const [id, aliases] of Object.entries(PROJECT_ALIASES)) {
    if (has(q, ...aliases)) return PROJECTS.find((p) => p.id === id) ?? null;
  }
  return null;
}

function findPackage(q: string) {
  return (
    OPEN_SOURCE_PACKAGES.find((p) =>
      has(q, p.name, p.name.replace(/-/g, ' '), p.name.split('-')[0] === 'who' ? 'git blame' : p.name)
    ) ?? null
  );
}

const techMatches = (stack: string[], tech: string) =>
  stack.some((s) => s.toLowerCase().includes(tech.toLowerCase().replace('.js', '')) || (tech === 'AWS' && /aws/i.test(s)));

/* ───────────────────────── Answer builders ───────────────────────── */

function projectDetail(p: ProjectItem): BotReply {
  return {
    text: `**${p.title}** (${p.year})\n${p.description}\n\nKey architecture:\n${p.architectureHighlights
      .slice(0, 3)
      .map((h) => `• ${h}`)
      .join('\n')}\n\nStack: ${p.stack.join(', ')}${p.githubUrl ? `\nCode: ${p.githubUrl}` : ''}`,
    action: 'projects',
    suggestions: ['Other projects?', `Years with ${p.stack[0]}?`, 'How does he build systems?'],
  };
}

function companyDetail(e: ExperienceItem): BotReply {
  return {
    text: `**${e.role} · ${e.company}**\n${e.period} · ${e.location}\n\n${e.summary}\n\n${e.highlights
      .slice(0, 4)
      .map((h) => `• ${h}`)
      .join('\n')}\n\nStack: ${e.stack.join(', ')}`,
    suggestions: ['Full career timeline', 'Current role?', 'Tech stack overview'],
  };
}

function techDetail(tech: string, wantsProjects: boolean): BotReply {
  const years = computeTechYears().find((t) => t.tech === tech);
  const roles = EXPERIENCES.filter((e) => techMatches(e.stack, tech));
  const projects = PROJECTS.filter((p) => techMatches(p.stack, tech));

  if (wantsProjects && projects.length) {
    return {
      text: `Projects using ${tech}:\n${projects.map((p) => `• ${p.title} (${p.year}) — ${p.subtitle}`).join('\n')}`,
      action: 'projects',
      suggestions: [`Tell me about ${projects[0].title.split(' ')[0]}`, `Years with ${tech}?`],
    };
  }

  const lines: string[] = [];
  if (years) {
    lines.push(`Sathish has **${formatYears(years.years)}** of hands-on ${tech} (in production since ${years.since}${years.roles ? `, across ${years.roles} role${years.roles > 1 ? 's' : ''}` : ''}).`);
  } else {
    const group = SKILL_GROUPS.find((g) => g.skills.some((s) => s.toLowerCase().includes(tech.toLowerCase())));
    lines.push(
      group
        ? `${tech} is part of his ${group.title.toLowerCase()} toolkit.`
        : `${tech} shows up in his work, though it isn't a headline skill.`
    );
  }
  if (roles.length) lines.push(`\nUsed at:\n${roles.map((r) => `• ${r.company.split(' ')[0]} — ${r.role} (${r.period})`).join('\n')}`);
  if (projects.length) lines.push(`\nIn projects: ${projects.map((p) => p.title.split(' ')[0]).join(', ')}`);

  return {
    text: lines.join('\n'),
    suggestions: projects.length ? [`${tech} projects`, 'Full tech stack', 'Architecture approach'] : ['Full tech stack', 'Current role?'],
  };
}

/* ───────────────────────── Intents ───────────────────────── */

interface Intent {
  id: string;
  terms: string[];
  reply: (q: string, seed: number) => BotReply;
}

const careerYears = () => {
  const start = new Date(2018, 8, 1);
  return Math.floor((Date.now() - start.getTime()) / (365.25 * 24 * 3600 * 1000));
};

const INTENTS: Intent[] = [
  {
    id: 'greeting',
    terms: ['hi', 'hello', 'hey', 'hii', 'hai', 'yo', 'vanakkam', 'namaste', 'good morning', 'good evening', 'good afternoon'],
    reply: (_q, s) => ({
      text: pick(
        [
          `Hey there! 👋 I'm KSK, Sathish's portfolio assistant. What would you like to know — his projects, tech stack, or how to hire him?`,
          `Hello! Great to have you here. I can walk you through Sathish's ${careerYears()}+ years in FinTech engineering, his projects, or his resume.`,
          `Hi! 👋 Ask me anything about Sathish — e.g. "What does he do at Cholamandalam?" or "How many years of Node.js?"`,
        ],
        s
      ),
      suggestions: ['Who is Sathish?', 'Current role?', 'Show projects', 'Download resume'],
    }),
  },
  {
    id: 'help',
    terms: ['help', 'what can you do', 'what can i ask', 'options', 'menu', 'commands', 'how does this work'],
    reply: () => ({
      text: `Here's what I can answer:\n• **Career** — current role, any past company, full timeline\n• **Projects** — SilaiMart, FinanceOS, Vasoolbook, FastGluco…\n• **Tech** — "years with Redis?", "React projects", full stack\n• **Open source** — his npm packages\n• **Architecture** — how he designs FinTech systems\n• **Hiring** — contact, resume, services, estimates`,
      suggestions: ['Who is Sathish?', 'Years with NestJS?', 'npm packages', 'How to contact?'],
    }),
  },
  {
    id: 'thanks',
    terms: ['thanks', 'thank you', 'thx', 'ty', 'great', 'awesome', 'nice', 'cool', 'ok', 'okay'],
    reply: (_q, s) => ({
      text: pick(
        [
          `You're welcome! Anything else you'd like to know?`,
          `Happy to help 🙌 Want to see his projects or grab the resume?`,
          `Glad that helped! If you'd like to work with Sathish, the contact form is one click away.`,
        ],
        s
      ),
      suggestions: ['Show projects', 'Download resume', 'How to contact?'],
    }),
  },
  {
    id: 'bye',
    terms: ['bye', 'goodbye', 'see you', 'cya'],
    reply: () => ({ text: `Thanks for stopping by! 👋 Feel free to reach Sathish anytime at ${PROFILE.email}.`, action: 'contact' }),
  },
  {
    id: 'whoami',
    terms: ['who are you', 'are you ai', 'are you a bot', 'are you real', 'chatgpt', 'your name'],
    reply: () => ({
      text: `I'm KSK, a lightweight assistant built into this portfolio. I answer from Sathish's real profile data — for anything I can't cover, reach him directly at ${PROFILE.email}.`,
      suggestions: ['What can you do?', 'How to contact?'],
    }),
  },
  {
    id: 'about',
    terms: ['who is', 'about', 'summary', 'introduce', 'tell me about him', 'tell me about sathish', 'yourself', 'profile', 'overview'],
    reply: () => ({
      text: `**${PROFILE.name}** is a Senior Chief Manager at Cholamandalam Finance in Chennai, with ${careerYears()}+ years building software.\n\nHe architects secure NestJS/Node.js microservices, tunes PostgreSQL & Redis, runs workloads on AWS with Docker/Kubernetes, and ships React & Angular front-ends — mostly for FinTech, plus e-commerce and health products.\n\n"${PROFILE.missionQuote}"`,
      suggestions: ['Current role?', 'Best project?', 'Tech stack', 'Why hire him?'],
    }),
  },
  {
    id: 'current',
    terms: ['current role', 'currently', 'now', 'present', 'designation', 'position', 'job title', 'where does he work', 'working'],
    reply: () => companyDetail(EXPERIENCES[0]),
  },
  {
    id: 'experience',
    terms: ['experience', 'career', 'timeline', 'history', 'companies', 'worked', 'background', 'how many years', 'years of experience', 'roles', 'previous'],
    reply: () => ({
      text: `${careerYears()}+ years across ${EXPERIENCES.length} roles:\n${EXPERIENCES.map(
        (e) => `• ${e.period} — ${e.role}, ${e.company.replace(' Investment and Finance Company Limited', ' Finance')}`
      ).join('\n')}`,
      suggestions: ['What does he do at Chola?', 'Tell me about Finforz', 'Tech stack'],
    }),
  },
  {
    id: 'projects',
    terms: ['project', 'portfolio', 'work samples', 'built', 'apps', 'github', 'repos', 'repository', 'showcase', 'best project'],
    reply: () => ({
      text: `Featured work:\n${PROJECTS.map((p) => `• **${p.title}** (${p.year}) — ${p.subtitle}`).join('\n')}\n\nAsk about any one for the architecture details.`,
      action: 'projects',
      suggestions: ['Tell me about SilaiMart', 'FinanceOS?', 'React projects'],
    }),
  },
  {
    id: 'skills',
    terms: ['skill', 'stack', 'tech stack', 'technologies', 'tools', 'languages', 'frameworks', 'expertise', 'tech'],
    reply: () => {
      const top = computeTechYears()
        .filter((t) => !['HTML5', 'CSS3', 'REST APIs'].includes(t.tech))
        .slice(0, 6)
        .map((t) => `${t.tech} (${formatYears(t.years)})`)
        .join(', ');
      return {
        text: `Most-used in production: ${top}.\n\n${SKILL_GROUPS.map((g) => `• **${g.title}:** ${g.skills.slice(0, 6).join(', ')}`).join('\n')}`,
        suggestions: ['Years with Redis?', 'Years with AWS?', 'Architecture approach'],
      };
    },
  },
  {
    id: 'opensource',
    terms: ['npm', 'open source', 'opensource', 'package', 'library', 'cli', 'contribution'],
    reply: () => ({
      text: `${OPEN_SOURCE_PACKAGES.length} published npm packages:\n${OPEN_SOURCE_PACKAGES.map((p) => `• **${p.name}** — ${p.tagline}\n  \`${p.installCmd}\``).join('\n')}`,
      suggestions: ['What is who-modified?', 'ai-code-explainer?'],
    }),
  },
  {
    id: 'architecture',
    terms: ['architecture', 'design', 'system design', 'scalable', 'scale', 'microservice', 'how does he build', 'approach', 'patterns', 'best practices', 'security'],
    reply: () => ({
      text: `His typical FinTech architecture:\n• React/Angular/Ionic clients\n• API gateway with JWT + RBAC (Cognito for mobile)\n• Domain-bounded NestJS microservices with idempotent payment endpoints\n• Redis/RabbitMQ/SQS for async work with retries & DLQs\n• PostgreSQL as source of truth, indexes tuned with EXPLAIN ANALYZE; Redis cache-aside for hot reads\n• Dockerised on AWS/Kubernetes with CI/CD gates`,
      action: 'architecture',
      suggestions: ['Years with PostgreSQL?', 'Current role?'],
    }),
  },
  {
    id: 'education',
    terms: ['education', 'degree', 'college', 'university', 'study', 'studied', 'graduate', 'certification', 'certified', 'cert', 'qualification'],
    reply: () => ({
      text: `🎓 ${PROFILE.education.degree}\n${PROFILE.education.institution} (${PROFILE.education.period})\n\nCertifications:\n${PROFILE.certifications.map((c) => `• ${c.title} — ${c.detail}`).join('\n')}`,
      suggestions: ['Career timeline', 'Tech stack'],
    }),
  },
  {
    id: 'resume',
    terms: ['resume', 'cv', 'download', 'pdf', 'biodata'],
    reply: () => ({
      text: `Here's Sathish's resume — preview it here or download the PDF.`,
      action: 'resume',
    }),
  },
  {
    id: 'hire',
    terms: ['hire', 'available', 'availability', 'freelance', 'contract', 'job', 'opportunity', 'open to', 'recruit', 'interview', 'notice period'],
    reply: () => ({
      text: `Sathish is open to conversations about senior engineering, architecture and leadership opportunities, as well as selected freelance builds (webstores, NestJS APIs, admin portals).\n\nBest next step: email ${PROFILE.email} or use the contact form.`,
      action: 'contact',
      suggestions: ['Why hire him?', 'Services offered', 'Estimate a project'],
    }),
  },
  {
    id: 'contact',
    terms: ['contact', 'email', 'mail', 'phone', 'call', 'number', 'reach', 'linkedin', 'connect', 'whatsapp'],
    reply: () => ({
      text: `📧 ${PROFILE.email}\n📱 ${PROFILE.phone}\n💼 ${PROFILE.linkedin}\n🐙 ${PROFILE.github}`,
      action: 'contact',
    }),
  },
  {
    id: 'location',
    terms: ['location', 'where', 'based', 'city', 'relocate', 'relocation', 'remote', 'onsite', 'chennai', 'india'],
    reply: () => ({
      text: `Sathish is based in ${PROFILE.location}. For remote, hybrid or relocation questions, it's best to ask him directly — ${PROFILE.email}.`,
      action: 'contact',
    }),
  },
  {
    id: 'services',
    terms: ['service', 'services', 'offer', 'what does he do', 'can he build', 'freelancing'],
    reply: () => ({
      text: `What Sathish builds:\n${SERVICES.map((s) => `• **${s.title}** — ${s.tags.join(', ')}`).join('\n')}`,
      action: 'estimator',
      suggestions: ['Estimate a project', 'How to contact?'],
    }),
  },
  {
    id: 'estimate',
    terms: ['estimate a project', 'estimate', 'cost', 'price', 'pricing', 'budget', 'quote', 'timeline for', 'how long', 'rate', 'charges'],
    reply: () => ({
      text: `Use the Project Estimator on this page to pick modules (webstore, API, admin, auth, payments, cloud) and get a rough timeline. For an exact quote, send Sathish the scope.`,
      action: 'estimator',
    }),
  },
  {
    id: 'salary',
    terms: ['salary', 'ctc', 'package expected', 'expected ctc', 'compensation', 'pay'],
    reply: () => ({
      text: `Compensation is best discussed directly — please reach out to ${PROFILE.email}.`,
      action: 'contact',
    }),
  },
  {
    id: 'why',
    terms: ['why hire', 'why should', 'strength', 'strengths', 'unique', 'stand out', 'good at', 'best at', 'leadership', 'mentor', 'team'],
    reply: () => ({
      text: `Why teams pick Sathish:\n• **Depth in money-moving systems** — secure, idempotent, auditable APIs in regulated FinTech\n• **Full-stack range** — from PostgreSQL query plans to React/Angular UIs to AWS/K8s\n• **Leadership** — leads architecture discussions and mentors junior developers\n• **Ships & shares** — 3 published npm packages and 18+ public repos`,
      suggestions: ['Current role?', 'Show projects', 'How to contact?'],
    }),
  },
];

/* ───────────────────────── Router ───────────────────────── */

const FALLBACKS = [
  (raw: string) => `Hmm, I'm not sure about "${raw}". I know Sathish's career, projects, tech stack and open-source work — try one of these:`,
  () => `I didn't quite catch that 🤔 I'm best with questions like "years with NestJS?", "tell me about SilaiMart" or "how to hire him".`,
  () => `That one's outside what I know. For anything specific, Sathish is happy to answer directly — or pick a topic below.`,
];

export function generateReply(raw: string, turn: number): BotReply {
  const q = normalize(raw);
  const words = q.trim().split(' ').filter(Boolean);

  // 1. Specific entities first — most precise answers.
  const pkg = findPackage(q);
  if (pkg) {
    return {
      text: `**${pkg.name}** — ${pkg.tagline}\n${pkg.description}\n\n${pkg.highlights.map((h) => `• ${h}`).join('\n')}\n\n\`${pkg.installCmd}\`\n${pkg.githubUrl}`,
      suggestions: ['Other npm packages', 'Show projects'],
    };
  }

  // Commercial questions beat entity matches ("cost to build an ecommerce site").
  if (has(q, 'cost', 'price', 'pricing', 'budget', 'quote', 'estimate', 'charges', 'rate')) {
    return INTENTS.find((i) => i.id === 'estimate')!.reply(q, turn);
  }
  if (has(q, 'salary', 'ctc', 'compensation')) {
    return INTENTS.find((i) => i.id === 'salary')!.reply(q, turn);
  }

  const company = findCompany(q);
  if (company) return companyDetail(company);

  const wantsProjects = has(q, 'project', 'projects', 'built', 'apps', 'examples', 'work');
  const tech = findTech(q);
  const project = findProject(q);

  if (project && !(tech && wantsProjects)) return projectDetail(project);
  if (tech && (wantsProjects || has(q, 'year', 'years', 'experience', 'how long', 'know', 'used', 'use', 'good', 'skill', 'expert') || words.length <= 3)) {
    return techDetail(tech, wantsProjects);
  }

  // 2. Score intents by matched terms (longer phrases weigh more).
  let best: { intent: Intent; score: number } | null = null;
  for (const intent of INTENTS) {
    let score = 0;
    for (const t of intent.terms) if (has(q, t)) score += t.includes(' ') ? 3 : 1;
    // Small-talk intents only win on short messages.
    if (['greeting', 'thanks', 'bye'].includes(intent.id) && words.length > 4) score *= 0.3;
    if (score > 0 && (!best || score > best.score)) best = { intent, score };
  }
  if (best && tech && ['about', 'skills', 'experience'].includes(best.intent.id) && best.score < 3) {
    return techDetail(tech, false);
  }
  if (best) return best.intent.reply(q, turn);

  if (tech) return techDetail(tech, false);

  return {
    text: pick(FALLBACKS, turn)(raw.trim()),
    suggestions: pick(
      [
        ['Who is Sathish?', 'Show projects', 'Tech stack'],
        ['Years with Node.js?', 'npm packages', 'Download resume'],
        ['Current role?', 'Architecture approach', 'How to contact?'],
      ],
      turn
    ),
  };
}

export const STARTER_SUGGESTIONS = ['Who is Sathish?', 'Current role?', 'Show projects', 'Years with NestJS?', 'Download resume'];
