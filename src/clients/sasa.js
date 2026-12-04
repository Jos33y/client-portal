// SASA Properties (B&O Sasa Global Limited). Tenant config.
// Everything client-specific lives here. Components never hardcode client values.

const base = '/clients/sasa';

export default {
  slug: 'sasa',
  name: 'SASA Properties',
  legalName: 'B&O Sasa Global Limited',
  project: 'Website redesign',
  contactPerson: 'Mr Babatunde Agbosasa',

  theme: {
    primary: '#14432E',
    accent: '#3FA34D',
    accentText: '#2C7A38',
    tint: '#E6F2E8',
    paper: '#F6F5F0',
    ink: '#111814',
    headingFont: "'Plus Jakarta Sans', system-ui, sans-serif",
    bodyFont: "Inter, system-ui, sans-serif",
    // Self-hosted fonts (OFL licensed, licences in the fonts folder)
    fontFaces: [
      { family: 'Plus Jakarta Sans', weight: 600, src: `${base}/fonts/plus-jakarta-sans-latin-600-normal.woff2` },
      { family: 'Plus Jakarta Sans', weight: 700, src: `${base}/fonts/plus-jakarta-sans-latin-700-normal.woff2` },
      { family: 'Plus Jakarta Sans', weight: 800, src: `${base}/fonts/plus-jakarta-sans-latin-800-normal.woff2` },
      { family: 'Inter', weight: 400, src: `${base}/fonts/inter-latin-400-normal.woff2` },
      { family: 'Inter', weight: 500, src: `${base}/fonts/inter-latin-500-normal.woff2` },
      { family: 'Inter', weight: 600, src: `${base}/fonts/inter-latin-600-normal.woff2` },
    ],
  },

  favicon: `${base}/social/favicon.svg`,

  contact: {
    person: 'Babatunde Agbosasa',
    title: 'Founder',
    phone: '+44 7523 624880',
    phoneHref: 'tel:+447523624880',
    email: 'admin@bosasaglobal.com',
    web: 'bosasaglobal.com',
    areas: 'Cardiff · Newport · Bristol · South Wales · Lagos',
  },

  // Project status. Update `status` as work moves: done | current | upcoming
  status: {
    started: '2026-12-04',
    launch: '2026-12-18',
    note: 'Your brand kit is ready below. We are now writing the page structure and content.',
    stages: [
      { title: 'Brand kit', days: 'Days 1 to 3', status: 'done', detail: 'Logo clean-up, colours, fonts and brand mockups.' },
      { title: 'Structure and content', days: 'Days 1 to 3', status: 'current', detail: 'Page layout and copy for Home, UK Services, Nigeria Services, About and Contact.' },
      { title: 'Design and build', days: 'Days 4 to 11', status: 'upcoming', detail: 'All 4 pages designed and built, mobile friendly, with the floating WhatsApp button.' },
      { title: 'Final checks and launch', days: 'Days 12 to 14', status: 'upcoming', detail: 'Testing on phones and laptops, SEO setup and launch on bosasaglobal.com.' },
    ],
  },

  brand: {
    pack: { label: 'Full logo pack', file: `${base}/downloads/sasa-logo-pack.zip`, size: '1.5 MB', count: '54 files' },
    logos: [
      { name: 'Primary', use: 'Website, documents, signage', bg: 'light', svg: `${base}/logos/sasa-horizontal-colour.svg`, png: `${base}/logos/sasa-horizontal-colour.png` },
      { name: 'Reversed', use: 'Dark green backgrounds', bg: 'dark', svg: `${base}/logos/sasa-horizontal-reversed.svg`, png: `${base}/logos/sasa-horizontal-reversed.png` },
      { name: 'White', use: 'Photos and strong colour', bg: 'accent', svg: `${base}/logos/sasa-horizontal-white.svg`, png: `${base}/logos/sasa-horizontal-white.png` },
      { name: 'Stacked', use: 'Square spaces, social', bg: 'light', svg: `${base}/logos/sasa-stacked-colour.svg`, png: `${base}/logos/sasa-stacked-colour.png` },
      { name: 'Company', use: 'Email, invoices, legal', bg: 'light', svg: `${base}/logos/sasa-company-colour.svg`, png: `${base}/logos/sasa-company-colour.png` },
      { name: 'Mark', use: 'Favicon, small spaces', bg: 'light', svg: `${base}/logos/mark-leaf.svg`, png: `${base}/logos/mark-leaf-1024.png` },
    ],
    colours: [
      { name: 'Forest', hex: '#14432E', rgb: '20 67 46', cmyk: '70 0 31 74', use: 'Text and dark backgrounds' },
      { name: 'Leaf', hex: '#3FA34D', rgb: '63 163 77', cmyk: '61 0 53 36', use: 'The mark and highlights' },
      { name: 'Leaf text', hex: '#2C7A38', rgb: '44 122 56', cmyk: '64 0 54 52', use: 'Small green text' },
      { name: 'Mint', hex: '#E6F2E8', rgb: '230 242 232', cmyk: '5 0 4 5', use: 'Soft panels' },
      { name: 'Paper', hex: '#F6F5F0', rgb: '246 245 240', cmyk: '0 0 2 4', use: 'Page background' },
    ],
    fonts: [
      { name: 'Plus Jakarta Sans', role: 'Logo and headings', weights: 'ExtraBold, SemiBold', family: "'Plus Jakarta Sans'", weight: 800, href: 'https://fonts.google.com/specimen/Plus+Jakarta+Sans' },
      { name: 'Inter', role: 'Body text', weights: 'Regular, Medium', family: 'Inter', weight: 400, href: 'https://fonts.google.com/specimen/Inter' },
    ],
    profile: [
      { name: 'Forest', file: `${base}/social/sasa-profile-forest.png` },
      { name: 'Leaf', file: `${base}/social/sasa-profile-leaf.png` },
      { name: 'Light', file: `${base}/social/sasa-profile-light.png` },
    ],
    marks: {
      colour: `${base}/logos/mark-leaf.svg`,
      white: `${base}/logos/mark-white.svg`,
      light: `${base}/logos/mark-lightleaf.svg`,
      horizontal: `${base}/logos/sasa-horizontal-colour.svg`,
      horizontalReversed: `${base}/logos/sasa-horizontal-reversed.svg`,
      horizontalWhite: `${base}/logos/sasa-horizontal-white.svg`,
      company: `${base}/logos/sasa-company-colour.svg`,
      companyPng: `${base}/logos/sasa-company-colour.png`,
    },
  },

  // Content used in the mockups, taken from the client's own posts and flyers
  mockups: {
    board: { headline: 'TO LET', alt: 'LET BY' },
    posts: [
      { tone: 'dark', kicker: 'Room available', title: 'City Road, Cardiff CF24', lines: ['£520 pcm · £520 deposit', 'All bills and council tax included'], cta: 'Viewings available now' },
      { tone: 'accent', kicker: 'For landlords', title: 'Guaranteed rent', lines: ['Fixed monthly income', 'Full management, no tenant hassle'], cta: 'Book a free consultation' },
    ],
  },

  website: {
    previewUrl: null,
    note: 'A private preview link will appear here once the pages are built (around day 11).',
  },
};
