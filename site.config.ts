import type { SiteConfig } from './site.config.schema';

const config: SiteConfig = {
  // === Brand Identity ===
  business: {
    name: "Nico's Automobile",
    tagline: 'Ihre Familienwerkstatt in Richterswil',
    description: "Nico's Automobile – Ihre Autogarage in Richterswil. Reparaturen aller Marken, Service & Diagnose, Reifenwechsel, Klimaservice und mehr. Familienbetrieb in 2. Generation.",
    foundedYear: 2005,
    generation: '2. Generation',
    locale: 'de-CH',
  },

  // === Contact & Location ===
  contact: {
    phone: '044 680 15 22',
    phoneRaw: '+41446801522',
    email: 'Info@nicosautomobile.ch',
    address: {
      street: 'Dorfstrasse 85',
      zip: '8805',
      city: 'Richterswil',
      canton: 'ZH',
    },
    social: {
      instagram: 'https://www.instagram.com/nicosautomobile/',
      facebook: 'https://www.facebook.com/nicosautomobile/',
    },
    mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2709.5!2d8.6975!3d47.206!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x479aa7a1a1a1a1a1%3A0x1234567890abcdef!2sDorfstrasse%2085%2C%208805%20Richterswil!5e0!3m2!1sde!2sch!4v1',
  },

  // === Opening Hours ===
  hours: {
    regular: [
      { days: 'Montag \u2013 Donnerstag', time: '07:30 \u2013 12:00 / 13:00 \u2013 17:15' },
      { days: 'Freitag', time: '07:30 \u2013 12:00 / 13:00 \u2013 16:30' },
    ],
    closedDays: [0, 6], // Sunday, Saturday
    closedLabel: 'Samstag & Sonntag: Geschlossen',
  },

  // === Theming ===
  theme: {
    colors: {
      primary: '#C9A84C',        // Gold
      primaryLight: '#D4B85E',
      primaryDark: '#A88A3A',
      accent: '#F5F0E8',         // Creme
      accentDark: '#E0D9CC',
      bg: '#0D0D0D',             // Obsidian
      bgSoft: '#141414',
      bgCard: '#1A1A1A',         // Onyx
      bgCardAlt: '#1E1B14',
      bgCardAlt2: '#2E2E2E',     // Anthrazit
      border: '#3D3528',
      text: '#F5F0E8',           // Creme
      textMuted: '#9A9688',
      textMutedLight: '#B5B0A4',
    },
    fonts: {
      heading: "'Oswald', 'Arial Narrow', sans-serif",
      body: "'Inter', system-ui, sans-serif",
      googleFontsUrl: 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Oswald:wght@400;500;600;700&display=swap',
    },
  },

  // === Services ===
  services: [
    {
      id: 'repair',
      name: 'Reparaturen aller Marken',
      description: 'Professionelle Reparaturen f\u00fcr alle Automarken. Ob Motor, Getriebe, Bremsen oder Elektronik \u2013 wir bringen Ihr Fahrzeug zuverl\u00e4ssig in Schuss.',
      icon: 'wrench',
      category: 'Werkstatt',
    },
    {
      id: 'service',
      name: 'Service & Diagnose',
      description: 'Umfassende Fahrzeugdiagnose mit modernster Technik. Wir finden das Problem schnell und l\u00f6sen es effizient.',
      icon: 'diagnostic',
      category: 'Werkstatt',
    },
    {
      id: 'tires',
      name: 'Reifenwechsel',
      description: 'Saisonaler Reifenwechsel, Einlagerung und Reifenberatung. Damit Sie immer sicher unterwegs sind.',
      icon: 'tire',
      category: 'Service',
    },
    {
      id: 'climate',
      name: 'Klimaservice',
      description: 'Wartung und Bef\u00fcllung Ihrer Klimaanlage f\u00fcr angenehme Temperaturen das ganze Jahr.',
      icon: 'snowflake',
      category: 'Service',
    },
    {
      id: 'windshield',
      name: 'Windschutzscheiben-Reparatur',
      description: 'Steinschlag-Reparatur und Scheibentausch \u2013 schnell, professionell und oft von der Versicherung gedeckt.',
      icon: 'shield',
      category: 'Service',
    },
    {
      id: 'software',
      name: 'Software-Updates',
      description: 'Fahrzeugsoftware auf den neusten Stand bringen. Fehlersuche, Codierung und Steuerger\u00e4te-Updates.',
      icon: 'chip',
      category: 'Technik',
    },
    {
      id: 'buysell',
      name: 'Fahrzeug An- & Verkauf',
      description: 'Gepr\u00fcfte Occasionen kaufen oder Ihr Fahrzeug zum besten Preis verkaufen. Faire Bewertung garantiert.',
      icon: 'car',
      category: 'Handel',
    },
  ],

  // === Brand Logos ===
  brandLogos: [
    { name: 'BMW', icon: 'bmw' },
    { name: 'Mercedes-Benz', icon: 'mercedes' },
    { name: 'Audi', icon: 'audi' },
    { name: 'VW', icon: 'vw' },
    { name: 'Toyota', icon: 'toyota' },
    { name: 'Ford', icon: 'ford' },
    { name: 'Opel', icon: 'opel' },
    { name: 'Skoda', icon: 'skoda' },
    { name: 'Porsche', icon: 'porsche' },
    { name: 'Fiat', icon: 'fiat' },
  ],

  // === Testimonials ===
  testimonials: [
    {
      text: '\u00ABSeit Jahren bringe ich mein Auto zu Nico. Ehrliche Beratung, faire Preise und top Arbeit. Kann ich nur empfehlen!\u00BB',
      author: 'Thomas M\u00fcller',
      detail: 'Stammkunde seit 2018',
      rating: 5,
    },
    {
      text: '\u00ABMein Auto hatte ein kompliziertes Elektronikproblem. Andere Werkst\u00e4tten wussten nicht weiter, aber hier wurde es schnell gel\u00f6st. Super Service!\u00BB',
      author: 'Sandra Keller',
      detail: 'via Google Reviews',
      rating: 5,
    },
    {
      text: '\u00ABFamili\u00e4re Atmosph\u00e4re, professionelle Arbeit. Die Jungs nehmen sich Zeit und erkl\u00e4ren alles verst\u00e4ndlich. So muss eine Garage sein.\u00BB',
      author: 'Marco Brunner',
      detail: 'Stammkunde seit 2020',
      rating: 5,
    },
  ],

  // === Hero Section ===
  hero: {
    subtitle: 'Ihre Autogarage in Richterswil',
    titleLine1: "Nico's",
    titleLine2: 'Automobile',
    description: 'Qualit\u00e4t und Fachwissen in 2. Generation. Reparaturen, Service und Diagnose f\u00fcr alle Marken \u2013 pers\u00f6nlich, zuverl\u00e4ssig, fair.',
    heroImage: '/images/workshop-2.jpg',
    ctaPrimary: { label: 'Termin anfragen', href: '/kontakt' },
    ctaSecondary: { label: '044 680 15 22', href: 'tel:+41446801522' },
  },

  // === About Section ===
  about: {
    subtitle: 'Familienbetrieb',
    title: 'Qualit\u00e4t seit\nzwei Generationen',
    titleHighlight: 'zwei Generationen',
    paragraphs: [
      "Nico's Automobile ist ein Familienbetrieb in 2. Generation in Richterswil am Z\u00fcrichsee. Seit unserer Gr\u00fcndung steht bei uns der Mensch im Mittelpunkt \u2013 und das Fahrzeug in besten H\u00e4nden.",
      'Bei uns wird jedes Auto behandelt, als w\u00e4re es unser eigenes. Wir setzen auf Qualit\u00e4tsarbeit, ehrliche Kommunikation und faire Preise. Unser Ziel: Dass Sie sich auf Ihr Fahrzeug verlassen k\u00f6nnen \u2013 und auf uns.',
    ],
    image: '/images/family.jpg',
    stats: [
      { value: '2. Gen.', label: 'Familienbetrieb' },
      { value: 'Alle', label: 'Marken' },
      { value: '100%', label: 'Engagement' },
    ],
    highlightBadge: { value: '20+', label: 'Jahre Erfahrung' },
    values: [
      { title: 'Qualit\u00e4t', description: 'Erstklassige Arbeit mit Liebe zum Detail.', icon: 'quality' },
      { title: 'Vertrauen', description: 'Ehrliche Beratung und transparente Preise.', icon: 'trust' },
      { title: 'Erfahrung', description: 'Fachwissen aus zwei Generationen.', icon: 'experience' },
      { title: 'Fairness', description: 'Wir reparieren nur, was n\u00f6tig ist.', icon: 'fairness' },
    ],
  },

  // === Gallery ===
  gallery: [
    { src: '/images/gallery-1.jpg', alt: 'Mercedes-AMG GT Black Series', span: 'featured' },
    { src: '/images/workshop-2.jpg', alt: 'Porsche 911 GT3 RS', span: 'normal' },
    { src: '/images/gallery-2.jpg', alt: 'Brabus G-Klasse', span: 'normal' },
    { src: '/images/workshop-1.jpg', alt: 'Mercedes-AMG GT Werkstatt', span: 'wide' },
    { src: '/images/gallery-3.jpg', alt: 'Werkstatt Übersicht', span: 'normal' },
    { src: '/images/gallery-4.jpg', alt: 'Range Rover Motorservice', span: 'normal' },
    { src: '/images/workshop-3.jpg', alt: 'Sportwagen in der Halle', span: 'wide' },
    { src: '/images/gallery-5.jpg', alt: 'Reifenwechsel Service', span: 'normal' },
    { src: '/images/unnamed3.jpg', alt: 'Wohnmobil auf der Hebebühne', span: 'normal' },
  ],

  // === Section Labels ===
  sections: {
    services: {
      subtitle: 'Unsere Leistungen',
      title: 'Was wir f\u00fcr Sie tun',
      titleHighlight: 'f\u00fcr Sie',
      description: 'Von Reparaturen \u00fcber Diagnose bis zum Fahrzeugkauf \u2013 alles aus einer Hand.',
    },
    brands: {
      subtitle: 'Alle Marken',
      title: 'Wir reparieren jedes Fahrzeug',
      titleHighlight: 'jedes Fahrzeug',
    },
    testimonials: {
      subtitle: 'Kundenstimmen',
      title: 'Was unsere Kunden sagen',
      titleHighlight: 'Kunden',
    },
    contact: {
      subtitle: 'Kontakt',
      title: 'Kontaktieren Sie uns',
      titleHighlight: 'uns',
    },
    cta: {
      subtitle: '',
      title: 'Bereit f\u00fcr Ihren n\u00e4chsten Service?',
      titleHighlight: 'Service',
    },
    gallery: {
      subtitle: 'Einblicke',
      title: 'Unsere Galerie',
      titleHighlight: 'Galerie',
    },
  },

  // === Loader ===
  loader: {
    enabled: true,
  },

  // === Footer ===
  footer: {
    copyright: "\u00A9 2025 Nico's Automobile. Alle Rechte vorbehalten.",
    showAccentStripe: true,
  },

  // === Modules ===
  modules: {
    hours: { enabled: true },
    services: { enabled: true },
    contactForm: { enabled: true },
  },

  // === Navigation ===
  nav: {
    links: [
      { label: 'Startseite', href: '/' },
      { label: '\u00dcber uns', href: '/ueber-uns' },
      { label: 'Angebot', href: '/angebot' },
      { label: 'Galerie', href: '/galerie' },
      { label: 'Kontakt', href: '/kontakt' },
    ],
    cta: { label: 'Anrufen', href: 'tel:+41446801522' },
  },
};

export default config;
