/**
 * Single source of truth for the project sections. Add or edit entries here —
 * the Live Demos and Websites sections read straight from these arrays.
 *
 * Demos are preview-only: they open inside a browser-framed iframe on this
 * page and are never linked to an external window.
 *
 * Websites use `preview: 'embed'` for a live iframe and `preview: 'screenshot'`
 * for a project that is only shown as a static image. `url` is optional, so a
 * screenshot-only project can have no domain.
 *
 * `embeddable` is an editor hint: set it to false for hosts that send
 * X-Frame-Options or a restrictive CSP frame-ancestors. The preview component
 * still guards against failures with an 8s timeout and a graceful fallback.
 */
import type { LocalizedText } from '../i18n/types'

/** Status tag shown on every project card (demo or website). */
export type ProjectStatus = 'production' | 'development' | 'offline' | 'testing'

export type Demo = {
  id: string
  title: string
  description: LocalizedText
  /** Demo URL used inside the sandboxed iframe. */
  url: string
  repoUrl?: string
  tags: string[]
  /** Card tag: In production / In development / Offline. */
  status: ProjectStatus
  /** Whether iframe embedding works for this host. */
  embeddable: boolean
  thumbnail?: string
}

export type Website = {
  id: string
  title: string
  url?: string
  description: LocalizedText
  tags: string[]
  status: ProjectStatus
  preview: 'embed' | 'screenshot'
  embeddable: boolean
  /** Card / fallback preview image (kept for cards and the first screenshot). */
  thumbnail?: string
  /** Multiple screenshots for `preview: 'screenshot'` projects (3–4). */
  screenshots?: string[]
}
export const demos: Demo[] = [
  {
    id: 'Hub',
    title: 'Receiving Hub',
    description: {
      en: 'A logistics management platform developed for an international company to digitalize warehouse receiving, repacking, and dispatching operations.',
      fr: "Une plateforme de gestion logistique développée pour une entreprise internationale afin de digitaliser et d'optimiser les opérations de réception des marchandises, de reconditionnement et d'expédition.",
    },
    url: 'https://receiving.projectsymd.com',
    tags: ['React', 'TypeScript', 'Tailwind', 'SQL Server', 'Docker'],
    status: 'production',
    embeddable: true,
    thumbnail: '/thumbnails/receiving-hub.svg',
  },
  {
    id: 'FastBip',
    title: 'FastBip',
    description: {
      en: 'A digital restaurant notification system that replaces traditional pagers with QR codes and real-time web push notifications. Staff can manage customer waiting queues, generate QR codes, and notify customers when their orders or requests are ready.',
      fr: 'Une solution de notification digitale pour restaurants qui remplace les bippers traditionnels par des QR codes et des notifications push en temps réel. Le personnel peut gérer les files d’attente, générer des QR codes et informer les clients lorsque leurs commandes ou demandes sont prêtes.',
    },
    url: 'https://bippers.projectsymd.com',
    tags: ['ASP.NET Core', 'React', 'TypeScript', 'PWA', 'Web Push', 'Docker'],
    status: 'testing',
    embeddable: true,
    thumbnail: '/thumbnails/fast-bip.svg',
  },
  {
    id: 'Azul',
    title: 'Azul reporting',
    description: {
      en: 'An interactive environmental reporting platform that enables users to identify, document, and visualize environmental issues across different countries through a collaborative map and blog.',
      fr: "Une plateforme interactive de signalement environnemental permettant aux utilisateurs d'identifier, de documenter et de visualiser les problématiques environnementales à travers différents pays, grâce à une carte collaborative et un espace blog.",
    },
    url: 'https://reporting.projectsymd.com',
    tags: ['React', 'TypeScript', 'SQL Server', 'Docker'],
    status: 'production',
    embeddable: false,
    thumbnail: '/thumbnails/azul-reporting.svg',
  }, 
  

]

export const websites: Website[] = [

  {
    id: 'pampam',
    title: 'PamPam Maroc',
    url: 'https://pampam.ma',
    description: {
      en: 'A modern business website developed for a Moroccan food and retail brand, featuring product discovery, interactive content, and direct customer ordering through integrated contact and delivery channels.',
      fr: 'Un site web moderne développé pour une marque marocaine de restauration et de distribution, proposant la découverte des produits, du contenu interactif et des solutions de commande directe via des canaux de contact et de livraison intégrés.',
    },
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'DaisyUI', 'GSAP', 'Leaflet'],
    status: 'production',
    preview: 'embed',
    embeddable: true,
    thumbnail: '/thumbnails/site-pampam.svg',
  },
  {
    id: 'pampop',
    title: 'PamPop Maroc',
    url: 'https://pampop.ma',
    description: {
      en: 'A vibrant brand website showcasing a selection of specialty drinks and treats, including matcha, bubble tea, and croffles. Designed to highlight the brand identity, present its offerings, and provide customers with an engaging browsing experience.',
      fr: 'Un site web dynamique mettant en valeur une sélection de boissons et de gourmandises, notamment le matcha, le bubble tea et les croffles. Conçu pour valoriser l’identité de la marque, présenter ses produits et offrir une expérience de navigation agréable.',
    },
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'DaisyUI', 'GSAP'],
    status: 'production',
    preview: 'embed',
    embeddable: true,
    thumbnail: '/thumbnails/site-pampop.svg',
  },
  {
    id: 'DLC',
    title: 'DLC Manager',
    description: {
      en: 'A desktop-integrated labeling application that streamlines raw material registration and expiration-date (DLC) label printing through Zebra thermal printers.',
      fr: "Une application de gestion des matières premières et d'impression d'étiquettes DLC, intégrant des imprimantes thermiques Zebra. Elle permet d'enregistrer les matières premières, de gérer leurs dates limites de consommation et de générer les étiquettes correspondantes, avec un historique des produits enregistrés.",
    },
    tags: ['WPF', 'WebView2', 'ASP.NET Core', 'ZPL'],
  status: 'production',
  preview: 'screenshot',
  embeddable: false,
  thumbnail: '/dlc1.png',
  screenshots: ['/dlc1.png', '/dlc2.png', '/dlc3.png'],
  },
]
