// Types and data structures for LARQEK website
// This file serves as a central location for content that could be moved to a CMS later

export interface Service {
  id: string
  icon: string
  title: string
  description: string
  details: string[]
}

export interface NewsArticle {
  id: number
  title: string
  excerpt: string
  content?: string
  date: string
  category: string
  author: string
  readTime: string
  featured: boolean
  image?: string
}

export interface TeamMember {
  id: number
  name: string
  role: string
  image?: string
  bio?: string
}

export interface ContactInfo {
  address: string[]
  phone: string[]
  email: string[]
  hours: {
    days: string
    time: string
  }
}

// Site configuration
export const siteConfig = {
  name: "LARQEK",
  fullName: "Laboratoire Régional Qualité des Eaux de Kankan",
  description: "Suivi et analyse de la qualité des eaux en Haute Guinée",
  ministry: "Ministère de l'Environnement, des Eaux et Forêts",
  country: "République de Guinée",
  region: "Haute Guinée",
  city: "Kankan",
  foundedYear: 2015,
  project: "GIRENS",
  projectFullName: "Gestion Intégrée des Ressources en Eau du Bassin du Niger Supérieur",
}

export const contactInfo: ContactInfo = {
  address: ["Kankan", "Haute Guinée", "République de Guinée"],
  phone: ["+224 XXX XXX XXX"],
  email: ["contact@larqek.gov.gn", "info@larqek.gov.gn"],
  hours: {
    days: "Lundi - Vendredi",
    time: "8h00 - 17h00",
  },
}

// Navigation structure
export const navigation = {
  main: [
    { name: "Accueil", href: "/" },
    { name: "Qui sommes-nous", href: "/a-propos" },
    { name: "Services", href: "/services" },
    { name: "Objectifs", href: "/objectifs" },
    { name: "Actualités", href: "/actualites" },
    { name: "Contact", href: "/contact" },
  ],
  services: [
    { name: "Analyse des eaux", href: "/services#analyse" },
    { name: "Suivi qualité", href: "/services#suivi" },
    { name: "Intervention pollution", href: "/services#pollution" },
    { name: "Base de données", href: "/services#donnees" },
  ],
}

// Prefectures covered by LARQEK
export const prefectures = [
  "Kankan",
  "Siguiri", 
  "Mandiana",
  "Kérouané",
  "Kouroussa",
  "Dabola",
]
