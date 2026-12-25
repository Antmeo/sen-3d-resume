// Dati sezioni competenze di Antonio Di Meo.
// Struttura mantenuta compatibile con il progetto originale.

export interface WorkListItem {
  name: string
  meta?: string
  tags?: string[]
  link?: string
  slug?: string
}

export interface WorkGroup {
  heading: string
  items: string[]
}

export interface WorkSection {
  id: string
  no: string
  title: string
  tagline: string
  items?: WorkListItem[]
  groups?: WorkGroup[]
  awards?: string[]
  footer?: string
}

export interface WorksLang {
  title: string
  closeLabel: string
  openLabel: string
  hint: string
  awardsLabel: string
  visitLabel: string
  detailPlaceholder: string
  phImageLabel: string
  phButtonLabel: string
  countLabel: (n: number) => string
  sections: WorkSection[]
}

const SECTIONS: WorkSection[] = [
  {
    id: 'ad',
    no: '01',
    title: 'Amministrazione',
    tagline: 'Economia Aziendale · Back office',
    items: [
      { name: 'Laurea triennale in Economia Aziendale in corso', meta: 'eCampus', slug: 'economia-aziendale' },
      { name: 'Gestione documentale e archivi digitali', meta: 'Precisione', slug: 'archivi-digitali' },
      { name: 'Supporto amministrativo e contabile', meta: 'Organizzazione', slug: 'supporto-amministrativo' },
      { name: 'Patente B, automunito', meta: 'Bacoli (NA)', slug: 'patente-b' },
    ],
    awards: ['Precisione', 'Scadenze', 'Team'],
  },
  {
    id: 'maker',
    no: '02',
    title: 'Risorse Umane',
    tagline: 'HR · Sicurezza sul lavoro',
    items: [
      { name: 'Corso Addetto alle Risorse Umane', meta: '12/2026', tags: ['HR'], slug: 'corso-hr' },
      { name: 'Modulo sicurezza sul lavoro incluso', meta: 'Formazione', tags: ['Sicurezza'], slug: 'sicurezza-lavoro' },
      { name: 'Selezione e amministrazione del personale', meta: 'Documenti', slug: 'amministrazione-personale' },
      { name: 'Comunicazione e lavoro in team', meta: 'Flessibilità', slug: 'lavoro-team' },
    ],
    footer: 'Gestione documentale · Selezione · Sicurezza · Organizzazione',
  },
  {
    id: 'product',
    no: '03',
    title: 'Excel e digitale',
    tagline: 'Microsoft Office · Fogli di calcolo',
    items: [
      { name: 'Excel, Word e PowerPoint', meta: 'Microsoft Office', slug: 'microsoft-office' },
      { name: 'Introduzione a Excel', meta: 'Accademia Domani 2026', slug: 'introduzione-excel' },
      { name: 'EIPASS 7 Moduli User', meta: '2021', slug: 'eipass' },
      { name: 'Windows e archivi digitali', meta: 'Produttività', slug: 'windows-archivi' },
    ],
  },
  {
    id: 'graphics',
    no: '04',
    title: 'Intelligenza artificiale',
    tagline: 'Google AI · Strumenti AI',
    items: [
      { name: 'Google AI Professional Certificate', meta: 'Coursera 2026', slug: 'google-ai' },
      { name: 'Gemini, Claude, ChatGPT e Copilot', meta: 'Strumenti AI', slug: 'strumenti-ai' },
      { name: 'Ricerca, scrittura e analisi dati con AI', meta: 'Produttività', slug: 'ai-produttivita' },
      { name: 'Portfolio 3D interattivo', meta: 'Progetto personale', slug: 'portfolio-3d' },
    ],
  },
]

const LANG: WorksLang = {
  title: 'Competenze',
  closeLabel: 'Indietro',
  openLabel: 'Apri sezione',
  hint: 'Continua a scorrere',
  awardsLabel: 'Punti di forza',
  visitLabel: 'Visita',
  detailPlaceholder: 'Dettagli della competenza',
  phImageLabel: 'Immagine',
  phButtonLabel: 'Apri',
  countLabel: (n) => `${n} voci`,
  sections: SECTIONS,
}

export const WORKS: Record<'zh' | 'en', WorksLang> = {
  zh: LANG,
  en: LANG,
}

export const SECTION_COVERS: Record<string, string> = {
  ad: `${import.meta.env.BASE_URL}works/covers/ad.jpg`,
  maker: `${import.meta.env.BASE_URL}works/covers/maker.jpg`,
  product: `${import.meta.env.BASE_URL}works/covers/product.jpg`,
  graphics: `${import.meta.env.BASE_URL}works/covers/graphics.jpg`,
}

export function sectionCount(section: WorkSection): number {
  if (section.items) return section.items.length
  if (section.groups) return section.groups.reduce((n, g) => n + g.items.length, 0)
  return 0
}
