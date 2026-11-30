/**
 * Profile-level content. Edit this file first when making the site yours:
 * name, role, contact links, technology groups and the timeline all live here.
 *
 * Bilingual copy uses `{ en, fr }`. The current language is picked in the UI.
 */
import type { LocalizedList, LocalizedText } from '../i18n/types'

export const profile = {
  name: 'Yamid',
  role: {
    en: 'Full Stack Engineer',
    fr: 'Ingénieur Full Stack',
  } satisfies LocalizedText,

  tagline: {
    en: 'I build business-driven web applications, automate workflows, and turn ideas into production-ready software.',
    fr: 'Je développe des applications web orientées métier, automatise les processus et transforme des idées en solutions logicielles prêtes pour la production.',
  } satisfies LocalizedText,

  bio: {
    en: [
      'I’m a computer science engineer specializing in full stack development, with hands-on experience building and deploying web applications for real-world business environments. My work mainly revolves around C#, ASP.NET Core, React, and TypeScript, developing everything from business management platforms to custom workflow automation solutions.',
      'Beyond development, I enjoy working across the entire software lifecycle — from database design and API development to testing, Docker containerization, and deployment on Linux servers. I focus on building practical, maintainable solutions that solve real problems and deliver value.',
    ],
    fr: [
      'Je suis ingénieur en informatique spécialisé en développement Full Stack, avec une expérience pratique dans la conception et le déploiement d’applications web destinées à des environnements professionnels. Je travaille principalement avec C#, ASP.NET Core, React et TypeScript, en développant aussi bien des plateformes de gestion métier que des solutions d’automatisation de processus.',
      'Au-delà du développement, j’aime intervenir sur l’ensemble du cycle de vie logiciel : conception des bases de données, développement d’API, tests, conteneurisation avec Docker et déploiement sur des serveurs Linux. Mon objectif est de concevoir des solutions pratiques, maintenables et adaptées aux besoins réels.',
    ],
  } satisfies LocalizedList,

  location: {
    en: 'Morocco · Open to Remote',
    fr: 'Maroc · Ouvert aux opportunités à distance',
  } satisfies LocalizedText,

  experience: {
    en: 'Recent Graduate',
    fr: 'Jeune diplômé',
  } satisfies LocalizedText,

  email: 'h.yamid00@gmail.com',

  linkedin: 'https://linkedin.com/in/yamid',
} as const


export type NavId =
  | 'home'
  | 'projects'
  | 'demos'
  | 'websites'
  | 'stack'
  | 'about'
  | 'contact'

export type NavItem = {
  id: NavId
  /** Section to scroll to, when the label is a broader entry. */
  target?: string
  /** Section ids that should also mark this link active. */
  match?: string[]
}

export const navItems: NavItem[] = [
  { id: 'home' },
  { id: 'projects', target: 'demos', match: ['demos', 'websites'] },
  { id: 'demos' },
  { id: 'websites' },
  { id: 'stack' },
  { id: 'about' },
  { id: 'contact' },
]

/** IDs observed by the navbar scroll spy. */
export const sectionIds = ['home', 'demos', 'websites', 'stack', 'about', 'contact']

export type StackGroup = {
  id: string
  label: LocalizedText
  note: LocalizedText
  /** Technologies only — deliberately no levels or scores. */
  skills: string[]
}


export const stackGroups: StackGroup[] = [
  {
    id: 'frontend',
    label: { en: 'Frontend', fr: 'Frontend' },
    note: {
      en: 'Modern interfaces and user experiences',
      fr: 'Interfaces modernes et expériences utilisateur',
    },
    skills: [
      'React',
      'TypeScript',
      'JavaScript',
      'Tailwind CSS',
      'DaisyUI',
      'GSAP',
      'Leaflet',
      'TanStack Router',
      'Vite',
    ],
  },
  {
    id: 'backend',
    label: { en: 'Backend', fr: 'Backend' },
    note: {
      en: 'APIs, business logic and application architecture',
      fr: 'APIs, logique métier et architecture applicative',
    },
    skills: [
      'C#',
      'ASP.NET Core',
      'ASP.NET Core MVC',
      'Entity Framework Core',
      'REST APIs',
      'SignalR',
      'JWT Authentication',
    ],
  },
  {
    id: 'databases',
    label: { en: 'Databases', fr: 'Bases de données' },
    note: {
      en: 'Data modelling, persistence and querying',
      fr: 'Modélisation, persistance et interrogation des données',
    },
    skills: [
      'SQL Server',
      'SQLite',
      'PostgreSQL',
      'Entity Framework Core',
      'SQL',
    ],
  },
  {
    id: 'devops',
    label: { en: 'DevOps & Cloud', fr: 'DevOps & Cloud' },
    note: {
      en: 'Containerization, deployment and infrastructure',
      fr: 'Conteneurisation, déploiement et infrastructure',
    },
    skills: [
      'Docker',
      'Linux',
      'Nginx',
      'GitHub Actions',
      'CI/CD',
      'VPS Management',
    ],
  },
  {
    id: 'testing',
    label: { en: 'Testing & QA', fr: 'Tests & QA' },
    note: {
      en: 'Software quality and test automation',
      fr: 'Qualité logicielle et automatisation des tests',
    },
    skills: [
      'xUnit',
      'Unit Testing',
      'Integration Testing',
      'Playwright',
      'Postman',
      'ISTQB Foundation',
    ],
  },
  {
    id: 'tools',
    label: { en: 'Tools & Workflow', fr: 'Outils & Workflow' },
    note: {
      en: 'Development tools and collaboration',
      fr: 'Outils de développement et collaboration',
    },
    skills: [
      'Git',
      'Visual Studio',
      'VS Code',
      'Scalar',
      'Swagger / OpenAPI',
      'Figma',
    ],
  },
]


export type TimelineEntry = {
  year: string
  title: LocalizedText
  detail: LocalizedText
}


export const timeline: TimelineEntry[] = [
  {
    year: '2024',
    title: {
      en: 'First Full-Stack Engineering Experience',
      fr: 'Première expérience en développement Full Stack',
    },
    detail: {
      en: 'Joined Nippon Express as an intern, contributing to a logistics management application using ASP.NET Core and React to streamline warehouse receiving and truck operations.',
      fr: 'Premier stage chez Nippon Express, avec la participation au développement d’une application de gestion logistique avec ASP.NET Core et React pour optimiser les opérations de réception et de gestion des camions.',
    },
  },
  {
    year: '2025',
    title: {
      en: 'Industrial Software & Automation',
      fr: 'Développement logiciel industriel & automatisation',
    },
    detail: {
      en: 'Worked at TE Connectivity on an industrial monitoring solution, integrating connected weighing equipment, automated calculations, and real-time dashboards using ASP.NET Core and Angular.',
      fr: 'Développement chez TE Connectivity d’une solution de suivi industriel intégrant des balances connectées, des calculs automatisés et des tableaux de bord avec ASP.NET Core et Angular.',
    },
  },
  {
    year: 'Sep 2025 – Feb 2026',
    title: {
      en: 'Engineering Graduation & Full-Stack Development',
      fr: 'Soutenance & développement Full Stack',
    },
    detail: {
      en: 'Defended my final-year engineering project in September 2025, then joined IMY Group as an intern, developing industrial printing software and React-based web solutions.',
      fr: 'Soutenance de mon projet de fin d’études en septembre 2025, puis stage chez IMY Group avec le développement d’une application d’impression industrielle et de solutions web avec React.',
    },
  },
  {
    year: 'Mar 2026',
    title: {
      en: 'Officially Graduated & Freelance Development',
      fr: 'Diplômé & développement freelance',
    },
    detail: {
      en: 'Received my Computer and Network Engineering degree and continued delivering full-stack solutions, business websites, and custom applications for clients.',
      fr: 'Obtention officielle de mon diplôme d’ingénieur en informatique et réseaux, puis poursuite de projets Full Stack, de sites web professionnels et d’applications sur mesure pour des clients.',
    },
  },
  {
    year: '2026',
    title: {
      en: 'Expanding into DevOps & Deployment',
      fr: 'Évolution vers le DevOps & le déploiement',
    },
    detail: {
      en: 'Built a self-hosted deployment environment using Docker, Linux, and Nginx, bringing multiple applications online through my own VPS infrastructure.',
      fr: 'Mise en place d’une infrastructure de déploiement auto-hébergée avec Docker, Linux et Nginx pour mettre en ligne plusieurs applications sur mon propre VPS.',
    },
  },
]




export const stats: { value: string; label: LocalizedText }[] = [
  { value: '6+', label: { en: 'Years shipping', fr: 'Années d’expérience' } },
  { value: '24', label: { en: 'Projects delivered', fr: 'Projets livrés' } },
  { value: '99.9%', label: { en: 'Uptime', fr: 'Disponibilité' } },
]

export type SocialId = 'github' | 'linkedin' | 'email'

export const socials: { id: SocialId; href: string; handle: string }[] = [
  { id: 'linkedin', href: profile.linkedin, handle: '/in/yamid' },
  { id: 'email', href: `mailto:${profile.email}`, handle: profile.email },
]
