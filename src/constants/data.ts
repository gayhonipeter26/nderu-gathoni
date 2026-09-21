/**
 * constants/data.ts
 * All static data arrays extracted from App.vue for tree-shaking and reuse.
 */

// ─── NAVIGATION ───────────────────────────────────────────────────────────────
export const sections     = ['hero', 'about', 'expertise', 'work', 'testimonials', 'contact'] as const;
export const sectionNames = ['HERO', 'ABOUT', 'EXPERTISE', 'WORK', 'VOICES', 'INQUIRY']      as const;

// ─── GALLERY ──────────────────────────────────────────────────────────────────
// Images served from public/gallery/ — optimized from ~744 MB raw DSLR originals to ~21 MB.
// Re-run: npm run optimize:images
export const GALLERY_URLS: string[] = [
  '/gallery/_MG_7663.jpg',
  '/gallery/_MG_7678.jpg',
  '/gallery/_MG_7685.jpg',
  '/gallery/_MG_7686.jpg',
  '/gallery/_MG_7694.jpg',
  '/gallery/DSC_0006-2.jpg',
  '/gallery/DSC_0011.jpg',
  '/gallery/DSC_0012.jpg',
  '/gallery/DSC_0013.jpg',
  '/gallery/DSC_0025.jpg',
  '/gallery/DSC_0034.jpg',
  '/gallery/DSC_0037.jpg',
  '/gallery/DSC_0039.jpg',
  '/gallery/DSC_0040.jpg',
  '/gallery/DSC_0041.jpg',
  '/gallery/DSC_0048.jpg',
  '/gallery/DSC_0051.jpg',
  '/gallery/DSC_0053.jpg',
  '/gallery/DSC_0055.jpg',
  '/gallery/DSC_0056.jpg',
  '/gallery/DSC_0063.jpg',
  '/gallery/DSC_0064.jpg',
  '/gallery/DSC_0067.jpg',
  '/gallery/DSC_0069.jpg',
  '/gallery/DSC_0070.jpg',
  '/gallery/DSC_0071.jpg',
  '/gallery/DSC_0073.jpg',
  '/gallery/DSC_0074.jpg',
  '/gallery/DSC_0076.jpg',
  '/gallery/DSC_0094.jpg',
  '/gallery/DSC_0096.jpg',
  '/gallery/DSC_0111.jpg',
  '/gallery/DSC_0112.jpg',
  '/gallery/DSC_0116.jpg',
  '/gallery/DSC_0117.jpg',
  '/gallery/DSC_0123.jpg',
  '/gallery/DSC_0134.jpg',
  '/gallery/DSC_0140.jpg',
  '/gallery/DSC_0147.jpg',
  '/gallery/DSC_0154.jpg',
  '/gallery/DSC_0165.jpg',
  '/gallery/DSC_0166.jpg',
  '/gallery/DSC_0306.jpg',
  '/gallery/DSC_0309.jpg',
  '/gallery/DSC_0314.jpg',
  '/gallery/DSC_0320.jpg',
  '/gallery/IMG_0105.jpg',
  '/gallery/IMG_0106.jpg',
  '/gallery/IMG_0109.jpg',
  '/gallery/IMG_0122.jpg',
  '/gallery/IMG_0126.jpg',
  '/gallery/IMG_0129.jpg',
  '/gallery/IMG_0135.jpg',
  '/gallery/IMG_0136.jpg',
  '/gallery/IMG_0177.jpg',
  '/gallery/IMG_0178.jpg',
  '/gallery/IMG_0179.jpg',
];

// ─── TESTIMONIALS ─────────────────────────────────────────────────────────────
const t1 = "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&h=400&auto=format&fit=crop";
const t2 = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&h=400&auto=format&fit=crop";
const t3 = "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=400&h=400&auto=format&fit=crop";
const t4 = "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&h=400&auto=format&fit=crop";

export const testimonialsTable = [
  { name: 'SARAH JENKINS', role: 'CEO // OSEI DIGITAL',    text: 'nderu delivered a product that genuinely felt like art. the attention to both code quality and visual impact was extraordinary.', img: t1 },
  { name: 'MARCUS REED',   role: 'FOUNDER // REYES STUDIO', text: "working with nderu was seamless. the brand identity system he created has completely elevated our clients' perception.", img: t2 },
  { name: 'ELENA VANCE',   role: 'CTO // LUMINA TECH',      text: 'His architectural approach to SaaS scaling is unique. He understands both the engine and the chassis perfectly.', img: t3 },
  { name: 'JULIAN COLE',   role: 'VOICE // CREATIVE HUB',   text: 'A surgical eye for minimalism combined with high-performance execution. Nderu is a rare breed of developer.', img: t4 },
];

// ─── FAQ ──────────────────────────────────────────────────────────────────────
export const faqs = [
  { q: 'What services do you offer?',          a: 'Full-stack web development, UI/UX design, brand identity, SaaS architecture, and creative direction for digital-first products.' },
  { q: 'Do you work with international clients?', a: 'Yes — I work fully remotely and have collaborated with clients across the US, UK, Europe, and the rest of Africa.' },
  { q: 'What is your typical project timeline?',  a: 'Most projects run 2–8 weeks depending on scope. I prioritise clarity and speed without sacrificing quality.' },
  { q: 'How do I start working with you?',      a: "Send a brief over email or WhatsApp. I'll review and respond within 24 hours with a proposal and timeline." },
  { q: 'Do you offer ongoing maintenance?',     a: 'Absolutely. I offer monthly retainer packages covering hosting, updates, and feature additions.' },
];

// ─── SHUTTER SERVICES ─────────────────────────────────────────────────────────
export const shutterServices = [
  { id: 1, title: 'CREATIVE PORTRAITS', sub: '@ 150 USD' },
  { id: 2, title: 'CORPORATE SHOTS',    sub: '@ 50 USD / HR' },
  { id: 3, title: 'BIRTHDAY EVENTS',    sub: '@ 200 USD' },
  { id: 4, title: 'GRADUATION',         sub: '@ 180 USD' },
  { id: 5, title: 'STUDIO SESSIONS',    sub: '@ 120 USD' },
];

// ─── TECH STACK SERVICES ──────────────────────────────────────────────────────
export const techStackServices = [
  { id: 1, title: 'LARAVEL & PHP',        sub: 'BACKEND ARCHITECTURE' },
  { id: 2, title: 'VUE & REACT',          sub: 'FRONTEND STACK' },
  { id: 3, title: 'TYPESCRIPT & JS',      sub: 'DYNAMIC LOGIC' },
  { id: 4, title: 'TAILWIND & CSS',       sub: 'STYLING ENGINES' },
  { id: 5, title: 'MYSQL & POSTGRESQL',   sub: 'DATABASES' },
  { id: 6, title: 'DOCKER & GITHUB',      sub: 'DEVOPS / CI/CD' },
  { id: 7, title: 'HTML5',               sub: 'BASE STRUCTURE' },
];

// ─── SHUTTER ADS ──────────────────────────────────────────────────────────────
export const shutterAds = [
  { id: 1, tag: 'SHUTTER ELITE',   main: 'PORTRAIT RITUAL',  price: 'KSh 4,500',  btn: 'BOOK NOW', offer: '20% OFF RAW',       design: 'design-1' },
  { id: 2, tag: 'WEDDING SPECIAL', main: 'ETERNAL RITUAL',   price: 'KSh 45,000', btn: 'RESERVE',  offer: 'FREE ALBUM',        design: 'design-2' },
  { id: 3, tag: 'STREET STYLE',    main: 'URBAN RITUAL',     price: 'KSh 2,500',  btn: 'ENQUIRE',  offer: '15% OFF PRINTS',    design: 'design-3' },
  { id: 4, tag: 'PRO STUDIO',      main: 'COMMERCIAL VAULT', price: '@ 150 USD',  btn: 'QUOTE',    offer: 'PRIORITY POST',     design: 'design-4' },
  { id: 5, tag: 'GRADUATION',      main: 'LEGACY ARCHIVE',   price: 'KSh 3,500',  btn: 'SELECT',   offer: 'INTRO OFFER @ 10%', design: 'design-5' },
];

// ─── DEV ADS ──────────────────────────────────────────────────────────────────
export const devAds = [
  { id: 1, tag: 'Project Inquiry',    main: 'BRING YOUR VISION',   price: 'WORK WITH ME',         btn: 'INITIATE ENGAGEMENT', offer: 'SaaS // SYSTEMS // AI' },
  { id: 2, tag: 'Technical Core',     main: 'DOMAIN EXPERTISE',    price: 'FULL-STACK ARCHITECT',  btn: 'VIEW DEPLOYMENTS',    offer: 'Laravel // Vue // PHP' },
  { id: 3, tag: 'Cloud Architecture', main: 'SCALABLE SYSTEMS',    price: 'CLOUD NATIVE',          btn: 'EXPLORE STACK',       offer: 'Docker // PostgreSQL' },
  { id: 4, tag: 'AI Integration',     main: 'INTELLIGENT MODELS',  price: 'NEXT-GEN TECH',         btn: 'WORK WITH ME',        offer: 'TypeScript // React' },
];

// ─── SOFTWARE PROJECTS ────────────────────────────────────────────────────────
export const softwareProjects = [
  { id: 1, status: 'ARCHIVE', year: '2025', title: 'SCHOOL ENQUIRY SYSTEM',    cat: 'SCHOOL PROJECT',       desc: 'A school project architecture for academic institutions, designed to automate and streamline enquiry management.',                    tech: 'LARAVEL // VUE // MYSQL',        imgs: ['/src/assets/shutter/DSC_0025.jpg', '/src/assets/shutter/DSC_0012.jpg', '/src/assets/shutter/DSC_0034.jpg'], link: 'https://github.com/gayhonipeter26' },
  { id: 2, status: 'ARCHIVE', year: '2024', title: 'RETAIL POS',              cat: 'SCHOOL PROJECT',       desc: 'A comprehensive point of sale school project implementing offline concurrency and robust local data processing.',                      tech: 'TYPESCRIPT // ELECTRON // SQLITE', imgs: ['/src/assets/shutter/DSC_0034.jpg', '/src/assets/shutter/DSC_0011.jpg', '/src/assets/shutter/DSC_0013.jpg'], link: 'https://github.com/gayhonipeter26' },
  { id: 3, status: 'ARCHIVE', year: '2024', title: 'GAMING TIMER',            cat: 'UTILITY / SIDE PROJECT', desc: 'A precision-engineered free side project to track competitive gaming intervals.',                                                  tech: 'NATIVE JS // CSS3 // HTML5',     imgs: ['/src/assets/shutter/DSC_0094.jpg', '/src/assets/expertise.jpg', '/src/assets/shutter/DSC_0011.jpg'],             link: 'https://github.com/gayhonipeter26' },
  { id: 4, status: 'LIVE',    year: '2024', title: 'FAIRMAT SUPERMARKET',     cat: 'E-COMMERCE',           desc: 'A digital storefront and inventory management interface designed for Fairmat Supermarket.',                                           tech: 'VUE 3 // LARAVEL // TAILWIND',   imgs: ['/src/assets/Screenshot 2026-03-23 034328.png', '/src/assets/shutter/DSC_0012.jpg', '/src/assets/shutter/DSC_0034.jpg'], link: 'https://fairmat-supamaerket.vercel.app/' },
  { id: 5, status: 'LIVE',    year: '2024', title: 'AFFI STEAKS & PLATTERS',  cat: 'HOSPITALITY / UI',     desc: 'Modern web presence and seamless ordering interface for a premium steakhouse.',                                                        tech: 'HTML5 // CSS3 // NATIVE JS',     imgs: ['/src/assets/Screenshot 2026-03-14 142348.png', '/src/assets/shutter/DSC_0013.jpg', '/src/assets/expertise.jpg'],        link: 'https://github.com/gayhonipeter26/Affi-steaks-platters' },
  { id: 6, status: 'LIVE',    year: '2024', title: 'MATERIAL BITCH LUXURY',   cat: 'LUXURY E-COMMERCE',    desc: 'An elegant, high-end e-commerce frontend architecture for luxury fashion and accessories.',                                            tech: 'VUE 3 // SHOPIFY API // CSS',    imgs: ['/src/assets/Screenshot 2026-03-23 034418.png', '/src/assets/shutter/DSC_0011.jpg', '/src/assets/shutter/DSC_0094.jpg'],  link: 'https://material-bitch.vercel.app/' },
  { id: 7, status: 'LIVE',    year: '2024', title: 'JOB KIMANI PORTFOLIO',    cat: 'CREATIVE PORTFOLIO',   desc: 'A sleek, minimalist digital portfolio environment designed for a creative professional.',                                             tech: 'VUE 3 // ANIMATIONS // CSS',     imgs: ['/src/assets/Screenshot 2026-03-23 034626.png', '/src/assets/shutter/DSC_0025.jpg', '/src/assets/shutter/DSC_0011.jpg'], link: 'https://jobkimani.com' },
];

// ─── HMS DATA ─────────────────────────────────────────────────────────────────
export const hmsCoreModules = [
  { name: 'PATIENT RECORDS (EMR)',    desc: 'Complete electronic medical record management with visit history, diagnoses, and clinical notes.' },
  { name: 'OUTPATIENT MODULE',        desc: 'Consultation queuing, triage, vitals capture, and MOH 204B outpatient register generation.' },
  { name: 'LABORATORY & PHARMACY',   desc: 'Lab test ordering, result entry, drug dispensing, and inventory management.' },
  { name: 'BILLING & MPESA',          desc: 'Invoicing, receipt generation, insurance claims, and integrated MPESA payment processing.' },
  { name: 'MOH REPORTS (204A/B)',     desc: 'Auto-generated Ministry of Health standard reports in PDF and Word format.' },
  { name: 'ROLE-BASED ACCESS',        desc: 'Granular permissions for doctors, nurses, receptionists, pharmacists, and administrators.' },
  { name: 'MULTI-BRANCH SUPPORT',    desc: 'Scalable architecture supporting multiple facility locations under one system.' },
];

export const hmsMetrics = [
  { val: '15+',    lbl: 'Core Modules' },
  { val: 'MOH',    lbl: 'Compliant' },
  { val: '2024',   lbl: 'Live Deployment' },
  { val: 'MPESA',  lbl: 'Integrated' },
  { val: '99%',    lbl: 'Uptime Target' },
  { val: 'PHP/Vue', lbl: 'Tech Stack' },
];

export const coFounderRequirements = [
  { title: 'BUSINESS DEVELOPMENT ACUMEN',  desc: 'Proven ability to identify and close deals. You know how to walk into a clinic or hospital and articulate a compelling value proposition without technical jargon.' },
  { title: 'HEALTHCARE SECTOR NETWORK',    desc: 'Existing relationships with hospital administrators, clinic owners, or MOH officials in Kenya. A warm network accelerates everything.' },
  { title: 'ENTREPRENEURIAL GRIT',         desc: 'You have built or scaled something before — even informally. You understand that early-stage means rolling up your sleeves and doing whatever it takes.' },
  { title: 'OPERATIONAL LEADERSHIP',       desc: 'Capable of owning sales, client onboarding, support escalation, and day-to-day operations while the technical side continues to evolve.' },
  { title: 'FINANCIAL LITERACY',           desc: 'Comfortable reading a P&L, structuring pricing models, managing SaaS subscriptions, and pursuing grant or investor opportunities.' },
  { title: 'MISSION ALIGNMENT',            desc: 'You believe that better health infrastructure tools improve patient outcomes. This is not just a business — it is infrastructure for Kenyan healthcare.' },
];

// ─── SHUTTER SOCIALS ──────────────────────────────────────────────────────────
export const shutterSocials = [
  {
    platform: 'Instagram',
    url: 'https://www.instagram.com/shutterbebz_254?igsh=MWcyZnRkbmE1dWJoYg==',
    svg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>`,
  },
  {
    platform: 'TikTok',
    url: 'https://www.tiktok.com/@shutterbebz_254?_r=1&_t=ZS-93SHWHK7SgH',
    svg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg>`,
  },
  {
    platform: 'Threads',
    url: 'https://www.threads.net/@shutterbebz_254',
    svg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M16.142 2H7.858A5.858 5.858 0 0 0 2 7.858v8.284A5.858 5.858 0 0 0 7.858 22h8.284A5.858 5.858 0 0 0 22 16.142V7.858A5.858 5.858 0 0 0 16.142 2zm3.858 14.142A3.858 3.858 0 0 1 16.142 20H7.858A3.858 3.858 0 0 1 4 16.142V7.858A3.858 3.858 0 0 1 7.858 4h8.284A3.858 3.858 0 0 1 20 7.858v8.284z"/><path d="M12 7a5 5 0 1 0 5 5 5 5 0 0 0-5-5zm0 8a3 3 0 1 1 3-3 3 3 0 0 1-3 3z"/></svg>`,
  },
];

// ─── CERT DOCUMENTS ───────────────────────────────────────────────────────────
export const certList = [
  '/docs/cert-cisco.pdf',
  '/docs/cert-cisco2.pdf',
  '/docs/cert-cisco3.pdf',
  '/docs/cert-cisco4.pdf',
];
