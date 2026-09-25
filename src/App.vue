<script setup lang="ts">
import { ref, computed, watch, onMounted, onUnmounted } from 'vue';

// HIGH-FIDELITY ARCHIVAL PORTRAITS FOR VOICES (TRANSACTIONAL TRUST)
const t1 = "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&h=400&auto=format&fit=crop"; // Sarah (CEO)
const t2 = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&h=400&auto=format&fit=crop"; // Marcus (Founder)
const t3 = "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=400&h=400&auto=format&fit=crop"; // Elena (CTO)
const t4 = "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&h=400&auto=format&fit=crop"; // Julian (Voice)

const activeSectionIndex = ref(0);
const sections = ['hero', 'about', 'expertise', 'work', 'testimonials', 'contact'];
const sectionNames = ['HERO', 'ABOUT', 'EXPERTISE', 'WORK', 'VOICES', 'INQUIRY'];

const isGalleryOpen = ref(false);
const isBookingOpen = ref(false);

const toggleGallery = () => {
  isGalleryOpen.value = !isGalleryOpen.value;
};


const openBooking = () => { isBookingOpen.value = true; };
const closeBooking = () => { isBookingOpen.value = false; };
const isDevBookingOpen = ref(false);
const openDevBooking = () => { isDevBookingOpen.value = true; };
const closeDevBooking = () => { isDevBookingOpen.value = false; };

const isWorkWithMeOpen = ref(false);
const closeWorkWithMe = () => { isWorkWithMeOpen.value = false; };
const showAlert = (msg: string) => { window.alert(msg); };

const isDocViewerOpen = ref(false);
const isNavOpen = ref(false);
const activeDocType = ref('');
const currentCertIndex = ref(0);
const certList = [
  '/docs/cert-cisco.pdf',
  '/docs/cert-cisco2.pdf',
  '/docs/cert-cisco3.pdf',
  '/docs/cert-cisco4.pdf'
];

const touchStartX = ref(0);
const touchEndX = ref(0);

const openDoc = (type: string) => {
  activeDocType.value = type;
  isDocViewerOpen.value = true;
  currentCertIndex.value = 0; // Reset cert index
  document.body.style.overflow = 'hidden';
};
const closeDoc = () => {
  isDocViewerOpen.value = false;
  document.body.style.overflow = 'auto';
};

const nextCert = () => {
  currentCertIndex.value = (currentCertIndex.value + 1) % certList.length;
};
const prevCert = () => {
  currentCertIndex.value = (currentCertIndex.value - 1 + certList.length) % certList.length;
};

const handleTouchStart = (e: TouchEvent) => {
  touchStartX.value = e.changedTouches[0].screenX;
};
const handleTouchEnd = (e: TouchEvent) => {
  touchEndX.value = e.changedTouches[0].screenX;
  const threshold = 50;
  if (touchEndX.value + threshold < touchStartX.value) nextCert();
  if (touchEndX.value > touchStartX.value + threshold) prevCert();
};

const scrollToElement = (id: string) => {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' });
  }
};

const scrollToSection = (index: number) => {
  scrollToElement(sections[index]);
};

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

const showFloating = ref(false);
const showPortalFloating = ref(false);
const scrollY = ref(0);

const handleScroll = () => {
  showFloating.value = window.scrollY > 200;
  scrollY.value = window.scrollY;
  document.documentElement.style.setProperty('--scroll-y', window.scrollY + 'px');
};

const handlePortalScroll = (e: Event) => {
  const target = e.target as HTMLElement;
  showPortalFloating.value = target.scrollTop > 200;
};

// FAQ accordion state
const openFaq = ref<number | null>(null);
const toggleFaq = (i: number) => {
  openFaq.value = openFaq.value === i ? null : i;
};

const scrollToTopPortal = () => {
  const el = document.querySelector('.gallery-overlay');
  if (el) el.scrollTo({ top: 0, behavior: 'smooth' });
};
const faqs = [
  { q: 'What services do you offer?',       a: 'Full-stack web development, UI/UX design, brand identity, SaaS architecture, and creative direction for digital-first products.' },
  { q: 'Do you work with international clients?', a: 'Yes — I work fully remotely and have collaborated with clients across the US, UK, Europe, and the rest of Africa.' },
  { q: 'What is your typical project timeline?', a: 'Most projects run 2–8 weeks depending on scope. I prioritise clarity and speed without sacrificing quality.' },
  { q: 'How do I start working with you?',   a: 'Send a brief over email or WhatsApp. I\'ll review and respond within 24 hours with a proposal and timeline.' },
  { q: 'Do you offer ongoing maintenance?',  a: 'Absolutely. I offer monthly retainer packages covering hosting, updates, and feature additions.' },
];

// STATIC GALLERY — served from public/gallery/ (NOT bundled).
// Images were compressed from ~744 MB raw DSLR files → ~21 MB web-ready JPEGs
// using scripts/optimize-images.mjs (sharp, max 1920px, JPEG q82).
// To re-run compression: npm run optimize:images
const GALLERY_URLS = [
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

const galleryItems = ref(GALLERY_URLS.map((url, index) => ({
  id: index,
  img: url,
  isLoaded: false, // State for loading skeleton
})));

// PAGINATION LOGIC (DEPRECATED)


// LIGHTBOX LOGIC
const isLightboxOpen = ref(false);
const selectedPhotoIndex = ref(0);

const openPhoto = (index: number) => {
  selectedPhotoIndex.value = index;
  isLightboxOpen.value = true;
};

const closePhoto = () => { isLightboxOpen.value = false; };

const nextPhoto = () => {
  selectedPhotoIndex.value = (selectedPhotoIndex.value + 1) % galleryItems.value.length;
};

const prevPhoto = () => {
  selectedPhotoIndex.value = (selectedPhotoIndex.value - 1 + galleryItems.value.length) % galleryItems.value.length;
};

const currentPhoto = computed(() => galleryItems.value[selectedPhotoIndex.value]);



const mouseX = ref(0);
const mouseY = ref(0);
const handleMouseMove = (e: MouseEvent) => {
  mouseX.value = (e.clientX - window.innerWidth / 2) / 25;
  mouseY.value = (e.clientY - window.innerHeight / 2) / 25;
};

const highlightCredentials = ref(false);
const handleCVClick = () => {
  scrollToElement('work');
  highlightCredentials.value = true;
  
  // Mobile horizontal scroll support
  if (window.innerWidth <= 1024) {
    const grid = document.querySelector('.work-grid-staggered');
    if (grid) {
      grid.scrollTo({ left: grid.scrollWidth, behavior: 'smooth' });
    }
  }

  setTimeout(() => {
    highlightCredentials.value = false;
  }, 3000);
};

// SOFTWARE PORTAL LOGIC
const isSoftwarePortalOpen = ref(false);
const toggleSoftwarePortal = () => {
  isSoftwarePortalOpen.value = !isSoftwarePortalOpen.value;
  document.body.style.overflow = isSoftwarePortalOpen.value ? 'hidden' : 'auto';
};

// Reactive scroll lock — any modal/portal/overlay open = body locked
const isAnyModalOpen = computed(() =>
  isBookingOpen.value ||
  isDevBookingOpen.value ||
  isWorkWithMeOpen.value ||
  isDocViewerOpen.value ||
  isLightboxOpen.value ||
  isGalleryOpen.value ||
  isSoftwarePortalOpen.value ||
  isNavOpen.value
);

watch(isAnyModalOpen, (open) => {
  if (typeof document !== 'undefined') {
    document.body.style.overflow = open ? 'hidden' : '';
  }
});

const expandedProjects = ref<Record<number, boolean>>({});
const toggleProjectDetails = (id: number) => {
  expandedProjects.value[id] = !expandedProjects.value[id];
};

const softwareProjects = [
  { id: 1, status: 'ARCHIVE', year: '2025', title: 'SCHOOL ENQUIRY SYSTEM', cat: 'SCHOOL PROJECT', desc: 'A school project architecture for academic institutions, designed to automate and streamline enquiry management.', tech: 'LARAVEL // VUE // MYSQL', imgs: ['/gallery/DSC_0025.jpg', '/gallery/DSC_0012.jpg', '/gallery/DSC_0034.jpg'], link: 'https://github.com/gathoninderu26' },
  { id: 2, status: 'ARCHIVE', year: '2024', title: 'RETAIL POS', cat: 'SCHOOL PROJECT', desc: 'A comprehensive point of sale school project implementing offline concurrency and robust local data processing.', tech: 'TYPESCRIPT // ELECTRON // SQLITE', imgs: ['/gallery/DSC_0034.jpg', '/gallery/DSC_0011.jpg', '/gallery/DSC_0013.jpg'], link: 'https://github.com/gathoninderu26' },
  { id: 3, status: 'ARCHIVE', year: '2024', title: 'GAMING TIMER', cat: 'UTILITY / SIDE PROJECT', desc: 'A precision-engineered free side project to track competitive gaming intervals.', tech: 'NATIVE JS // CSS3 // HTML5', imgs: ['/gallery/DSC_0094.jpg', '/projects/expertise.jpg', '/gallery/DSC_0011.jpg'], link: 'https://github.com/gathoninderu26' },
  { id: 4, status: 'LIVE', year: '2024', title: 'FAIRMAT SUPERMARKET', cat: 'E-COMMERCE', desc: 'A digital storefront and inventory management interface designed for Fairmat Supermarket.', tech: 'VUE 3 // LARAVEL // TAILWIND', imgs: ['/projects/fairmat.png', '/gallery/DSC_0012.jpg', '/gallery/DSC_0034.jpg'], link: 'https://fairmat-supamaerket.vercel.app/' },
  { id: 5, status: 'LIVE', year: '2024', title: 'AFFI STEAKS & PLATTERS', cat: 'HOSPITALITY / UI', desc: 'Modern web presence and seamless ordering interface for a premium steakhouse.', tech: 'HTML5 // CSS3 // NATIVE JS', imgs: ['/projects/affi-steaks.png', '/gallery/DSC_0013.jpg', '/projects/expertise.jpg'], link: 'https://github.com/gathoninderu26/Affi-steaks-platters' },
  { id: 6, status: 'LIVE', year: '2024', title: 'MATERIAL BITCH LUXURY', cat: 'LUXURY E-COMMERCE', desc: 'An elegant, high-end e-commerce frontend architecture for luxury fashion and accessories.', tech: 'VUE 3 // SHOPIFY API // CSS', imgs: ['/projects/material-bitch.png', '/gallery/DSC_0011.jpg', '/gallery/DSC_0094.jpg'], link: 'https://material-bitch.vercel.app/' },
  { id: 7, status: 'LIVE', year: '2024', title: 'JOB KIMANI PORTFOLIO', cat: 'CREATIVE PORTFOLIO', desc: 'A sleek, minimalist digital portfolio environment designed for a creative professional.', tech: 'VUE 3 // ANIMATIONS // CSS', imgs: ['/projects/job-kimani.png', '/gallery/DSC_0025.jpg', '/gallery/DSC_0011.jpg'], link: 'https://jobkimani.com' }
];

const testimonialsTable = [
  { name: 'SARAH JENKINS', role: 'CEO // OSEI DIGITAL', text: 'nderu delivered a product that genuinely felt like art. the attention to both code quality and visual impact was extraordinary.', img: t1 },
  { name: 'MARCUS REED', role: 'FOUNDER // REYES STUDIO', text: 'working with nderu was seamless. the brand identity system he created has completely elevated our clients\' perception.', img: t2 },
  { name: 'ELENA VANCE', role: 'CTO // LUMINA TECH', text: 'His architectural approach to SaaS scaling is unique. He understands both the engine and the chassis perfectly.', img: t3 },
  { name: 'JULIAN COLE', role: 'VOICE // CREATIVE HUB', text: 'A surgical eye for minimalism combined with high-performance execution. Nderu is a rare breed of developer.', img: t4 }
];

const shutterServices = [
  { id: 1, title: 'CREATIVE PORTRAITS', sub: '@ 150 USD' },
  { id: 2, title: 'CORPORATE SHOTS', sub: '@ 50 USD / HR' },
  { id: 3, title: 'BIRTHDAY EVENTS', sub: '@ 200 USD' },
  { id: 4, title: 'GRADUATION', sub: '@ 180 USD' },
  { id: 5, title: 'STUDIO SESSIONS', sub: '@ 120 USD' }
];

const techStackServices = [
  { id: 1, title: 'LARAVEL & PHP', sub: 'BACKEND ARCHITECTURE' },
  { id: 2, title: 'VUE & REACT', sub: 'FRONTEND STACK' },
  { id: 3, title: 'TYPESCRIPT & JS', sub: 'DYNAMIC LOGIC' },
  { id: 4, title: 'TAILWIND & CSS', sub: 'STYLING ENGINES' },
  { id: 5, title: 'MYSQL & POSTGRESQL', sub: 'DATABASES' },
  { id: 6, title: 'DOCKER & GITHUB', sub: 'DEVOPS / CI/CD' },
  { id: 7, title: 'HTML5', sub: 'BASE STRUCTURE' }
];

const hmsCoreModules = [
  { name: 'PATIENT RECORDS (EMR)', desc: 'Complete electronic medical record management with visit history, diagnoses, and clinical notes.' },
  { name: 'OUTPATIENT MODULE', desc: 'Consultation queuing, triage, vitals capture, and MOH 204B outpatient register generation.' },
  { name: 'LABORATORY & PHARMACY', desc: 'Lab test ordering, result entry, drug dispensing, and inventory management.' },
  { name: 'BILLING & MPESA', desc: 'Invoicing, receipt generation, insurance claims, and integrated MPESA payment processing.' },
  { name: 'MOH REPORTS (204A/B)', desc: 'Auto-generated Ministry of Health standard reports in PDF and Word format.' },
  { name: 'ROLE-BASED ACCESS', desc: 'Granular permissions for doctors, nurses, receptionists, pharmacists, and administrators.' },
  { name: 'MULTI-BRANCH SUPPORT', desc: 'Scalable architecture supporting multiple facility locations under one system.' },
];

const hmsMetrics = [
  { val: '15+', lbl: 'Core Modules' },
  { val: 'MOH', lbl: 'Compliant' },
  { val: '2024', lbl: 'Live Deployment' },
  { val: 'MPESA', lbl: 'Integrated' },
  { val: '99%', lbl: 'Uptime Target' },
  { val: 'PHP/Vue', lbl: 'Tech Stack' },
];

const coFounderRequirements = [
  { title: 'BUSINESS DEVELOPMENT ACUMEN', desc: 'Proven ability to identify and close deals. You know how to walk into a clinic or hospital and articulate a compelling value proposition without technical jargon.' },
  { title: 'HEALTHCARE SECTOR NETWORK', desc: 'Existing relationships with hospital administrators, clinic owners, or MOH officials in Kenya. A warm network accelerates everything.' },
  { title: 'ENTREPRENEURIAL GRIT', desc: 'You have built or scaled something before — even informally. You understand that early-stage means rolling up your sleeves and doing whatever it takes.' },
  { title: 'OPERATIONAL LEADERSHIP', desc: 'Capable of owning sales, client onboarding, support escalation, and day-to-day operations while the technical side continues to evolve.' },
  { title: 'FINANCIAL LITERACY', desc: 'Comfortable reading a P&L, structuring pricing models, managing SaaS subscriptions, and pursuing grant or investor opportunities.' },
  { title: 'MISSION ALIGNMENT', desc: 'You believe that better health infrastructure tools improve patient outcomes. This is not just a business — it is infrastructure for Kenyan healthcare.' },
];

const shutterSocials = [
  { platform: 'Instagram', url: 'https://www.instagram.com/shutterbebz_254?igsh=MWcyZnRkbmE1dWJoYg==', svg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>` },
  { platform: 'TikTok', url: 'https://www.tiktok.com/@shutterbebz_254?_r=1&_t=ZS-93SHWHK7SgH', svg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg>` },
  { platform: 'Threads', url: 'https://www.threads.net/@shutterbebz_254', svg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M16.142 2H7.858A5.858 5.858 0 0 0 2 7.858v8.284A5.858 5.858 0 0 0 7.858 22h8.284A5.858 5.858 0 0 0 22 16.142V7.858A5.858 5.858 0 0 0 16.142 2zm3.858 14.142A3.858 3.858 0 0 1 16.142 20H7.858A3.858 3.858 0 0 1 4 16.142V7.858A3.858 3.858 0 0 1 7.858 4h8.284A3.858 3.858 0 0 1 20 7.858v8.284z"/><path d="M12 7a5 5 0 1 0 5 5 5 5 0 0 0-5-5zm0 8a3 3 0 1 1 3-3 3 3 0 0 1-3 3z"/></svg>` }
];

const shutterAds = ref([
  { id: 1, tag: 'SHUTTER ELITE', main: 'PORTRAIT RITUAL', price: 'KSh 4,500', btn: 'BOOK NOW', offer: '20% OFF RAW', design: 'design-1' },
  { id: 2, tag: 'WEDDING SPECIAL', main: 'ETERNAL RITUAL', price: 'KSh 45,000', btn: 'RESERVE', offer: 'FREE ALBUM', design: 'design-2' },
  { id: 3, tag: 'STREET STYLE', main: 'URBAN RITUAL', price: 'KSh 2,500', btn: 'ENQUIRE', offer: '15% OFF PRINTS', design: 'design-3' },
  { id: 4, tag: 'PRO STUDIO', main: 'COMMERCIAL VAULT', price: '@ 150 USD', btn: 'QUOTE', offer: 'PRIORITY POST', design: 'design-4' },
  { id: 5, tag: 'GRADUATION', main: 'LEGACY ARCHIVE', price: 'KSh 3,500', btn: 'SELECT', offer: 'INTRO OFFER @ 10%', design: 'design-5' }
]);
const leftAdIndex = ref(0);
const rightAdIndex = ref(1);
const adRotationTimer = ref<number | null>(null);
const shutterAdFade = ref(true);

const devAds = ref([
  { id: 1, tag: 'Project Inquiry',  main: 'BRING YOUR VISION',    price: 'WORK WITH ME',         btn: 'INITIATE ENGAGEMENT', offer: 'SaaS // SYSTEMS // AI' },
  { id: 2, tag: 'Technical Core',   main: 'DOMAIN EXPERTISE',      price: 'FULL-STACK ARCHITECT', btn: 'VIEW DEPLOYMENTS',     offer: 'Laravel // Vue // PHP'  },
  { id: 3, tag: 'Cloud Architecture', main: 'SCALABLE SYSTEMS',    price: 'CLOUD NATIVE',         btn: 'EXPLORE STACK',        offer: 'Docker // PostgreSQL'   },
  { id: 4, tag: 'AI Integration',   main: 'INTELLIGENT MODELS',    price: 'NEXT-GEN TECH',        btn: 'WORK WITH ME',         offer: 'TypeScript // React'    }
]);
const devLeftAdIndex = ref(0);
const devRightAdIndex = ref(1);
const devAdFade = ref(true);


// EXPERTISE SECTION DYNAMIC CAROUSEL (Photography Only)
const expertiseIndices = ref({ card1: 0 });
let expertiseTimer: number | null = null;

const rotateExpertise = () => {
  expertiseIndices.value.card1 = (expertiseIndices.value.card1 + 1) % galleryItems.value.length;
};

const softwareSearch = ref('');
const softwareFilter = ref('CURRENT');

const currentProjects = computed(() => {
  let filtered = softwareProjects.filter(p => p.status === 'LIVE');
  
  // CURRENT and ALL both show everything unfiltered by category
  if (softwareFilter.value !== 'ALL' && softwareFilter.value !== 'CURRENT') {
    filtered = filtered.filter(p => p.cat.includes(softwareFilter.value));
  }
  
  if (softwareSearch.value) {
    const q = softwareSearch.value.toLowerCase();
    filtered = filtered.filter(p => 
      p.title.toLowerCase().includes(q) || 
      p.cat.toLowerCase().includes(q) || 
      p.tech.toLowerCase().includes(q)
    );
  }
  
  return filtered;
});

const archiveProjects = computed(() => {
  let filtered = softwareProjects.filter(p => p.status === 'ARCHIVE');
  
  // CURRENT and ALL both show everything unfiltered by category
  if (softwareFilter.value !== 'ALL' && softwareFilter.value !== 'CURRENT') {
    filtered = filtered.filter(p => p.cat.includes(softwareFilter.value));
  }
  
  if (softwareSearch.value) {
    const q = softwareSearch.value.toLowerCase();
    filtered = filtered.filter(p => 
      p.title.toLowerCase().includes(q) || 
      p.cat.toLowerCase().includes(q) || 
      p.tech.toLowerCase().includes(q)
    );
  }
  
  return filtered;
});

onMounted(() => {
  const options = {
    root: null,
    rootMargin: '-30% 0px -30% 0px',
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const index = sections.indexOf(entry.target.id);
        if (index !== -1) {
          activeSectionIndex.value = index;
        }
      }
    });
  }, options);

  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el) observer.observe(el);
  });

  // AD ROTATION TIMER
  adRotationTimer.value = setInterval(() => {
    shutterAdFade.value = false;
    devAdFade.value = false;
    setTimeout(() => {
      leftAdIndex.value = (leftAdIndex.value + 1) % shutterAds.value.length;
      rightAdIndex.value = (rightAdIndex.value + 1) % shutterAds.value.length;
      shutterAdFade.value = true;
      
      devLeftAdIndex.value = (devLeftAdIndex.value + 1) % devAds.value.length;
      devRightAdIndex.value = (devRightAdIndex.value + 1) % devAds.value.length;
      devAdFade.value = true;
    }, 400); // Sync with fade
  }, 5000);

  // REVEAL OBSERVER
  const revealOptions = { threshold: 0.15 };
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, revealOptions);

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  window.addEventListener('scroll', handleScroll);
  window.addEventListener('mousemove', handleMouseMove);
  
  // Escape key global listener for fast dismissal
  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      if (isLightboxOpen.value) { closePhoto(); return; }
      if (isBookingOpen.value) { closeBooking(); return; }
      if (isDevBookingOpen.value) { closeDevBooking(); return; }
      if (isWorkWithMeOpen.value) { closeWorkWithMe(); return; }
      if (isDocViewerOpen.value) { closeDoc(); return; }
      if (isNavOpen.value) { isNavOpen.value = false; return; }
      if (isSoftwarePortalOpen.value) { isSoftwarePortalOpen.value = false; return; }
      if (isGalleryOpen.value) { isGalleryOpen.value = false; return; }
    }
  };
  window.addEventListener('keydown', handleKeyDown);

  // Start expertise carousel
  expertiseTimer = window.setInterval(rotateExpertise, 4000);

  onUnmounted(() => {
    observer.disconnect();
    if (expertiseTimer) clearInterval(expertiseTimer);
    window.removeEventListener('scroll', handleScroll);
    window.removeEventListener('mousemove', handleMouseMove);
    window.removeEventListener('keydown', handleKeyDown);
  });
});
</script>

<template>
  <div class="portfolio-container">
    <main>
      <header class="hero" id="hero">
        <nav class="navbar" aria-label="Main Navigation">
          <div class="logo-wrapper">
            <img src="./assets/logo.png" class="brand-logo-nav" alt="Nderu Gathoni Logo" />
            <div class="logo">NDERU GATHONI</div>
          </div>

          <!-- Center Section Nav (Hidden on Mobile, replaced by sheet) -->
          <div class="section-nav-main desktop-only">
            <div 
              v-for="(section, index) in sections" 
              :key="section"
              class="snav-item"
              :class="{ active: activeSectionIndex === index }"
              @click="scrollToSection(index)"
              :aria-label="'Navigate to ' + sectionNames[index]"
              :title="'Go to ' + sectionNames[index]"
            >
              <span class="snav-index">(0{{ index + 1 }})</span>
              <span class="snav-label">{{ sectionNames[index] }}</span>
            </div>
          </div>

          <!-- Mobile Nav Toggle (Surgical Cross) -->
          <div class="mobile-nav-toggle" role="button" tabindex="0" :aria-expanded="isNavOpen" aria-label="Toggle navigation menu" @keydown.enter="isNavOpen = !isNavOpen" @click="isNavOpen = !isNavOpen" :class="{ open: isNavOpen }">
            <span class="nav-cross-v"></span>
            <span class="nav-cross-h"></span>
          </div>
        </nav>

        <!-- High-Fidelity Nav Sheet (Mobile Only) -->
        <Teleport to="body">
          <Transition name="sheet">
            <div v-if="isNavOpen" class="nav-sheet">
              <div class="sheet-close-hitbox" @click="isNavOpen = false"></div>
              <div class="nav-list-v2">
                <div 
                  v-for="(section, index) in sections" 
                  :key="section"
                  class="d-nav-item"
                  @click="scrollToSection(index); isNavOpen = false"
                >
                  <span class="d-num">0{{ index + 1 }}</span>
                  <span class="d-label">{{ sectionNames[index] }}</span>
                </div>

                <!-- Archival Close Button -->
                <div class="sheet-close-btn" role="button" tabindex="0" aria-label="Close navigation sheet" @keydown.enter="isNavOpen = false" @click="isNavOpen = false">
                  <span class="close-label">CLOSE</span>
                </div>
              </div>
            </div>
          </Transition>
        </Teleport>

        <!-- Creative Background Layer -->
        <div class="hero-bg">
          <span class="hb hb-top-left" :style="{ transform: `translate(${mouseX}px, ${mouseY}px)` }">37.7749° N, 122.4194° W</span>
          <span class="hb hb-top-right" :style="{ transform: `translate(${-mouseX}px, ${-mouseY}px)` }">ク リ エ イ テ ィ ブ</span>
          <span class="hb hb-cross hb-cross-1" :style="{ transform: `translate(${mouseX * 0.5}px, ${mouseY * 0.5}px)` }">✕</span>
          <span class="hb hb-cross hb-cross-2" :style="{ transform: `translate(${-mouseX * 0.5}px, ${-mouseY * 0.5}px)` }">✕</span>
          <span class="hb hb-cross hb-cross-3" :style="{ transform: `translate(${mouseX * 0.8}px, ${mouseY * 1.2}px)` }">○</span>
          <span class="hb hb-mid-left" :style="{ transform: `translate(${-mouseX * 0.3}px, ${mouseY * 0.3}px)` }">FULL STACK <br> DEVELOPER</span>
          <span class="hb hb-mid-right" :style="{ transform: `translate(${mouseX * 0.3}px, ${-mouseY * 0.3}px)` }">VISUAL <br> DESIGN</span>
          <span class="hb hb-word-1" :style="{ transform: `translate(${mouseX * 1.5}px, 0)` }">SOFTWARE</span>
          <span class="hb hb-word-2" :style="{ transform: `translate(${-mouseX * 1.5}px, 0)` }">IDENTITY</span>
          <span class="hb hb-word-3" :style="{ transform: `translate(0, ${mouseY * 2}px)` }">PHOTOGRAPHY</span>
          <span class="hb hb-bottom-left" :style="{ transform: `translate(${mouseX * 0.2}px, ${mouseY * 0.2}px)` }">EST. 2019 — NAIROBI, KE</span>
          <span class="hb hb-bottom-right" :style="{ transform: `translate(${-mouseX * 0.2}px, ${-mouseY * 0.2}px)` }">©2024</span>
          <div class="hb-line hb-line-h1"></div>
          <div class="hb-line hb-line-h2"></div>
          <div class="hb-line hb-line-v1"></div>
          <div class="hb-dot-grid"></div>
        </div>

        <!-- Ambient background ring -->
        <div class="hero-ring"></div>

        <div class="main-title-container reveal">
          <!-- SEO: H1 -->
          <h1 style="position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); border: 0;">Nderu Gathoni | Full-Stack Architect & Visual Designer</h1>
          
          <!-- HEADER: SLOW ATMOSPHERIC DRIFT -->
          <div class="title-meta" 
               :style="{ 
                 transform: `translateX(${-scrollY * 0.05}px)`,
                 marginLeft: '-4vw'
               }">
            <div class="meta-line"></div>
            INSIDE THE ARCHIVE //
          </div>
          
          <!-- PRIMARY: HIGH-CONTRAST LEFT DRIFT -->
          <div class="title-line s-outline" 
               :style="{ 
                 transform: `translateX(${-scrollY * 0.22}px) translateY(${scrollY * 0.05}px)`,
                 marginLeft: '-4vw'
               }">
            NDERU
          </div>

          <!-- SECONDARY: CLEAN RIGHT DRIFT (CENTERED DEPTH) -->
          <div class="title-line s-solid" 
               :style="{ 
                 transform: `translateX(${scrollY * 0.12}px) translateY(${-scrollY * 0.02}px)`,
                 marginLeft: '10vw'
               }">
            GATHONI
          </div>

          <!-- TAG & FOOTER ROW: Symmetrically Anchored Metadata -->
          <div class="title-meta-base-row reveal">
            <!-- FOOTER: STABILIZED BASE META (CENTERED QUAD) -->
            <div class="hero-footer-label-v2" 
                 :style="{ 
                   transform: `translateX(${-scrollY * 0.05}px)`
                 }">
                <div class="hf-line-1">SWE</div>
                <div class="hf-sep desktop-only">//</div>
                <div class="hf-line-2">PHOTOGRAPHER</div>
                <div class="hf-sep desktop-only">//</div>
                <div class="hf-line-3">DESIGNER</div>
                <div class="hf-sep desktop-only">//</div>
                <div class="hf-line-4">26</div>
            </div>

            <!-- TAG: FAST ACCELERATED FAR-RIGHT DRIFT (RIGHT) -->
            <div class="title-line s-solid official-tag" 
                 :style="{ 
                   transform: `translateX(${scrollY * 0.25}px)`
                 }">
              .OFFICIAL
            </div>
          </div>

          <!-- Mobile Hero CTA (Triangle Stack - Base) -->
          <div class="hero-mobile-cta" style="flex-direction: column; gap: 15px;">
            <button class="shop-now" @click="scrollToElement('work')">ARCHIVE</button>
          </div>
        </div>

        <div class="hero-left-sidebar desktop-only" style="gap: 20px;">
          <button class="shop-now" @click="scrollToElement('work')" aria-label="View my work archive" title="Explore my work archive">ARCHIVE</button>
        </div>
      </header>



      <section class="about-section" id="about">
        <!-- SIDE WORDS -->
        <div class="hero-bg" style="opacity: 0.5;">
          <span class="hb hb-top-left">IDENTITY // 01</span>
          <span class="hb hb-mid-right">BRAND <br> PHILOSOPHY</span>
          <span class="hb hb-word-3">ARCHITECTURE</span>
        </div>

        <!-- ABSOLUTE VERTICAL LABEL -->
        <div class="testi-vertical-side-label" style="left: 60px; top: 180px;">STORY // 01</div>

        <div class="about-stack-container reveal">
          <!-- SECTION HEADER: High-Fidelity Unified Alignment -->
          <div class="section-header-archival reveal" style="align-items: center; text-align: center; margin: 0 auto 100px;">
            <div class="section-brand-tag">STORY // 01</div>
            <h2 class="section-title-archival">THE <i>MASTER</i> BRAND //</h2>
            <div class="section-rule-archival"></div>
          </div>

          <div class="about-cards-row">
            <!-- BACKGROUND CARD (PORTRAIT) -->
            <div class="about-card about-card-visual">
              <img src="./assets/WhatsApp Image 2026-03-20 at 1.17.31 PM.jpeg" alt="Nderu Gathoni Portrait - Architectural Profile" class="about-stack-portrait" loading="lazy" decoding="async" />
              <div class="card-outline-label">NDERU GATHONI // ARCHITECT</div>
            </div>

            <!-- MAIN CARD (BIO + NESTED STATS) -->
            <div class="about-card about-card-bio">
              <div class="p-badge" style="margin-bottom: 25px;">ABOUT NDERU</div>
              <h2 class="about-heading" style="margin: 0; padding: 0; font-size: inherit;">THE <i>MASTER</i> BRAND //</h2>
              <p class="p-desc">
                Architecting digital experiences at the nexus of high-performance code and architectural minimalism. <br><br>
                My journey has scaled from the vibrant creative hubs of Nairobi to a global digital nomadism, where I bridge the gap between complex software systems and visceral brand storytelling. <br><br>
                I specialize in the 'structural aesthetics' of technology—where every line of Rust or Vue.js must possess both mathematical precision and architectural intent. My mission is to build software that doesn't just function, but commands space.
              </p>
              
              <div class="about-skill-stack">
                <span class="skill-chip">PYTHON // RUST</span>
                <span class="skill-chip">VUE.JS // TYPESCRIPT</span>
                <span class="skill-chip">AWS // SYSTEM ARCH</span>
                <span class="skill-chip">FIGMA // VISUALS</span>
              </div>

              <button class="about-cta" aria-label="Explore full CV" title="View Nderu Gathoni's full curriculum vitae" @click="handleCVClick">EXPLORE FULL CV // →</button>

              <!-- NESTED STATS CARD (ANCHORED TO BIO CORNER) -->
              <div class="about-card-stats">
                <div class="stat-row">
                  <span class="stat-num">05</span>
                  <span class="stat-text">YEARS <br> EXP.</span>
                </div>
                <div class="stat-divider"></div>
                <div class="stat-row">
                  <span class="stat-num">40+</span>
                  <span class="stat-text">SHIPPED <br> BUILDS.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- TRIPTYCH EXPERTISE SECTION: Using the requested 3-card structure with current design logic -->
      <section class="expertise-v2-section" id="expertise">
        <!-- SIDE WORDS -->
        <div class="hero-bg" style="opacity: 0.3;">
          <span class="hb hb-top-right">TECHNICAL MASTERY</span>
          <span class="hb hb-mid-left">MASTERY <br> ARCHIVE</span>
          <span class="hb hb-word-1">ENGINEERING</span>
        </div>

        <!-- ABSOLUTE VERTICAL LABEL -->
        <div class="testi-vertical-side-label" style="left: 60px; top: 120px;">EXPERTISE // 02</div>

        <div class="expertise-v2-container">
          <div class="section-header-archival reveal" style="align-items: center; text-align: center;">
             <div class="section-brand-tag">EXPERTISE // 02</div>
             <h2 class="section-title-archival">MY <i>EXPERTISE.</i></h2>
             <div class="section-rule-archival"></div>
          </div>

          <div class="expertise-triptych">
            <!-- CARD 1: PHOTOGRAPHY (DYNAMIC ROTATOR) -->
            <div class="expertise-triptych-item reveal">
              <div class="triptych-card side-card">
                <div class="t-card-inner" style="height: 500px;">
                  <!-- DYNAMIC TEXTURE OVERLAY -->
                  <div class="t-card-texture-overlay" style="background-image: url('https://i.pinimg.com/originals/44/b3/a8/44b3a8cc8b09fa2bc90d7417f7fe697d.jpg');"></div>
                  
                  <transition name="fade-in-blur" mode="out-in">
                    <img :key="expertiseIndices.card1" :src="galleryItems[expertiseIndices.card1].img" :alt="'Photography example ' + (expertiseIndices.card1 + 1)" loading="lazy" decoding="async" />
                  </transition>
                  <div class="t-card-overlay-v3">
                    <div class="overlay-meta-v2">
                      <span class="work-id" style="color: rgba(255,255,255,0.6); opacity: 0.8;">01 / VISUALS</span>
                      <h3 class="work-title" style="font-size: 26px; line-height: 1.1; margin-top: 10px; color: #fff;">PHOTOGRAPHY</h3>
                      <div class="work-id" style="margin-top: 15px; color: rgba(255,255,255,0.4);">
                        SONY A7IV // ADOBE LIGHTROOM // CAPTURE ONE
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- CARD 2 (CORE): SOFTWARE ENGINEERING (STATIC) -->
            <div class="expertise-triptych-item reveal reveal-delay-1">
              <div class="triptych-card center-card">
                <div class="t-card-inner" style="height: 600px;">
                  <img src="https://i.pinimg.com/1200x/ed/fd/20/edfd209b0875edcef3d499e51da76955.jpg" alt="Software Engineering expertise" loading="lazy" decoding="async" />
                  <div class="t-card-overlay-v3">
                    <div class="overlay-meta-v2">
                      <span class="work-id" style="color: rgba(255,255,255,0.6); opacity: 0.8;">02 / ARCHITECTURE</span>
                      <h3 class="work-title" style="font-size: 26px; line-height: 1.1; margin-top: 10px; color: #fff;">SOFTWARE<br>ENGINEERING</h3>
                      <div class="work-id" style="margin-top: 15px; color: rgba(255,255,255,0.4);">
                        RUST // VUE 3 // TYPESCRIPT // AWS // K8S
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- CARD 3: DESIGN (STATIC) -->
            <div class="expertise-triptych-item reveal reveal-delay-2">
              <div class="triptych-card side-card">
                <div class="t-card-inner" style="height: 500px;">
                  <img src="./assets/1700809f2942db6b5802ad3d18feacb6.jpg" alt="Design Architecture expertise" loading="lazy" decoding="async" />
                  <div class="t-card-overlay-v3">
                    <div class="overlay-meta-v2">
                      <span class="work-id" style="color: rgba(255,255,255,0.6); opacity: 0.8;">03 / CREATIVE</span>
                      <h3 class="work-title" style="font-size: 26px; line-height: 1.1; margin-top: 10px; color: #fff;">DESIGN<br>WEBSITE & ARTS</h3>
                      <div class="work-id" style="margin-top: 15px; color: rgba(255,255,255,0.4);">
                        FIGMA // ADOBE CREATIVE SUITE // UI ARCHITECTURE
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Scroll CTA below images -->
          <button class="expertise-v2-cta" style="margin-top: 60px;" aria-label="View Project Repository" title="Explore my software project repository" @click="scrollToElement('work')">EXPLORE REPOSITORY // →</button>
        </div>
      </section>

      <!-- MY WORK SECTION (CASCADING GRID) -->
      <section class="work-section" id="work">
        <div class="work-container-v2">
          <!-- SIDE WORDS: Modern Atmospheric Archive -->
          <div class="hero-bg" style="opacity: 0.3;">
            <span class="hb hb-top-left">CULTURAL // 03</span>
            <span class="hb hb-top-right">SELECTED <br> WORKS</span>
            <span class="hb hb-word-2">ARCHIVE</span>
          </div>

          <!-- ABSOLUTE VERTICAL LABEL -->
          <div class="testi-vertical-side-label" style="left: 60px; top: 120px;">ARCHIVES // 03</div>

          <div class="section-header-archival reveal" style="align-items: center; text-align: center; margin: 0 auto 100px;">
            <div class="section-brand-tag">ARCHIVES // 03</div>
            <h2 class="section-title-archival">ENJOY <i>ARCHIVES.</i></h2>
            <div class="section-rule-archival"></div>
          </div>
          
          <div class="work-grid-staggered">
            <!-- Project 1 (SHUTTER BEBZ PORTAL) -->
            <div class="work-item item-1 reveal" @click="toggleGallery" style="cursor: pointer;">
              <div class="work-item-inner">
                <div class="work-flag">
                  <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M17 3H7c-1.1 0-2 .9-2 2v16l7-3 7 3V5c0-1.1-.9-2-2-2z"/></svg>
                </div>
                <img src="./assets/7d48c46fbce1547aaac21d20e7030f00~tplv-tiktokx-cropcenter_1080_1080 copy.jpeg" alt="Shutter Bebz Photography Portfolio" class="work-img-staggered" loading="lazy" decoding="async" />
                <div class="work-meta">
                  <span class="work-id">01 / PRO-ARTS</span>
                  <h3 class="work-title">SHUTTER BEBZ PHOTOGRAPHY</h3>
                </div>
                <!-- Hint to click -->
                <div class="p-badge-light" style="position: absolute; bottom: -30px; right: 0; font-size: 10px; opacity: 0.6; letter-spacing: 2px;">
                  VIEW FULL GALLERY →
                </div>
              </div>
            </div>
            
            <!-- Project 2 (Middle) -->
            <div class="work-item item-2 reveal reveal-delay-1" @click="toggleSoftwarePortal" style="cursor: pointer;">
              <div class="work-item-inner">
                <div class="work-flag">
                  <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M17 3H7c-1.1 0-2 .9-2 2v16l7-3 7 3V5c0-1.1-.9-2-2-2z"/></svg>
                </div>
                <img src="https://i.pinimg.com/736x/5b/5b/3e/5b5b3e1fe311048c8609ab334bb25455.jpg" alt="Web & SaaS Architecture Projects" class="work-img-staggered" loading="lazy" decoding="async" />
                <div class="work-meta">
                  <span class="work-id">02 / SOFTWARE DEVELOPMENT</span>
                  <h3 class="work-title">WEB & SaaS ARCHITECTURE</h3>
                </div>
                <!-- Hint to click -->
                <div class="p-badge-light" style="position: absolute; bottom: -30px; right: 0; font-size: 10px; opacity: 0.6; letter-spacing: 2px;">
                  EXPLORE PROJECTS →
                </div>
              </div>
            </div>
            
            <!-- Project 3 (CREDIENTIALS: Diagonal Split) -->
            <div class="work-item item-3 reveal reveal-delay-2" :class="{ 'neon-highlight': highlightCredentials }">
              <div class="work-item-inner">
                <div class="work-flag">
                  <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M17 3H7c-1.1 0-2 .9-2 2v16l7-3 7 3V5c0-1.1-.9-2-2-2z"/></svg>
                </div>
                
                <!-- DIAGONAL DUAL PORTAL -->
                <div class="diagonal-split-container">
                  <div class="diag-half cv" @click="openDoc('CV')" aria-label="Open CV document" title="View my Curriculum Vitae">
                    <div class="diag-label">CV</div>
                  </div>
                  <div class="diag-half certifications" @click="openDoc('CERTIFICATIONS')" aria-label="Open Certifications document" title="View my Certifications">
                    <div class="diag-label">CERTIFICATIONS</div>
                  </div>
                </div>

                <div class="work-meta">
                  <span class="work-id">03 / CREDENTIALS</span>
                  <h3 class="work-title">MASTER ARCHIVE</h3>
                </div>
              </div>
            </div>
          </div>
        
          <div class="work-footer-rule"></div>
          <div class="work-quote-footer">
            <p class="work-quote">"design is not just what it looks like and feels like. design is how it works."</p>
            <span class="work-author">— STEVE JOBS</span>
          </div>
        </div>
      </section>

      <!-- TESTIMONIALS SECTION (CASCADING) -->
      <section class="testimonials-section" id="testimonials">
        <div class="hero-bg">
          <span class="hb hb-top-left" :style="{ transform: `translate(${mouseX}px, ${mouseY}px)` }">GLOBAL TRUST</span>
          <span class="hb hb-top-right" :style="{ transform: `translate(${-mouseX}px, ${-mouseY}px)` }">37.75 N // 122.42 W</span>
          <span class="hb hb-mid-left" :style="{ transform: `translate(${-mouseX * 0.4}px, ${mouseY * 0.4}px)` }">CLIENT <br> MESSAGES</span>
          <span class="hb hb-mid-right" :style="{ transform: `translate(${mouseX * 0.4}px, ${-mouseY * 0.4}px)` }">VOICE INDEX v3.2</span>
          <span class="hb hb-word-2" :style="{ transform: `translate(${-mouseX * 1.5}px, 0)` }">VOICES</span>
          <span class="hb hb-bottom-left" :style="{ transform: `translate(${mouseX}px, ${mouseY}px)` }">EST. 2024</span>
          <span class="hb hb-bottom-right" :style="{ transform: `translate(${-mouseX}px, ${-mouseY}px)` }">TESTIMONY</span>
        </div>
        <div class="section-header-archival reveal" style="align-items: center; text-align: center; margin: 0 auto 100px;">
          <div class="section-brand-tag">VOICES // 04</div>
          <h2 class="section-title-archival">ENJOY <i>WORDS.</i></h2>
          <div class="section-rule-archival"></div>
        </div>
        
        <div class="testi-grid-salsa-wrapper reveal">
          <div class="testi-vertical-side-label">VOICES // 04</div>
          <div class="testi-grid-salsa">
            <div v-for="(t, i) in testimonialsTable" :key="i" :class="['testi-salsa-card', `t-salsa-color-${i+1}`]">
              <div class="t-salsa-upper">
                <div class="t-salsa-vertical">VOICE // 0{{i+1}}</div>
                <div class="t-salsa-img-wrap">
                  <img :src="t.img" :alt="'Portrait of ' + t.name" class="t-salsa-portrait" loading="lazy" decoding="async" />
                </div>
                <div class="t-salsa-shelf"></div>
                <div class="t-salsa-rating">
                  <span v-for="n in 5" :key="n" class="salsa-star">★</span>
                </div>
              </div>
              <div class="t-salsa-content">
                <div class="t-salsa-info">
                  <span class="t-salsa-name">{{ t.name }}</span>
                  <span class="t-salsa-role">{{ t.role }}</span>
                </div>
                <p class="t-salsa-text">"{{ t.text }}"</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- UNIFIED INQUIRY HUB: CASCADING DESIGN (MATCHES TESTIMONIALS) -->
      <section class="inquiry-section" id="contact">
        <!-- SIDE WORDS: Unified Atmospheric Metadata -->
        <div class="hero-bg">
          <span class="hb hb-top-left" :style="{ transform: `translate(${mouseX}px, ${mouseY}px)` }">PROJECT COMMENCE</span>
          <span class="hb hb-top-right" :style="{ transform: `translate(${-mouseX}px, ${-mouseY}px)` }">24HR RESPONSE</span>
          <span class="hb hb-mid-left" :style="{ transform: `translate(${-mouseX * 0.4}px, ${mouseY * 0.4}px)` }">CONNECTION <br> ARCHIVE</span>
          <span class="hb hb-mid-right" :style="{ transform: `translate(${mouseX * 0.4}px, ${-mouseY * 0.4}px)` }">DIGITAL <br> CONNECTION</span>
          <span class="hb hb-word-3" :style="{ transform: `translate(0, ${mouseY * 2}px)` }">INITIATE</span>
          <span class="hb hb-bottom-left" :style="{ transform: `translate(${mouseX}px, ${mouseY}px)` }">EST. 2024</span>
          <span class="hb hb-bottom-right" :style="{ transform: `translate(${-mouseX}px, ${-mouseY}px)` }">FINALIZE</span>
        </div>

        <div class="section-header-archival reveal" style="align-items: center; text-align: center; margin: 0 auto 80px;">
          <div class="section-brand-tag">INQUIRY // 05</div>
          <h2 class="section-title-archival">COMMENCE <i>PROJECT.</i></h2>
          <div class="section-rule-archival"></div>
        </div>

        <div class="testi-grid-salsa-wrapper reveal">
          <div class="testi-vertical-side-label">INQUIRY // 05</div>
          <div class="testi-grid-creative-inquiry" style="width: 100%; padding: 0;">
            <!-- CARD 1: FAQ (MODERN ARCHIVE STYLE) -->
            <div class="testi-card-creative inquiry-card-1" style="display: flex;">
              <div class="t-salsa-vertical" style="height: 100%;">FAQ HUB // 01</div>
              <div class="t-card-body-creative" style="padding: 20px; flex: 1;">
                <div class="p-badge" style="margin-bottom: 25px;">KNOWLEDGE BASE</div>
                <h2 class="contact-split-title" style="font-size: 24px;">COMMON <i>QUERIES.</i></h2>
                
                <div class="faq-list-v3" style="margin-top: 25px;">
                  <div 
                    v-for="(item, i) in faqs" 
                    :key="i" 
                    class="faq-item-v3"
                    :class="{ open: openFaq === i }"
                    @click="toggleFaq(i)"
                  >
                    <div class="faq-q-row">
                      <span class="faq-q-text-v3">// {{ item.q }}</span>
                      <span class="faq-plus">{{ openFaq === i ? '−' : '+' }}</span>
                    </div>
                    <div class="faq-a-v3" v-show="openFaq === i">{{ item.a }}</div>
                  </div>
                </div>
              </div>
            </div>

            <!-- CARD 2: FORM (SPLIT CONTACT HUB) -->
            <div class="testi-card-creative inquiry-card-2 contact-split-card">
              <div class="contact-split-col contact-info-panel" style="border-right: 1px solid rgba(255,255,255,0.05);">
                <div class="p-badge" style="margin-bottom: 25px;">CONNECT</div>
                <h2 class="contact-split-title">GET IN <i>TOUCH.</i></h2>
                <p class="contact-split-desc">
                  Have a question, project idea, or need support? We're here to help. <br>
                  Fill out the form below and my team will get back to you shortly.
                </p>

                <div class="contact-split-items">
                  <div class="split-item">
                    <div class="split-icon">
                      <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
                    </div>
                    <div class="split-text">
                      <span class="split-label">EMAIL US</span>
                      <span class="split-val">NDERU@ARCHITECT.TECH</span>
                    </div>
                  </div>
                  <div class="split-item">
                    <div class="split-icon">
                      <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16"><path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>
                    </div>
                    <div class="split-text">
                      <span class="split-label">CALL US</span>
                      <span class="split-val">0718574798</span>
                    </div>
                  </div>
                  <div class="split-item">
                    <div class="split-icon">
                      <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 010-5 2.5 2.5 0 010 5z"/></svg>
                    </div>
                    <div class="split-text">
                      <span class="split-label">VISIT US</span>
                      <span class="split-val">NAIROBI, KENYA</span>
                    </div>
                  </div>
                </div>
              </div>

              <div class="contact-split-col contact-form-panel">
                <form @submit.prevent>
                  <div class="form-row-split">
                    <div class="form-group-split">
                      <label>Full Name</label>
                      <input type="text" placeholder="Your Name" aria-label="Enter your full name" />
                    </div>
                    <div class="form-group-split">
                      <label>Email</label>
                      <input type="email" placeholder="john@example.com" aria-label="Enter your professional email" />
                    </div>
                  </div>
                  <div class="form-group-split">
                    <label>Message</label>
                    <textarea placeholder="Your Message here..." aria-label="Enter project details or brief" rows="5"></textarea>
                  </div>
                  <button type="submit" class="contact-split-btn" aria-label="Initiate engagement" title="Send your project inquiry">
                    SEND MESSAGE
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

    </main>

    <!-- SHUTTER BEBZ FULLSCREEN OVERLAY -->
    <Teleport to="body">
      <Transition name="gallery-anim">
        <div class="gallery-overlay" v-if="isGalleryOpen" @scroll="handlePortalScroll">
          <button class="close-gallery" @click="toggleGallery" aria-label="Close gallery" title="Close Shutter Bebz Photography gallery">[ CLOSE ✕ ]</button>
          <section class="shutter-section" id="shutter">
            <div class="gallery-banner-savage">
              <div class="savage-inner">
                <!-- LEFT BLOCK -->
                <div class="s-b-block s-b-left">
                  <div class="savage-ad-wrap" :class="{ 'ad-visible': shutterAdFade }">
                    <div class="s-b-tag">{{ shutterAds[leftAdIndex].tag }}</div>
                    <h2 class="s-b-main" v-html="shutterAds[leftAdIndex].main.replace(' ', '<br><span class=\'white-t\'>') + '</span>'"></h2>
                    <div class="s-b-footer">
                      <span class="s-price">{{ shutterAds[leftAdIndex].price }}</span>
                      <button class="s-btn-book" @click="openBooking">{{ shutterAds[leftAdIndex].btn }} &rarr;</button>
                    </div>
                  </div>
                </div>

                <!-- CENTER BRAND CAPSULE -->
                <div class="s-b-block s-b-center">
                  <div class="s-b-top-meta">
                    <svg class="loc-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                    <span>KIKUYU TOWN // NAIROBI, KENYA</span>
                  </div>
                  <h2 class="savage-main-brand">SHUTTER BEBZ<br><span class="white-t">PHOTOGRAPHY.</span></h2>
                  <div class="s-b-metrics-row">
                    <div class="metric-item">
                      <span class="m-val">EST. 2021</span>
                      <span class="m-lbl">ARCHIVAL DEBUT</span>
                    </div>
                    <div class="metric-sep"></div>
                    <div class="metric-item">
                      <span class="m-val">500+</span>
                      <span class="m-lbl">RITUALS</span>
                    </div>
                    <div class="metric-sep"></div>
                    <div class="metric-item">
                      <span class="m-val">100%</span>
                      <span class="m-lbl">MASTERY</span>
                    </div>
                  </div>
                </div>

                <!-- RIGHT BLOCK -->
                <div class="s-b-block s-b-right">
                  <div class="savage-ad-wrap" :class="{ 'ad-visible': shutterAdFade }">
                    <div class="s-b-tag s-far">Archival Intel</div>
                    <h2 class="s-b-vault" v-html="shutterAds[rightAdIndex].main.replace(' ', '<br><span class=\'white-t\'>') + '</span>'"></h2>
                    <div class="s-b-footer s-vault-footer">
                      <span class="s-offer">{{ shutterAds[rightAdIndex].offer }}</span>
                      <button class="s-btn-book" @click="openBooking" style="margin-top: 20px; border: 1px solid rgba(255,255,255,0.2); background: transparent; color: #fff; padding: 10px 25px; font-family: var(--font-wide); font-size: 10px; font-weight: 800; cursor: pointer;">{{ shutterAds[rightAdIndex].btn }} &rarr;</button>
                    </div>
                  </div>
                </div>
              </div>
              <img src="./assets/7d48c46fbce1547aaac21d20e7030f00~tplv-tiktokx-cropcenter_1080_1080 copy.jpeg" alt="Aperture Banner for Shutter Bebz Photography" class="banner-bg-savage" />
              <div class="savage-overlay"></div>
            </div>

            <!-- SAVAGE TOOLBAR HUB -->
            <div class="savage-toolbar-hub">
              <div class="s-t-left">
                <div class="s-t-status-icon">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="#fff"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"/></svg>
                </div>
                <div class="s-t-hub-btn">SHUTTER HUB</div>
                <div class="s-t-socials">
                   <a v-for="social in shutterSocials" :key="social.platform" :href="social.url" target="_blank" rel="noopener noreferrer" :aria-label="'Follow Shutter Bebz on ' + social.platform" class="s-mini-social" v-html="social.svg"></a>
                </div>
              </div>

              <div class="s-t-middle">
                <button class="s-hub-booking-btn" @click.stop="openBooking">BOOKING // MASTER CLASS NOW &rarr;</button>
              </div>

              <div class="s-t-right">
                <div class="s-tabs-v4">
                  <button class="s-tab-v4 active">ALL</button>
                  <button class="s-tab-v4">EVENTS</button>
                  <button class="s-tab-v4">STREET</button>
                  <button class="s-tab-v4">PORTRAIT</button>
                  <button class="s-tab-v4">STUDIO</button>
                </div>
              </div>
            </div>

              <!-- MY SERVICES MARQUEE STRIP -->
              <div class="shutter-services-marquee">
                <div class="marquee-title-row">
                  <span class="hub-title">MY <i>SERVICES.</i></span>
                  <div class="hub-line"></div>
                </div>
                <div class="marquee-strip">
                  <div class="marquee-content">
                    <div v-for="n in 4" :key="n" class="marquee-group">
                      <div v-for="s in shutterServices" :key="s.id" class="marquee-item" @click="openBooking" style="cursor: pointer;">
                        <span class="m-dot">//</span>
                        <span class="m-title">{{ s.title }}</span>
                        <span class="m-sub">{{ s.sub }}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- MAIN MASONRY GRID (SHOW ALL) -->
              <div class="shutter-gallery-container reveal visible">
                <div class="photo-grid-v3">
                  <div v-for="(item, idx) in galleryItems" :key="item.id" class="photo-box-v3" @click="openPhoto(idx)" :aria-label="'View photo ' + (idx + 1)" :title="'View photo ' + (idx + 1)">
                    <div class="photo-inner-v3" :class="{ 'img-ready': item.isLoaded }">
                      <div class="skeleton-shimmer" v-if="!item.isLoaded"></div>
                      <img 
                        :src="item.img" 
                        :alt="'Shutter Bebz Gallery Image ' + (idx + 1)" 
                        class="grid-img" 
                        @load="item.isLoaded = true"
                        :loading="idx < 12 ? 'eager' : 'lazy'" 
                        :decoding="idx < 12 ? 'sync' : 'async'"
                      />
                    </div>
                  </div>
                </div>
              </div> <!-- End Photo Grid -->


              <!-- SITE FOOTER (Archival Version) -->

              <!-- SITE FOOTER (Archival Version) -->

            <!-- SITE FOOTER (Archival Version) -->
            <footer class="site-footer">
              <div class="footer-block footer-left">
                <div class="p-icon-box" style="margin-bottom: 25px;">
                  <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg>
                  <div class="p-icon-text">FAQ<br>INFO</div>
                </div>
                <div class="p-subcap" style="line-height: 1.8;">
                  INTL CLIENTS ACCEPTED<br>
                  FULL-STACK WEB ARCHITECTURE<br>
                  CREATIVE DIRECTION & BRANDING<br>
                  AVAILABLE FOR 2024 DEPLOYMENTS
                </div>
              </div>

              <div class="footer-block footer-center">
                <div class="footer-line"></div>
                <img src="./assets/logo.png" class="brand-logo-footer" alt="NG Signature" />
                <div class="p-contact-style mt-4">© 2024 NDERU GATHONI. <br>ALL RIGHTS RESERVED.</div>
              </div>

              <div class="footer-block footer-right">
                <div class="p-icon-box" style="margin-bottom: 25px; justify-content: flex-end;">
                  <div class="p-icon-text" style="text-align: right;">SOCIAL<br>PORTAL</div>
                  <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
                </div>
                <div class="p-contact-title" style="text-align: right;">CONTACT & INQUIRIES</div>
                <div class="p-contact-email" style="text-align: right;">nderugathoni26@gmail.com</div>
                <div class="p-contact-style" style="text-align: right;">STREET STYLE CREATIVE</div>
                <div class="p-subcap" style="margin-top: 30px; line-height: 1.8; text-align: right;">
                  NAIROBI, KENYA<br>
                  GLOBAL DIGITAL NOMAD<br>
                  TWITTER / @NDERUGATHONI<br>
                  INSTAGRAM / @NDERUCREATIVE
                </div>
              </div>
            </footer>
          </section> <!-- End Shutter Section -->
        </div>
      </Transition>
    </Teleport>

    <!-- SHARED PORTAL FAB GROUP (WHATSAPP + SCROLL) -->
    <Teleport to="body">
      <Transition name="portal-fade">
        <div class="floating-btn-group-portal" v-if="isGalleryOpen || isSoftwarePortalOpen">
          <a href="https://wa.me/254718574798" target="_blank" class="fab wa-float" aria-label="Chat on WhatsApp" title="Chat with Nderu Gathoni on WhatsApp">
            <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.347-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.876 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>
          </a>
          <button class="fab arrow-float" v-show="showPortalFloating" @click="isSoftwarePortalOpen ? scrollToTopPortal() : scrollToTop()" aria-label="Scroll to top" title="Scroll to top">
            <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M12 4l-8 8h5v8h6v-8h5z"/></svg>
          </button>
        </div>
      </Transition>
    </Teleport>

    <!-- BOOKING RITUAL MODAL (CRYSTAL POPUP) -->
    <Teleport to="body">
      <Transition name="portal-fade">
        <div class="booking-modal-overlay" v-if="isBookingOpen" @click.self="closeBooking">
          <div class="booking-modal-card">
            <button class="modal-close-btn" @click="closeBooking" aria-label="Close booking modal">
              [ CLOSE ]
            </button>

            <div class="book-ritual-card popup-ritual-card">
              <div class="testi-vertical-side-label">MASTERCLASS // 2026</div>
              <div class="book-ritual-split">
                <div class="rit-left">
                  <div class="p-badge" style="margin-bottom: 25px;">RITUAL</div>
                  <h2 class="contact-split-title">BOOK A <i>SESSION.</i></h2>
                  <p class="contact-split-desc">
                    Ready to master the lens? Initiate your high-performance ritual below. My coordinator will respond shortly to finalize slots.
                  </p>

                  <div class="contact-split-items" style="margin-top: auto;">
                    <div class="split-item">
                      <div class="split-icon">
                        <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
                      </div>
                      <div class="split-text">
                        <span class="split-label">EMAIL US</span>
                        <span class="split-val">nderugathoni26@gmail.com</span>
                      </div>
                    </div>
                    <div class="split-item" style="margin-top: 20px;">
                      <div class="split-icon">
                        <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14"><path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>
                      </div>
                      <div class="split-text">
                        <span class="split-label">WHATSAPP</span>
                        <span class="split-val">0718574798</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div class="rit-right">
                  <form class="portal-ritual-form" @submit.prevent>
                    <div class="form-row-split">
                      <div class="form-group-split">
                        <label>Full Name</label>
                        <input type="text" placeholder="ARCHIVAL NAME" />
                      </div>
                      <div class="form-group-split">
                        <label>Archival Category</label>
                        <select class="p-select-savage">
                          <option>STREET PHOTOGRAPHY</option>
                          <option>EVENT DOCUMENTARY</option>
                          <option>STUDIO PORTRAITS</option>
                          <option>MASTER CLASS</option>
                        </select>
                      </div>
                    </div>
                    <div class="form-group-split">
                      <label>Brief / Inquiry</label>
                      <textarea placeholder="Tell us about your project/vision..." rows="4"></textarea>
                    </div>
                    <button type="submit" class="initiate-ritual-btn" style="width: 100%; border-radius: 4px;">
                      INITIATE SESSION // &rarr;
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>

    <!-- SOFTWARE DEVELOPMENT BOOKING MODAL -->
    <Teleport to="body">
      <Transition name="portal-fade">
        <div class="booking-modal-overlay" v-if="isDevBookingOpen" @click.self="closeDevBooking">
          <div class="booking-modal-card">
            <button class="modal-close-btn" @click="closeDevBooking" aria-label="Close booking modal">
              [ CLOSE ]
            </button>

            <div class="book-ritual-card popup-ritual-card">
              <div class="testi-vertical-side-label" style="left: 20px;">SaaS ARCHITECTURE // 2026</div>
              <div class="book-ritual-split">
                <div class="rit-left">
                  <div class="p-badge" style="margin-bottom: 25px; background: rgba(57,255,20,0.1); color: #39FF14; border-color: rgba(57,255,20,0.2);">PROJECT INQUIRY</div>
                  <h2 class="contact-split-title">BUILD YOUR<br><i>VISION.</i></h2>
                  <p class="contact-split-desc">
                    Ready to scale your digital infrastructure? Initiate your high-performance architecture engagement below. My unit will respond to finalize scoping.
                  </p>

                  <div class="contact-split-items" style="margin-top: auto;">
                    <div class="split-item">
                      <div class="split-icon" style="color: #39FF14; border-color: rgba(57,255,20,0.2);">
                        <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
                      </div>
                      <div class="split-text">
                        <span class="split-label">EMAIL ME</span>
                        <span class="split-val">nderugathoni26@gmail.com</span>
                      </div>
                    </div>
                    <div class="split-item" style="margin-top: 20px;">
                      <div class="split-icon" style="color: #39FF14; border-color: rgba(57,255,20,0.2);">
                        <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14"><path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>
                      </div>
                      <div class="split-text">
                        <span class="split-label">WHATSAPP</span>
                        <span class="split-val">0718574798</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div class="rit-right">
                  <form class="portal-ritual-form" @submit.prevent>
                    <div class="form-row-split">
                      <div class="form-group-split">
                        <label style="color: #39FF14; opacity: 0.8;">Full Name</label>
                        <input type="text" placeholder="ARCHIVAL NAME" style="border-bottom-color: rgba(57,255,20,0.2);" />
                      </div>
                      <div class="form-group-split">
                        <label style="color: #39FF14; opacity: 0.8;">Project Category</label>
                        <select class="p-select-savage" style="border-bottom-color: rgba(57,255,20,0.2);">
                          <option>SaaS PLATFORM</option>
                          <option>SYSTEMS INTEGRATION</option>
                          <option>AI MODEL DEPLOYMENT</option>
                          <option>WEB ARCHITECTURE</option>
                        </select>
                      </div>
                    </div>
                    <div class="form-group-split">
                      <label style="color: #39FF14; opacity: 0.8;">Concept / Brief</label>
                      <textarea placeholder="Tell me about your project specs..." rows="4" style="border-bottom-color: rgba(57,255,20,0.2);"></textarea>
                    </div>
                    <button type="submit" class="initiate-ritual-btn" style="width: 100%; border-radius: 4px; background: #39FF14; color: #000;">
                      INITIATE DEPLOYMENT // &rarr;
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>

    <!-- GENERAL WORK WITH ME MODAL -->
    <Teleport to="body">
      <Transition name="portal-fade">
        <div class="booking-modal-overlay" v-if="isWorkWithMeOpen" @click.self="closeWorkWithMe">
          <div class="booking-modal-card">
            <button class="modal-close-btn" @click="closeWorkWithMe" aria-label="Close Work With Me modal">
              [ CLOSE ]
            </button>

            <div class="book-ritual-card popup-ritual-card">
              <div class="testi-vertical-side-label" style="left: 20px;">INQUIRY // 2026</div>
              <div class="book-ritual-split">
                <div class="rit-left">
                  <div class="p-badge" style="margin-bottom: 25px; background: rgba(255,255,255,0.1); color: #fff; border-color: rgba(255,255,255,0.2);">WORK WITH ME</div>
                  <h2 class="contact-split-title">LET'S <i>CREATE.</i></h2>
                  <p class="contact-split-desc">
                    Ready to build something extraordinary? Share your vision and my studio will respond to discuss scoping, timelines, and strategy.
                  </p>

                  <div class="contact-split-items" style="margin-top: auto;">
                    <div class="split-item">
                      <div class="split-icon" style="color: #fff; border-color: rgba(255,255,255,0.2);">
                        <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
                      </div>
                      <div class="split-text">
                        <span class="split-label">EMAIL ME</span>
                        <span class="split-val">nderugathoni26@gmail.com</span>
                      </div>
                    </div>
                    <div class="split-item" style="margin-top: 20px;">
                      <div class="split-icon" style="color: #fff; border-color: rgba(255,255,255,0.2);">
                        <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14"><path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>
                      </div>
                      <div class="split-text">
                        <span class="split-label">WHATSAPP</span>
                        <span class="split-val">0718574798</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div class="rit-right">
                  <form class="portal-ritual-form" @submit.prevent>
                    <div class="form-row-split">
                      <div class="form-group-split">
                        <label style="color: #fff; opacity: 0.8;">Full Name</label>
                        <input type="text" placeholder="YOUR NAME" style="border-bottom-color: rgba(255,255,255,0.2);" />
                      </div>
                      <div class="form-group-split">
                        <label style="color: #fff; opacity: 0.8;">What are you looking for?</label>
                        <select class="p-select-savage" style="border-bottom-color: rgba(255,255,255,0.2);">
                          <option>SOFTWARE ARCHITECTURE</option>
                          <option>CREATIVE DIRECTION</option>
                          <option>PHOTOGRAPHY SESSION</option>
                          <option>GENERAL INQUIRY</option>
                        </select>
                      </div>
                    </div>
                    <div class="form-group-split">
                      <label style="color: #fff; opacity: 0.8;">Project Details</label>
                      <textarea placeholder="Tell me about your vision..." rows="4" style="border-bottom-color: rgba(255,255,255,0.2);"></textarea>
                    </div>
                    <button type="submit" class="initiate-ritual-btn" style="width: 100%; border-radius: 4px; background: #fff; color: #000;">
                      SEND MESSAGE // &rarr;
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>

    <Teleport to="body">
      <Transition name="lightbox-fade">
        <div class="lightbox-modal" v-if="isLightboxOpen">
          <div class="lightbox-overlay" @click="closePhoto" aria-label="Close lightbox" title="Close image viewer"></div>
          <div class="lightbox-content">
            <button class="lightbox-close lb-card-close" @click="closePhoto" aria-label="Close lightbox" title="Close image viewer">✕</button>
            <button class="lightbox-nav ln-prev" @click="prevPhoto" aria-label="Previous photo" title="View previous photo">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M15.41 16.59L10.83 12l4.58-4.59L14 6l-6 6 6 6 1.41-1.41z"/></svg>
            </button>

            <img :src="currentPhoto.img" class="lightbox-img" :alt="'Gallery image ' + (selectedPhotoIndex + 1)" />

            <button class="lightbox-nav ln-next" @click="nextPhoto" aria-label="Next photo" title="View next photo">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/></svg>
            </button>
          </div>
        </div>
      </Transition>
    </Teleport>

    <!-- SOFTWARE DEVELOPMENT PORTAL -->
    <Teleport to="body">
      <Transition name="gallery-anim">
        <div v-show="isSoftwarePortalOpen" class="gallery-overlay">
          <button class="close-gallery" @click="toggleSoftwarePortal" style="color: #39FF14; border-color: rgba(57,255,20,0.2);" aria-label="Close software portal" title="Close software development archive">[ BACK ✕ ]</button>
          <section class="shutter-section" style="background: #000; min-height: 100vh;">
            <div class="gallery-banner-savage" style="border-color: #39FF14;">
              <!-- MOBILE HEADER BACK BUTTON -->
              <button class="header-back-btn" @click="toggleSoftwarePortal">[ BACK ✕ ]</button>
              <div class="savage-inner">
                <!-- LEFT BLOCK -->
                <div class="s-b-block s-b-left" style="border-color: rgba(57,255,20,0.2);">
                  <div class="savage-ad-wrap" :class="{ 'ad-visible': devAdFade }">
                    <div class="s-b-tag" style="color: #39FF14;">{{ devAds[devLeftAdIndex].tag }}</div>
                    <h2 class="s-b-main" v-html="devAds[devLeftAdIndex].main.replace(' ', '<br><span class=\'white-t\'>') + '</span>'"></h2>
                    <div class="s-b-footer">
                      <span class="s-price" style="color: #39FF14;">{{ devAds[devLeftAdIndex].price }}</span>
                      <button class="s-btn-book" style="background: #39FF14; color: #000;" @click="openDevBooking">{{ devAds[devLeftAdIndex].btn }} &rarr;</button>
                    </div>
                  </div>
                </div>

                <!-- CENTER BRAND CAPSULE -->
                <div class="s-b-block s-b-center">
                  <div class="s-b-top-meta" style="color: rgba(57,255,20,0.8);">
                    <svg class="loc-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                    <span>GLOBAL DIGITAL // NAIROBI, KENYA</span>
                  </div>
                  <h2 class="savage-main-brand">NDERU ENGINEERING<br><span class="white-t" style="color: rgba(57,255,20,0.4);">ARCHIVES.</span></h2>
                  <div class="s-b-metrics-row" style="background: rgba(57,255,20,0.05); border-color: rgba(57,255,20,0.1);">
                    <div class="metric-item">
                      <span class="m-val" style="color: #39FF14;">08</span>
                      <span class="m-lbl">DEPLOYMENTS</span>
                    </div>
                    <div class="metric-sep" style="background: rgba(57,255,20,0.2);"></div>
                    <div class="metric-item">
                      <span class="m-val" style="color: #39FF14;">24</span>
                      <span class="m-lbl">REPOSITORIES</span>
                    </div>
                    <div class="metric-sep" style="background: rgba(57,255,20,0.2);"></div>
                    <div class="metric-item">
                      <span class="m-val" style="color: #39FF14;">100%</span>
                      <span class="m-lbl">PERFORMANCE</span>
                    </div>
                  </div>
                </div>

                <!-- RIGHT BLOCK -->
                <div class="s-b-block s-b-right">
                  <div class="savage-ad-wrap" :class="{ 'ad-visible': devAdFade }">
                    <div class="s-b-tag s-far" style="color: #39FF14;">{{ devAds[devRightAdIndex].tag }}</div>
                    <h2 class="s-b-vault" v-html="devAds[devRightAdIndex].main.replace(' ', '<br><span class=\'white-t\'>') + '</span>'"></h2>
                    <div class="s-b-footer s-vault-footer">
                      <span class="s-offer" style="color: #39FF14;">{{ devAds[devRightAdIndex].offer }}</span>
                      <button class="s-btn-book" @click="openDevBooking" style="margin-top: 20px; border: 1px solid rgba(0,255,255,0.2); background: transparent; color: #fff; padding: 10px 25px; font-family: var(--font-wide); font-size: 10px; font-weight: 800; cursor: pointer;">{{ devAds[devRightAdIndex].btn }} &rarr;</button>
                    </div>
                  </div>
                </div>
              </div>
              <img src="https://i.pinimg.com/736x/90/af/a6/90afa6857df84116cead637d4d7824a7.jpg" alt="Software Development Banner" class="banner-bg-savage" style="opacity: 0.8; filter: grayscale(100%) contrast(1.2) brightness(0.4);" />
              <div class="savage-overlay"></div>
            </div>

            <!-- SAVAGE TOOLBAR HUB -->
            <div class="savage-toolbar-hub" style="border-bottom-color: #39FF14;">
              <div class="s-t-left" style="border-right-color: rgba(57,255,20,0.1);">
                <div class="s-t-status-icon">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="#39FF14"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"/></svg>
                </div>
                <div class="s-t-hub-btn" style="border-color: #39FF14; color: #39FF14;">TECH HUB</div>
                <div class="s-t-socials">
                  <a href="#" class="s-mini-social" style="color: #39FF14; font-family: monospace; font-size: 13px; font-weight: 900;">&lt;/&gt;</a>
                  <a href="https://github.com/gathoninderu26" target="_blank" rel="noopener noreferrer" class="s-mini-social" style="color: #39FF14; display: flex; align-items: center;" title="GitHub — Nderu Gathoni" aria-label="GitHub profile">
                    <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
                  </a>
                  <a href="https://www.linkedin.com/in/nderu-gathoni-67226b241/" target="_blank" rel="noopener noreferrer" class="s-mini-social" style="color: #39FF14; display: flex; align-items: center;" title="LinkedIn — Nderu Gathoni" aria-label="LinkedIn profile">
                    <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                  </a>
                </div>
              </div>

              <div class="s-t-middle" style="border-right-color: rgba(57,255,20,0.1); padding: 0;">
                <button class="s-hub-booking-btn" style="background: #39FF14; color: #000; box-shadow: 0 0 20px rgba(57,255,20,0.2);" @click.stop="openDevBooking">ENGAGE // TECHNICAL DEPLOYMENT &rarr;</button>
              </div>

              <div class="s-t-right" style="gap: 20px; align-items: center; justify-content: flex-end;">
                <div class="search-bar-v3" style="border-color: rgba(57,255,20,0.2); margin: 0; max-width: 220px; height: 40px; border-radius: 4px;">
                  <svg viewBox="0 0 24 24" fill="#39FF14" width="16" height="16"><path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
                  <input type="text" v-model="softwareSearch" placeholder="SEARCH ARCHIVE..." aria-label="Search software projects" style="color: #39FF14; font-size: 11px;" />
                </div>                <div class="s-tabs-v4 tech-hub-tabs">
                  <button class="s-tab-v4" :class="{ active: softwareFilter === 'CURRENT' }" @click="softwareFilter = 'CURRENT'" style="color: #39FF14; border-color: rgba(57,255,20,0.4);" >CURRENT</button>
                  <button class="s-tab-v4" :class="{ active: softwareFilter === 'ALL' }" @click="softwareFilter = 'ALL'">STACK</button>
                  <button class="s-tab-v4" :class="{ active: softwareFilter === 'AI' }" @click="softwareFilter = 'AI'">AI</button>
                  <button class="s-tab-v4" :class="{ active: softwareFilter === 'SYSTEMS' }" @click="softwareFilter = 'SYSTEMS'">SYSTEMS</button>
                  <button class="s-tab-v4" :class="{ active: softwareFilter === 'FINTECH' }" @click="softwareFilter = 'FINTECH'">FINTECH</button>
                </div>
              </div>
            </div>

            <!-- TECH STACK MARQUEE STRIP -->
            <div class="shutter-services-marquee" style="border-bottom: 1px solid rgba(57,255,20,0.1); border-top: 1px solid rgba(57,255,20,0.1); margin-top: 40px; background: rgba(57,255,20,0.02)">
              <div class="marquee-title-row" style="border-right: 1px solid rgba(57,255,20,0.1);">
                <span class="hub-title" style="color: #39FF14;">TECH <i>STACK.</i></span>
              </div>
              <div class="marquee-strip">
                <div class="marquee-content">
                  <div v-for="n in 4" :key="n" class="marquee-group" style="animation-duration: 40s;">
                    <div v-for="s in techStackServices" :key="s.id" class="marquee-item" style="cursor: default;">
                      <span class="m-dot" style="color: #39FF14;">//</span>
                      <span class="m-title" style="color: #fff;">{{ s.title }}</span>
                      <span class="m-sub" style="color: rgba(57,255,20,0.5);">{{ s.sub }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div class="profile-section-v3" style="padding-top: 0;">

              <!-- HMS SHOWCASE + CO-FOUNDER: visible only on CURRENT tab -->
              <div v-show="softwareFilter === 'CURRENT'">
              <div class="hms-showcase" style="border-bottom: 1px solid rgba(57,255,20,0.08);">

                <!-- ★ HERO HEADER — Full width, large type -->
                <div class="portal-hero-header">
                  <div style="display: flex; align-items: flex-end; justify-content: space-between; flex-wrap: wrap; gap: 30px;">
                    <div>
                      <div style="font-family: var(--font-wide); font-size: 10px; color: #39FF14; letter-spacing: 4px; margin-bottom: 18px; opacity: 0.8;">FEATURED SYSTEM // ACTIVE DEPLOYMENT // MDE SYSTEMS</div>
                      <h2 style="font-family: var(--font-wide); font-size: clamp(2.8rem, 6vw, 5.5rem); font-weight: 900; line-height: 0.95; color: #fff; text-transform: uppercase; margin: 0;">
                        MODULAR &amp;<br>
                        <span style="color: #39FF14;">UI-ADAPTIVE</span><br>
                        <span style="color: rgba(255,255,255,0.4); font-size: 0.72em;">HOSPITAL SYSTEM.</span>
                      </h2>
                    </div>
                    <div style="max-width: 420px;">
                      <p style="font-family: var(--font-body); color: #bbb; font-size: 16px; line-height: 1.9; margin: 0 0 24px;">
                        A clinical ecosystem that <strong style="color: #fff;">contextually reshapes</strong> its entire interface to match your facility. From private clinics to tier-4 hospitals, MDE auto-assigns the exact modules you need — no unused clutter, just precision tooling.
                      </p>
                      <div class="portal-metrics-wrap">
                        <div>
                          <div style="font-family: var(--font-wide); font-size: 32px; font-weight: 900; color: #39FF14; line-height: 1;">2024</div>
                          <div style="font-family: var(--font-body); font-size: 11px; color: #666; text-transform: uppercase; letter-spacing: 2px; margin-top: 4px;">Live Since</div>
                        </div>
                        <div style="width: 1px; background: rgba(57,255,20,0.15);"></div>
                        <div>
                          <div style="font-family: var(--font-wide); font-size: 32px; font-weight: 900; color: #fff; line-height: 1;">MOH</div>
                          <div style="font-family: var(--font-body); font-size: 11px; color: #666; text-transform: uppercase; letter-spacing: 2px; margin-top: 4px;">204A/B Compliant</div>
                        </div>
                        <div style="width: 1px; background: rgba(57,255,20,0.15);"></div>
                        <div>
                          <div style="font-family: var(--font-wide); font-size: 32px; font-weight: 900; color: #fff; line-height: 1;">15+</div>
                          <div style="font-family: var(--font-body); font-size: 11px; color: #666; text-transform: uppercase; letter-spacing: 2px; margin-top: 4px;">Core Modules</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- ★ SCREENSHOTS (LEFT) + MODULES (RIGHT) -->
                <div class="portal-split-grid" style="border-bottom: 1px solid rgba(57,255,20,0.08);">

                  <!-- LEFT COLUMN: Landing page image only -->
                  <div style="position: relative; overflow: hidden; border-right: 1px solid rgba(57,255,20,0.08); min-height: 500px;">
                    <img
                      src="./assets/hms/hms-landing.png"
                      alt="MDE Systems — Hospital Management System Landing Page"
                      style="width: 100%; height: 100%; object-fit: cover; object-position: top; opacity: 0.9; transition: opacity 0.4s; position: absolute; inset: 0;"
                      onmouseover="this.style.opacity='1'"
                      onmouseout="this.style.opacity='0.9'"
                      onerror="this.src='https://i.pinimg.com/736x/90/af/a6/90afa6857df84116cead637d4d7824a7.jpg'; this.style.filter='hue-rotate(200deg) saturate(0.4) brightness(0.6)';"
                    />
                    <div style="position: absolute; bottom: 0; left: 0; right: 0; padding: 24px 28px; background: linear-gradient(transparent, rgba(0,0,0,0.92));">
                      <div style="font-family: var(--font-wide); font-size: 10px; color: #39FF14; letter-spacing: 2px; margin-bottom: 6px;">MDE SYSTEMS // LANDING PAGE</div>
                      <div style="font-family: var(--font-body); font-size: 12px; color: #bbb;">The Purely Modular &amp; Adaptive Hospital Management System for Kenya</div>
                    </div>
                  </div>

                  <!-- RIGHT COLUMN: Module Descriptions -->
                  <div style="padding: 50px 50px; display: flex; flex-direction: column; justify-content: center; background: rgba(57,255,20,0.01);">
                    <div style="font-family: var(--font-wide); font-size: 10px; color: #39FF14; letter-spacing: 4px; margin-bottom: 28px; padding-bottom: 16px; border-bottom: 1px solid rgba(57,255,20,0.1);">WHAT IT DOES</div>

                    <div style="display: flex; flex-direction: column; gap: 22px;">
                      <div v-for="mod in hmsCoreModules" :key="mod.name" style="display: flex; gap: 20px;">
                        <div style="width: 2px; background: rgba(57,255,20,0.3); flex-shrink: 0; border-radius: 2px; margin-top: 4px;"></div>
                        <div>
                          <div style="font-family: var(--font-wide); font-size: 12px; color: #fff; font-weight: 800; letter-spacing: 1.5px; margin-bottom: 6px;">{{ mod.name }}</div>
                          <div style="font-family: var(--font-body); font-size: 13px; color: #888; line-height: 1.7;">{{ mod.desc }}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- ★ TECH STACK + METRICS ROW -->
                <div class="portal-split-grid tech-arch-grid" style="padding: 60px; border-bottom: 1px solid rgba(57,255,20,0.06);">

                  <div style="padding-right: 60px;">
                    <div style="font-family: var(--font-wide); font-size: 10px; color: #39FF14; letter-spacing: 4px; margin-bottom: 28px; padding-bottom: 14px; border-bottom: 1px solid rgba(57,255,20,0.1);">TECH ARCHITECTURE</div>
                    <div style="display: flex; flex-wrap: wrap; gap: 10px;">
                      <span v-for="tech in ['Laravel 11', 'Vue 3', 'TypeScript', 'Inertia.js', 'MySQL', 'MPESA API', 'Docker', 'GitHub CI/CD', 'CSS3', 'PDF Reports', 'Word Export', 'Role-Based Auth']" :key="tech"
                        style="font-family: var(--font-wide); font-size: 10px; padding: 8px 18px; border: 1px solid rgba(57,255,20,0.2); color: #39FF14; letter-spacing: 1px; white-space: nowrap; transition: all 0.2s;"
                        onmouseover="this.style.background='rgba(57,255,20,0.08)'"
                        onmouseout="this.style.background='transparent'">
                        {{ tech }}
                      </span>
                    </div>
                  </div>

                  <div style="background: rgba(57,255,20,0.07);"></div>

                  <div style="padding-left: 60px;">
                    <div style="font-family: var(--font-wide); font-size: 10px; color: #39FF14; letter-spacing: 4px; margin-bottom: 28px; padding-bottom: 14px; border-bottom: 1px solid rgba(57,255,20,0.1);">SYSTEM METRICS</div>
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2px;">
                      <div v-for="m in hmsMetrics" :key="m.val" style="padding: 24px 20px; border: 1px solid rgba(57,255,20,0.08); text-align: center;">
                        <div style="font-family: var(--font-wide); font-size: 34px; font-weight: 900; color: #39FF14; line-height: 1;">{{ m.val }}</div>
                        <div style="font-family: var(--font-body); font-size: 11px; color: #666; text-transform: uppercase; letter-spacing: 1.5px; margin-top: 6px;">{{ m.lbl }}</div>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- ★ CTA ROW -->
                <div style="padding: 40px 60px; display: flex; align-items: center; justify-content: space-between; gap: 20px; flex-wrap: wrap;">
                  <div>
                    <div style="font-family: var(--font-wide); font-size: 10px; color: #444; letter-spacing: 3px; margin-bottom: 6px;">NDERU GATHONI // LEAD ARCHITECT &amp; DEVELOPER</div>
                    <div style="font-family: var(--font-body); font-size: 13px; color: #666;">Need a custom hospital or clinic management system? Let's build it together.</div>
                  </div>
                  <button class="s-btn-book" style="background: #39FF14; color: #000; padding: 14px 36px; font-size: 11px; white-space: nowrap; flex-shrink: 0;" @click="openDevBooking">BUILD A SIMILAR SYSTEM // &rarr;</button>
                </div>
              </div>
              <!-- END HMS SHOWCASE -->

              <!-- ══════════════════════════════════════════════════════════════ -->
              <!-- CO-FOUNDER RECRUITMENT                                         -->
              <!-- ══════════════════════════════════════════════════════════════ -->
              <div style="padding: 80px 60px; border-top: 1px solid rgba(57,255,20,0.1); border-bottom: 1px solid rgba(57,255,20,0.08);">

                <!-- HEADER -->
                <div style="display: flex; align-items: flex-end; justify-content: space-between; flex-wrap: wrap; gap: 30px; margin-bottom: 70px;">
                  <div>
                    <div style="font-family: var(--font-wide); font-size: 10px; color: #39FF14; letter-spacing: 4px; margin-bottom: 18px; display: flex; align-items: center; gap: 12px;">
                      <span style="display: inline-block; width: 8px; height: 8px; background: #39FF14; border-radius: 50%; animation: pulse 2s ease-in-out infinite;"></span>
                      OPEN POSITION // CO-FOUNDER // MDE SYSTEMS
                    </div>
                    <h2 style="font-family: var(--font-wide); font-size: clamp(2.5rem, 5vw, 4.5rem); font-weight: 900; line-height: 0.95; color: #fff; text-transform: uppercase; margin: 0;">
                      LOOKING FOR A<br>
                      <span style="color: #39FF14;">CO-FOUNDER.</span>
                    </h2>
                  </div>
                  <div style="max-width: 400px;">
                    <p style="font-family: var(--font-body); color: #bbb; font-size: 15px; line-height: 1.9; margin: 0 0 24px;">
                      MDE Systems is a live, deployed hospital management platform with real clients. I'm looking for a driven partner to scale it across Kenya and beyond. Not a hireling — a <strong style="color: #fff;">co-builder</strong> who believes in the mission.
                    </p>
                    <!-- ENGAGEMENT LINKS -->
                    <div style="display: flex; flex-wrap: wrap; gap: 12px;">
                      <a href="https://www.linkedin.com/in/nderu-gathoni-67226b241/" target="_blank" rel="noopener noreferrer"
                        style="display: inline-flex; align-items: center; gap: 8px; font-family: var(--font-wide); font-size: 10px; color: #0a66c2; border: 1px solid #0a66c2; padding: 10px 18px; text-decoration: none; letter-spacing: 1px; transition: all 0.2s;"
                        onmouseover="this.style.background='rgba(10,102,194,0.1)'"
                        onmouseout="this.style.background='transparent'">
                        <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                        LINKEDIN
                      </a>
                      <a href="mailto:hello@nderugathoni.com?subject=Co-Founder%20Interest%20—%20MDE%20Systems"
                        style="display: inline-flex; align-items: center; gap: 8px; font-family: var(--font-wide); font-size: 10px; color: #39FF14; border: 1px solid rgba(57,255,20,0.4); padding: 10px 18px; text-decoration: none; letter-spacing: 1px; transition: all 0.2s;"
                        onmouseover="this.style.background='rgba(57,255,20,0.06)'"
                        onmouseout="this.style.background='transparent'">
                        <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
                        EMAIL DIRECTLY
                      </a>
                      <a href="https://wa.me/254718574798?text=Hi%20Nderu%2C%20I'm%20interested%20in%20the%20Co-Founder%20opportunity%20at%20MDE%20Systems." target="_blank" rel="noopener noreferrer"
                        style="display: inline-flex; align-items: center; gap: 8px; font-family: var(--font-wide); font-size: 10px; color: #25d366; border: 1px solid #25d366; padding: 10px 18px; text-decoration: none; letter-spacing: 1px; transition: all 0.2s;"
                        onmouseover="this.style.background='rgba(37,211,102,0.08)'"
                        onmouseout="this.style.background='transparent'">
                        <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.347-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.876 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>
                        WHATSAPP
                      </a>
                    </div>
                  </div>
                </div>

                <!-- REQUIREMENTS + APPLY FORM SPLIT -->
                  <div class="portal-split-grid cofounder-split-grid">

                  <!-- LEFT: REQUIREMENTS -->
                  <div style="padding-right: 60px;">
                    <div style="font-family: var(--font-wide); font-size: 10px; color: #39FF14; letter-spacing: 4px; margin-bottom: 32px; padding-bottom: 14px; border-bottom: 1px solid rgba(57,255,20,0.1);">WHAT WE'RE LOOKING FOR</div>

                    <div style="display: flex; flex-direction: column; gap: 0;">
                      <div v-for="(req, i) in coFounderRequirements" :key="i" style="display: flex; gap: 20px; padding: 22px 0; border-bottom: 1px solid rgba(255,255,255,0.04);">
                        <div style="font-family: var(--font-wide); font-size: 11px; color: rgba(57,255,20,0.3); font-weight: 900; width: 28px; flex-shrink: 0; padding-top: 2px;">{{ String(i + 1).padStart(2, '0') }}</div>
                        <div>
                          <div style="font-family: var(--font-wide); font-size: 12px; color: #fff; font-weight: 800; letter-spacing: 1.5px; margin-bottom: 7px;">{{ req.title }}</div>
                          <div style="font-family: var(--font-body); font-size: 13px; color: #777; line-height: 1.7;">{{ req.desc }}</div>
                        </div>
                      </div>
                    </div>

                    <div style="margin-top: 40px; padding: 24px; border: 1px solid rgba(57,255,20,0.1); background: rgba(57,255,20,0.02);">
                      <div style="font-family: var(--font-wide); font-size: 10px; color: #39FF14; letter-spacing: 3px; margin-bottom: 12px;">WHAT YOU GET</div>
                      <div style="font-family: var(--font-body); font-size: 13px; color: #888; line-height: 1.8;">
                        Equity stake in a live product · Real clients from day one
                        · Full technical support — you lead the business engine
                        · Partnership with an architect who builds and ships fast
                      </div>
                    </div>
                  </div>

                  <!-- DIVIDER -->
                  <div style="background: rgba(57,255,20,0.08);"></div>

                  <!-- RIGHT: APPLY FORM -->
                  <div style="padding-left: 60px;">
                    <div style="font-family: var(--font-wide); font-size: 10px; color: #39FF14; letter-spacing: 4px; margin-bottom: 32px; padding-bottom: 14px; border-bottom: 1px solid rgba(57,255,20,0.1);">APPLY NOW</div>

                    <form @submit.prevent style="display: flex; flex-direction: column; gap: 24px;">
                      <div>
                        <label style="font-family: var(--font-wide); font-size: 9px; color: #555; letter-spacing: 2px; display: block; margin-bottom: 10px;">FULL NAME *</label>
                        <input type="text" placeholder="Your full name" style="width: 100%; background: transparent; border: none; border-bottom: 1px solid rgba(57,255,20,0.2); color: #fff; font-family: var(--font-body); font-size: 14px; padding: 10px 0; outline: none;" />
                      </div>
                      <div>
                        <label style="font-family: var(--font-wide); font-size: 9px; color: #555; letter-spacing: 2px; display: block; margin-bottom: 10px;">EMAIL ADDRESS *</label>
                        <input type="email" placeholder="your@email.com" style="width: 100%; background: transparent; border: none; border-bottom: 1px solid rgba(57,255,20,0.2); color: #fff; font-family: var(--font-body); font-size: 14px; padding: 10px 0; outline: none;" />
                      </div>
                      <div>
                        <label style="font-family: var(--font-wide); font-size: 9px; color: #555; letter-spacing: 2px; display: block; margin-bottom: 10px;">LINKEDIN PROFILE</label>
                        <input type="url" placeholder="linkedin.com/in/yourname" style="width: 100%; background: transparent; border: none; border-bottom: 1px solid rgba(57,255,20,0.2); color: #fff; font-family: var(--font-body); font-size: 14px; padding: 10px 0; outline: none;" />
                      </div>
                      <div>
                        <label style="font-family: var(--font-wide); font-size: 9px; color: #555; letter-spacing: 2px; display: block; margin-bottom: 10px;">YOUR BACKGROUND *</label>
                        <select style="width: 100%; background: #0a0a0a; border: none; border-bottom: 1px solid rgba(57,255,20,0.2); color: #fff; font-family: var(--font-wide); font-size: 11px; padding: 10px 0; outline: none; appearance: none;">
                          <option value="">SELECT YOUR PRIMARY DOMAIN</option>
                          <option>BUSINESS DEVELOPMENT / SALES</option>
                          <option>HEALTHCARE ADMINISTRATION</option>
                          <option>PRODUCT MANAGEMENT</option>
                          <option>FINANCE / OPERATIONS</option>
                          <option>MARKETING / GROWTH</option>
                          <option>OTHER</option>
                        </select>
                      </div>
                      <div>
                        <label style="font-family: var(--font-wide); font-size: 9px; color: #555; letter-spacing: 2px; display: block; margin-bottom: 10px;">WHY ARE YOU THE RIGHT CO-FOUNDER? *</label>
                        <textarea placeholder="Tell me about your experience, what you bring to the table, and why MDE Systems excites you..." rows="5" style="width: 100%; background: transparent; border: none; border-bottom: 1px solid rgba(57,255,20,0.2); color: #fff; font-family: var(--font-body); font-size: 13px; padding: 10px 0; outline: none; resize: none; line-height: 1.7;"></textarea>
                      </div>
                      <div>
                        <label style="font-family: var(--font-wide); font-size: 9px; color: #555; letter-spacing: 2px; display: block; margin-bottom: 10px;">AVAILABILITY</label>
                        <select style="width: 100%; background: #0a0a0a; border: none; border-bottom: 1px solid rgba(57,255,20,0.2); color: #fff; font-family: var(--font-wide); font-size: 11px; padding: 10px 0; outline: none; appearance: none;">
                          <option value="">YOUR COMMITMENT LEVEL</option>
                          <option>FULL-TIME IMMEDIATELY</option>
                          <option>PART-TIME WHILE TRANSITIONING</option>
                          <option>NIGHTS & WEEKENDS TO START</option>
                          <option>OPEN TO DISCUSS</option>
                        </select>
                      </div>
                      <button type="submit" style="background: #39FF14; color: #000; font-family: var(--font-wide); font-size: 11px; font-weight: 900; letter-spacing: 3px; padding: 18px 30px; border: none; cursor: pointer; transition: all 0.2s; margin-top: 8px;"
                        onmouseover="this.style.background='#fff'"
                        onmouseout="this.style.background='#39FF14'">
                        SUBMIT APPLICATION // →
                      </button>
                      <div style="font-family: var(--font-body); font-size: 11px; color: #444; line-height: 1.6;">
                        Applications reviewed weekly. Serious inquiries only. You'll hear back within 5 business days if there's a match.
                      </div>
                    </form>
                  </div>
                </div>
              </div>
              </div>
              <!-- END CURRENT TAB CONTENT -->

              <!-- PROJECT CARDS GRID: visible on all other tabs (STACK, AI, SYSTEMS, FINTECH) -->
              <div v-show="softwareFilter !== 'CURRENT'" class="dev-cards-container" style="padding: 60px 60px 120px;">

                <!-- EMPTY STATE NOTIFICATION & ENGAGEMENT -->
                <div v-if="currentProjects.length === 0 && archiveProjects.length === 0" style="padding: 40px 0; display: flex; justify-content: center;">
                  <div class="book-ritual-card popup-ritual-card" style="position: relative; width: 100%; max-width: 1000px; transform: none; box-shadow: none;">
                    <div class="testi-vertical-side-label" style="left: 20px;">DEPLOYMENTS // PENDING</div>
                    <div class="book-ritual-split">
                      <div class="rit-left">
                        <div class="p-badge" style="margin-bottom: 25px; background: rgba(57,255,20,0.1); color: #39FF14; border-color: rgba(57,255,20,0.2);">TO BE UPLOADED SOON</div>
                        <h2 class="contact-split-title">ENGAGE THE<br><i>JOURNEY.</i></h2>
                        <p class="contact-split-desc">
                          Projects for this category are queued and will be deployed shortly. Follow my HMS engineering journey on LinkedIn and explore my active codebase on GitHub.
                        </p>

                        <div class="contact-split-items" style="margin-top: auto;">
                          <div class="split-item">
                            <div class="split-icon" style="color: #39FF14; border-color: rgba(57,255,20,0.2);">
                              <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
                            </div>
                            <div class="split-text">
                              <span class="split-label">VIEW PROJECTS</span>
                              <a href="https://github.com/gathoninderu26" target="_blank" rel="noopener noreferrer" class="split-val" style="color: #fff; text-decoration: none;" aria-label="Visit Nderu Gathoni on GitHub">GITHUB // NDERUGATHONI</a>
                            </div>
                          </div>
                          <div class="split-item" style="margin-top: 20px;">
                            <div class="split-icon" style="color: #39FF14; border-color: rgba(57,255,20,0.2);">
                              <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                            </div>
                            <div class="split-text">
                              <span class="split-label">LET'S CONNECT</span>
                              <a href="https://www.linkedin.com/in/nderu-gathoni-67226b241/" target="_blank" rel="noopener noreferrer" class="split-val" style="color: #fff; text-decoration: none;" aria-label="Visit Nderu Gathoni on LinkedIn">LINKEDIN // NDERU GATHONI</a>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div class="rit-right">
                        <form class="portal-ritual-form" @submit.prevent>
                          <div style="font-family: var(--font-wide); font-size: 14px; color: #39FF14; margin-bottom: 25px; letter-spacing: 1px;">JOIN THE NETWORK</div>
                          <p style="font-family: var(--font-body); font-size: 13px; color: #aaa; margin-bottom: 30px; line-height: 1.6;">
                            Building the future of software infrastructure? Drop your LinkedIn or GitHub URL below to connect and collaborate.
                          </p>
                          <div class="form-row-split">
                            <div class="form-group-split" style="width: 100%;">
                              <label style="color: #39FF14; opacity: 0.8;">Full Name</label>
                              <input type="text" placeholder="YOUR NAME" style="border-bottom-color: rgba(57,255,20,0.2);" />
                            </div>
                          </div>
                          <div class="form-group-split">
                            <label style="color: #39FF14; opacity: 0.8;">Social Link</label>
                            <input type="url" placeholder="https://github.com/... OR https://linkedin.com/in/..." style="border-bottom-color: rgba(57,255,20,0.2);" />
                          </div>
                          <button type="submit" class="initiate-ritual-btn" style="width: 100%; border-radius: 4px; background: #39FF14; color: #000; margin-top: 10px;">
                            SUBMIT LINK // &rarr;
                          </button>
                        </form>
                      </div>
                    </div>
                  </div>
                </div>

                <template v-else>
                  <!-- SECTION 1: LIVE DEPLOYMENTS -->
                  <div v-if="currentProjects.length > 0">
                    <div class="dev-section-label">
                      <div class="status-pulse"></div>
                      CURRENT DEPLOYMENTS // <span>LIVE</span>
                    </div>
                    <div class="dev-grid-v2">
                      <div v-for="proj in currentProjects" :key="proj.id" class="dev-card-v2 live-card reveal visible" style="position: relative;">
                        <!-- Read More Overlay -->
                        <div class="dev-card-info-overlay" :style="{ opacity: expandedProjects[proj.id] ? '1' : '0', pointerEvents: expandedProjects[proj.id] ? 'auto' : 'none' }" style="position: absolute; inset: 0; background: rgba(5,5,5,0.95); z-index: 20; padding: 40px; display: flex; flex-direction: column; backdrop-filter: blur(8px); transition: opacity 0.4s, pointer-events 0.4s;">
                          <h4 style="color: #39FF14; font-family: var(--font-wide); font-size: 14px; margin-bottom: 20px; letter-spacing: 1px; border-bottom: 1px solid rgba(57,255,20,0.2); padding-bottom: 10px;">PROJECT LOGS // DETAILED</h4>
                          <div style="flex-grow: 1; overflow-y: auto; color: #ccc; font-size: 13px; line-height: 1.8; font-family: monospace; white-space: pre-wrap; padding-right: 15px; scrollbar-width: none;">Target: [{{ proj.title }}]

Architecture & deployment logs indicate standard implementation using: {{ proj.tech }}.

Active deployment tier: {{ proj.status }} ({{ proj.year }})
System Classification: {{ proj.cat }}

Further repository telemetry and architectural schemas can be viewed directly on the linked GitHub repository below. All system dependencies fully resolved.</div>
                          <button @click.prevent="toggleProjectDetails(proj.id)" style="margin-top: 20px; padding: 15px; border: 1px solid #39FF14; background: transparent; color: #39FF14; font-family: var(--font-wide); font-size: 10px; font-weight: 800; cursor: pointer; letter-spacing: 2px; transition: all 0.3s; width: 100%;" onmouseover="this.style.background='rgba(57,255,20,0.1)'" onmouseout="this.style.background='transparent'">CLOSE LOGS // ×</button>
                        </div>
                        <div class="dev-card-img">
                          <div v-if="proj.cat === 'SCHOOL PROJECT' || proj.id === 3" style="display: flex; align-items: center; justify-content: center; height: 100%; width: 100%; background: #050505; border-bottom: 1px dashed rgba(57,255,20,0.2);">
                            <span style="color: #39FF14; font-family: var(--font-wide); font-size: 11px; font-weight: 800; letter-spacing: 2px; opacity: 0.6;">[ IMAGES TO BE ADDED SOON ]</span>
                          </div>
                          <template v-else>
                            <div v-if="proj.imgs && proj.imgs.length > 0" class="dev-card-gallery" style="display: flex; overflow-x: auto; scroll-snap-type: x mandatory; height: 100%; width: 100%; scrollbar-width: none; -ms-overflow-style: none; position: relative;">
                              <img v-for="(pic, i) in proj.imgs" :key="i" :src="pic" :alt="proj.title + ' screenshot ' + (i+1)" loading="lazy" decoding="async" style="flex: 0 0 100%; min-width: 100%; height: 100%; object-fit: contain; object-position: center; scroll-snap-align: center; border-radius: 8px 8px 0 0; background: #080808;" />
                              <div style="position: fixed; /* absolute relative to container context issue hack, actually absolute works if .dev-card-img is relative */"></div>
                            </div>
                            <!-- Floating swipe hint on top of gallery -->
                            <div v-if="proj.imgs && proj.imgs.length > 0" class="dev-card-swipe-hint" style="position: absolute; top: 20px; right: 20px; font-size: 8px; font-weight: 800; opacity: 0.9; color: #39FF14; background: rgba(0,0,0,0.7); padding: 5px 10px; border-radius: 20px; pointer-events: none; border: 1px solid rgba(57,255,20,0.3); z-index: 10;">SWIPE &rarr;</div>
                            <img v-else :src="proj.imgs && proj.imgs[0]" :alt="proj.title + ' project thumbnail'" loading="lazy" decoding="async" />
                          </template>
                          <div class="dev-card-tag">{{ proj.cat }}</div>
                          <div class="dev-card-year" style="position: absolute; bottom: 20px; left: 20px; font-size: 10px; font-weight: 800; opacity: 0.8; color: #39FF14;">ACTIVE // {{ proj.year }}</div>
                        </div>
                        <div class="dev-card-body">
                          <h3 class="dev-card-title">{{ proj.title }}</h3>
                          <p class="dev-card-desc">{{ proj.desc }}</p>
                          <div class="dev-card-tech">
                            <span>TECH STACK:</span> {{ proj.tech }}
                          </div>
                          <div style="display: flex; align-items: center; justify-content: space-between; margin-top: auto; padding-top: 15px;">
                            <!-- Read More / Action text -->
                            <a href="#" @click.prevent="toggleProjectDetails(proj.id)" style="color: #39FF14; font-family: var(--font-wide); font-size: 11px; font-weight: 800; letter-spacing: 2px; text-decoration: none; padding: 10px 0; border-bottom: 1px solid rgba(57,255,20,0.3); transition: border 0.3s;" onmouseover="this.style.borderBottomColor='#39FF14'" onmouseout="this.style.borderBottomColor='rgba(57,255,20,0.3)'">READ MORE //</a>
                            <!-- Icons -->
                            <div style="display: flex; gap: 15px;">
                              <a :href="(proj.id === 5 || proj.cat === 'SCHOOL PROJECT' || proj.id === 3) ? '#' : proj.link" target="_blank" rel="noopener noreferrer" style="color: #39FF14; transition: opacity 0.3s, transform 0.3s;" onmouseover="this.style.opacity='0.6'; this.style.transform='translateY(-2px)'" onmouseout="this.style.opacity='1'; this.style.transform='translateY(0)'" title="View GitHub Code" @click="proj.id === 5 ? ($event.preventDefault(), showAlert('Note: Affi Steaks link to be adjusted soon')) : (proj.cat === 'SCHOOL PROJECT' || proj.id === 3) ? ($event.preventDefault(), showAlert('Note: To be added soon')) : null">
                                <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
                              </a>
                              <a :href="(proj.id === 5 || proj.cat === 'SCHOOL PROJECT' || proj.id === 3) ? '#' : proj.link" target="_blank" rel="noopener noreferrer" style="color: #39FF14; transition: opacity 0.3s, transform 0.3s;" onmouseover="this.style.opacity='0.6'; this.style.transform='translateY(-2px) translate(2px, -2px)'" onmouseout="this.style.opacity='1'; this.style.transform='translateY(0) translate(0, 0)'" title="Explore Live" @click="proj.id === 5 ? ($event.preventDefault(), showAlert('Note: Affi Steaks link to be adjusted soon')) : (proj.cat === 'SCHOOL PROJECT' || proj.id === 3) ? ($event.preventDefault(), showAlert('Note: To be added soon')) : null">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="18" height="18"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <!-- SECTION 2: ARCHIVED DEPLOYMENTS -->
                  <div v-if="archiveProjects.length > 0">
                    <div class="dev-section-label" style="margin-top: 80px; opacity: 0.4;">
                      TECHNICAL REPOSITORY // <span>ARCHIVED</span>
                    </div>
                    <div class="dev-grid-v2">
                      <div v-for="proj in archiveProjects" :key="proj.id" class="dev-card-v2 reveal visible" style="position: relative;">
                        <!-- Read More Overlay -->
                        <div class="dev-card-info-overlay" :style="{ opacity: expandedProjects[proj.id] ? '1' : '0', pointerEvents: expandedProjects[proj.id] ? 'auto' : 'none' }" style="position: absolute; inset: 0; background: rgba(5,5,5,0.95); z-index: 20; padding: 40px; display: flex; flex-direction: column; backdrop-filter: blur(8px); transition: opacity 0.4s, pointer-events 0.4s;">
                          <h4 style="color: #39FF14; font-family: var(--font-wide); font-size: 14px; margin-bottom: 20px; letter-spacing: 1px; border-bottom: 1px solid rgba(57,255,20,0.2); padding-bottom: 10px;">PROJECT LOGS // DETAILED</h4>
                          <div style="flex-grow: 1; overflow-y: auto; color: #ccc; font-size: 13px; line-height: 1.8; font-family: monospace; white-space: pre-wrap; padding-right: 15px; scrollbar-width: none;">Target: [{{ proj.title }}]

Architecture & deployment logs indicate standard implementation using: {{ proj.tech }}.

Active deployment tier: {{ proj.status }} ({{ proj.year }})
System Classification: {{ proj.cat }}

Further repository telemetry and architectural schemas can be viewed directly on the linked GitHub repository below. All system dependencies fully resolved.</div>
                          <button @click.prevent="toggleProjectDetails(proj.id)" style="margin-top: 20px; padding: 15px; border: 1px solid #39FF14; background: transparent; color: #39FF14; font-family: var(--font-wide); font-size: 10px; font-weight: 800; cursor: pointer; letter-spacing: 2px; transition: all 0.3s; width: 100%;" onmouseover="this.style.background='rgba(57,255,20,0.1)'" onmouseout="this.style.background='transparent'">CLOSE LOGS // ×</button>
                        </div>
                        <div class="dev-card-img">
                          <div v-if="proj.cat === 'SCHOOL PROJECT' || proj.id === 3" style="display: flex; align-items: center; justify-content: center; height: 100%; width: 100%; background: #050505; border-bottom: 1px dashed rgba(255,255,255,0.2);">
                            <span style="color: #fff; font-family: var(--font-wide); font-size: 11px; font-weight: 800; letter-spacing: 2px; opacity: 0.6;">[ IMAGES TO BE ADDED SOON ]</span>
                          </div>
                          <template v-else>
                            <div v-if="proj.imgs && proj.imgs.length > 0" class="dev-card-gallery" style="display: flex; overflow-x: auto; scroll-snap-type: x mandatory; height: 100%; width: 100%; scrollbar-width: none; -ms-overflow-style: none; position: relative;">
                              <img v-for="(pic, i) in proj.imgs" :key="i" :src="pic" :alt="proj.title + ' screenshot ' + (i+1)" loading="lazy" decoding="async" style="flex: 0 0 100%; min-width: 100%; height: 100%; object-fit: contain; object-position: center; scroll-snap-align: center; border-radius: 8px 8px 0 0; background: #080808;" />
                            </div>
                            <!-- Floating swipe hint on top of gallery -->
                            <div v-if="proj.imgs && proj.imgs.length > 0" style="position: absolute; top: 20px; right: 20px; font-size: 8px; font-weight: 800; opacity: 0.9; color: #fff; background: rgba(0,0,0,0.7); padding: 5px 10px; border-radius: 20px; pointer-events: none; border: 1px solid rgba(255,255,255,0.3); z-index: 10;">SWIPE &rarr;</div>
                            <img v-else :src="proj.imgs && proj.imgs[0]" :alt="proj.title + ' project thumbnail'" loading="lazy" decoding="async" />
                          </template>
                          <div class="dev-card-tag" style="background: #333; color: #888;">{{ proj.cat }}</div>
                          <div class="dev-card-year" style="position: absolute; bottom: 20px; left: 20px; font-size: 10px; font-weight: 800; opacity: 0.6; color: #fff;">COMPLETED // {{ proj.year }}</div>
                        </div>
                        <div class="dev-card-body">
                          <h3 class="dev-card-title">{{ proj.title }}</h3>
                          <p class="dev-card-desc">{{ proj.desc }}</p>
                          <div class="dev-card-tech">
                            <span>TECH STACK:</span> {{ proj.tech }}
                          </div>
                          <div style="display: flex; align-items: center; justify-content: space-between; margin-top: auto; padding-top: 15px;">
                            <!-- Read More / Action text -->
                            <a href="#" @click.prevent="toggleProjectDetails(proj.id)" style="color: #fff; opacity: 0.6; font-family: var(--font-wide); font-size: 11px; font-weight: 800; letter-spacing: 2px; text-decoration: none; padding: 10px 0; border-bottom: 1px solid rgba(255,255,255,0.2); transition: all 0.3s;" onmouseover="this.style.opacity='1'; this.style.color='#39FF14'; this.style.borderBottomColor='#39FF14'" onmouseout="this.style.opacity='0.6'; this.style.color='#fff'; this.style.borderBottomColor='rgba(255,255,255,0.2)'">READ MORE //</a>
                            <!-- Icons -->
                            <div style="display: flex; gap: 15px;">
                              <a :href="(proj.id === 5 || proj.cat === 'SCHOOL PROJECT' || proj.id === 3) ? '#' : proj.link" target="_blank" rel="noopener noreferrer" style="color: #fff; opacity: 0.6; transition: all 0.3s;" onmouseover="this.style.opacity='1'; this.style.color='#39FF14'; this.style.transform='translateY(-2px)'" onmouseout="this.style.opacity='0.6'; this.style.color='#fff'; this.style.transform='translateY(0)'" title="View GitHub Code" @click="proj.id === 5 ? ($event.preventDefault(), showAlert('Note: Affi Steaks link to be adjusted soon')) : (proj.cat === 'SCHOOL PROJECT' || proj.id === 3) ? ($event.preventDefault(), showAlert('Note: To be added soon')) : null">
                                <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
                              </a>
                              <a :href="(proj.id === 5 || proj.cat === 'SCHOOL PROJECT' || proj.id === 3) ? '#' : proj.link" target="_blank" rel="noopener noreferrer" style="color: #fff; opacity: 0.6; transition: all 0.3s;" onmouseover="this.style.opacity='1'; this.style.color='#39FF14'; this.style.transform='translateY(-2px) translate(2px, -2px)'" onmouseout="this.style.opacity='0.6'; this.style.color='#fff'; this.style.transform='translateY(0) translate(0, 0)'" title="Explore Live" @click="proj.id === 5 ? ($event.preventDefault(), showAlert('Note: Affi Steaks link to be adjusted soon')) : (proj.cat === 'SCHOOL PROJECT' || proj.id === 3) ? ($event.preventDefault(), showAlert('Note: To be added soon')) : null">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="18" height="18"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </template>

              </div>
              <!-- END PROJECT CARDS GRID -->


              <!-- TECH FOOTER -->
              <footer class="site-footer">
                <div class="footer-block footer-left">
                  <div class="p-icon-box" style="margin-bottom: 25px;">
                    <svg viewBox="0 0 24 24" fill="#39FF14" width="24" height="24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg>
                    <div class="p-icon-text" style="color: #39FF14;">TECH<br>STACK</div>
                  </div>
                  <div class="p-subcap" style="line-height: 1.8; color: #888;">
                    SCALABLE SaaS ARCHITECTURE<br>
                    VUE & TYPESCRIPT SPECIALIST<br>
                    FULL-STACK CLOUD SYSTEMS<br>
                    AVAILABLE FOR Q4 DEPLOYMENTS
                  </div>
                </div>

                <div class="footer-block footer-center">
                  <div class="footer-line" style="background: #39FF14;"></div>
                  <img src="./assets/logo.png" class="brand-logo-footer" alt="NG Tech" />
                  <div class="p-contact-style mt-4" style="color: #555;">© 2024 NDERU ENGINEERING.</div>
                </div>

                <div class="footer-block footer-right">
                  <div class="p-contact-style" style="opacity: 0.4;">BUILDING DIGITAL FUTURES</div>
                  <div class="p-contact-title" style="color: #39FF14; margin-top: 5px;">TECHNICAL INQUIRIES</div>
                  <div class="p-contact-email" style="color: #fff; margin-top: 10px;">nderugathoni26@gmail.com</div>
                </div>
              </footer>
            </div>
          </section>

          <!-- Dev Portal Close FAB -->
          <div class="floating-btn-group-portal">
            <div class="fab arrow-float" @click="toggleSoftwarePortal" style="background: #39FF14; color: #000; box-shadow: 0 0 20px rgba(57,255,20,0.4);" aria-label="Close software portal" title="Close software development archive">
              <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>

    <!-- SITE FOOTER -->
    <footer class="site-footer">
      <div class="footer-block footer-left">
        <div class="p-icon-box" style="margin-bottom: 25px;">
          <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg>
          <div class="p-icon-text">FAQ<br>INFO</div>
        </div>
        <div class="p-subcap" style="line-height: 2; margin-top: 15px;">
          INTL CLIENTS ACCEPTED<br>
          FULL-STACK WEB ARCHITECTURE<br>
          CREATIVE DIRECTION & BRANDING<br>
          AVAILABLE FOR 2024 DEPLOYMENTS
        </div>
      </div>

      <div class="footer-block footer-center">
        <div class="footer-line"></div>
        <img src="./assets/logo.png" class="brand-logo-footer" alt="NG Signature" />
        
        <!-- Social Interaction Row -->
        <div class="footer-socials">
          <a href="https://github.com/gathoninderu26" target="_blank" rel="noopener noreferrer" class="footer-social-icon" aria-label="Nderu Gathoni on GitHub">
            <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
          </a>
          <a href="https://twitter.com/NDERUGATHONI" target="_blank" rel="noopener noreferrer" class="footer-social-icon" aria-label="Nderu Gathoni on X Twitter">
            <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>
          </a>
          <a href="https://www.linkedin.com/in/nderu-gathoni-67226b241/" target="_blank" rel="noopener noreferrer" class="footer-social-icon" aria-label="Nderu Gathoni on LinkedIn">
            <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
          </a>
        </div>
        
        <div class="p-contact-style mt-4">© 2026 NDERU GATHONI. <br>ALL RIGHTS RESERVED.</div>
      </div>

      <div class="footer-block footer-right">
        <div class="p-contact-title">CONTACT & INQUIRIES</div>
        <div class="p-contact-email">nderugathoni26@gmail.com</div>
        <div class="p-contact-style">STREET STYLE CREATIVE</div>
        <div class="p-subcap" style="margin-top: 30px; line-height: 1.8;">
          NAIROBI, KENYA<br>
          GLOBAL DIGITAL NOMAD<br>
          TWITTER / @NDERUGATHONI<br>
          INSTAGRAM / @NDERUCREATIVE
        </div>
      </div>
    </footer>


    <!-- GLOBAL FLOATING ACTION BUTTONS (MAIN SITE) -->
    <div class="floating-btn-group-main">
      <a href="https://wa.me/254718574798" target="_blank" class="fab wa-float" aria-label="WhatsApp">
        <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.347-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.876 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>
      </a>
      <button class="fab arrow-float" v-show="showFloating" @click="scrollToTop" aria-label="Scroll to top">
        <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M12 4l-8 8h5v8h6v-8h5z"/></svg>
      </button>
    </div>

    <Teleport to="body">
      <Transition name="gallery-anim">
        <div class="doc-viewer-overlay" v-if="isDocViewerOpen" 
             @click.self="closeDoc"
             @touchstart="handleTouchStart"
             @touchend="handleTouchEnd">
          
          <!-- FLOATING CLOSE ACTION -->
          <button class="close-gallery doc-close" @click="closeDoc" aria-label="Close document viewer" title="Close document viewer">✕</button>

          <!-- PANORAMIC CERT NAVIGATION -->
          <template v-if="activeDocType === 'CERTIFICATIONS'">
            <button class="cert-nav-edge prev" @click="prevCert" aria-label="Previous certification" title="View previous certification">
               <svg viewBox="0 0 24 24" fill="currentColor"><path d="M15.41 16.59L10.83 12l4.58-4.59L14 6l-6 6 6 6 1.41-1.41z"/></svg>
            </button>
            <div class="cert-static-badge">{{ currentCertIndex + 1 }} / {{ certList.length }}</div>
            <button class="cert-nav-edge next" @click="nextCert" aria-label="Next certification" title="View next certification">
               <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/></svg>
            </button>
          </template>

          <div class="doc-floating-card">
            <div class="doc-viewer-container">
              <div class="pdf-wrapper" style="overflow: hidden !important;">
                 <div class="pdf-placeholder" style="width: 100%; height: 100%; overflow: hidden !important;">
                    <iframe :src="activeDocType === 'CV' ? '/docs/NDERU GATHONI(26)CV.pdf#toolbar=0&navpanes=0&scrollbar=0' : certList[currentCertIndex] + '#toolbar=0&navpanes=0&scrollbar=0'" 
                            style="width: calc(100% + 40px); height: 100%; border: none; overflow: hidden !important; -ms-overflow-style: none; scrollbar-width: none;"
                            scrolling="no"></iframe>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<style scoped>
/* Font loaded globally via index.html — no @import needed here */

:root {
  --font-wide: 'Plus Jakarta Sans', sans-serif;
  --font-body: 'Plus Jakarta Sans', sans-serif;
  --font-cursive: 'Plus Jakarta Sans', sans-serif;
}

html {
  scroll-behavior: smooth;
}

body {
  background: #000;
  color: #fff;
  margin: 0;
  overflow-x: hidden;
}

/* GLOBAL REVEAL ANIMATIONS */
.reveal {
  opacity: 0;
  transform: translateY(60px);
  transition: all 1s cubic-bezier(0.23, 1, 0.32, 1);
}

.reveal.visible {
  opacity: 1;
  transform: translateY(0);
}

.reveal-delay-1 { transition-delay: 0.2s; }
.reveal-delay-2 { transition-delay: 0.4s; }
.reveal-delay-3 { transition-delay: 0.6s; }

.hero {
  background: #000;
}

.about-section {
  background: #000;
}

.poster-section, .portfolio-container {
  background: #000;
  width: 100%;
  overflow-x: hidden;
  position: relative;
}

.work-section {
  background: #000;
}

.testimonials-section {
  background: #000;
}

.faq-section {
  background: #000;
}

.contact-section {
  background: #000;
}

.site-footer {
  background: #000;
  border-top: 1px solid #1a1a1a;
}

.section-brand-tag {
  font-family: var(--font-wide);
  font-size: 11px;
  font-weight: 950;
  letter-spacing: 6px;
  color: #fff;
  text-transform: uppercase;
  margin-bottom: 20px;
  display: block;
  opacity: 0.9;
  text-shadow: 1px 0 0 rgba(0,255,255,0.3), -1px 0 0 rgba(255,0,0,0.3);
}

/* NAV */
.logo-wrapper {
  display: flex;
  align-items: center;
  gap: 15px;
}

.brand-logo-nav {
  height: 35px;
  width: auto;
  filter: invert(1);
  mix-blend-mode: screen; /* Converts the white background out, leaving a white-painted transparent stamp that inverts due to difference */
}

/* Global Brand Stamps */
.brand-logo-inline {
  height: 70px;
  width: auto;
  margin-bottom: 20px;
  filter: invert(1);
  mix-blend-mode: screen; 
}

.ptr-logo {
  margin-bottom: 10px;
  height: 50px;
}

.work-logo {
  filter: invert(1);
  mix-blend-mode: screen; /* Converts solid white out on the dark #000 background of the work section */
  margin-bottom: 20px;
  height: 60px;
}

.brand-logo-footer {
  height: 100px;
  width: auto;
  filter: invert(1);
  mix-blend-mode: screen;
  margin-bottom: 15px;
}

.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 40px 60px;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  color: #fff;
  mix-blend-mode: difference;
}

.logo {
  font-family: var(--font-wide);
  font-weight: 700;
  font-size: 16px;
  letter-spacing: 2px;
}

.nav-right {
  display: flex;
  align-items: center;
  gap: 30px;
}

.social-icons {
  display: flex;
  gap: 15px;
}

.icon {
  color: #fff;
  transition: opacity 0.3s;
  cursor: pointer;
}

.icon:hover {
  opacity: 0.6;
}

.menu-btn {
  width: 30px;
  height: 24px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  background: transparent;
  padding: 5px 0;
  box-sizing: content-box;
  cursor: pointer;
}

.menu-btn .bar {
  width: 100%;
  height: 2px;
  background: #fff;
}

/* MOBILE NAV TOGGLE (SURGICAL CROSS) */
.mobile-nav-toggle {
  display: none;
  position: relative;
  width: 32px;
  height: 32px;
  cursor: pointer;
  z-index: 10005;
}

.mobile-nav-toggle span {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 18px;
  height: 2px;
  background: #fff;
  transition: all 0.5s cubic-bezier(0.19, 1, 0.22, 1);
}

.nav-cross-v { transform: translate(-50%, -50%) rotate(90deg); }
.nav-cross-h { transform: translate(-50%, -50%) rotate(0deg); }

.mobile-nav-toggle.open .nav-cross-v { transform: translate(-50%, -50%) rotate(135deg); width: 22px; }
.mobile-nav-toggle.open .nav-cross-h { transform: translate(-50%, -50%) rotate(45deg); width: 22px; }

/* HIGH-FIDELITY NAV SHEET (TRIANGLE GRID) */
.nav-sheet {
  position: fixed;
  inset: 0;
  z-index: 10000;
  background: rgba(0,0,0,0.6); /* Slightly darker for better contrast */
  backdrop-filter: blur(50px) saturate(1.2);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.nav-list-v2 {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 32px;
  position: relative;
  z-index: 2;
  width: 100vw;
}

.d-nav-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  cursor: pointer;
  padding: 10px;
  transition: all 0.4s cubic-bezier(0.19, 1, 0.22, 1);
}

.d-num {
  font-family: monospace;
  font-size: 9px;
  color: #555;
  letter-spacing: 2px;
  margin-bottom: 6px;
}

.d-label {
  font-family: var(--font-wide);
  font-size: 22px;
  font-weight: 850;
  letter-spacing: 5px;
  text-transform: uppercase;
  color: #fff;
  transition: all 0.5s ease;
}

.d-nav-item:hover .d-label {
  letter-spacing: 12px;
  transform: scale(1.08);
  opacity: 1;
  text-shadow: 0 0 20px rgba(255,255,255,0.4);
}

.snav-item:hover .snav-label {
  opacity: 1;
  letter-spacing: 5px;
  transform: translateY(-2px);
  text-shadow: 0 0 15px rgba(255,255,255,0.3);
}

.snav-item:hover .snav-dot {
  transform: scale(1.5);
  box-shadow: 0 0 10px #fff;
}

.sheet-close-btn {
  margin-top: 50px;
  padding: 10px 35px;
  border: 1px solid rgba(255,255,255,0.2);
  cursor: pointer;
  transition: all 0.4s ease;
  display: flex;
  justify-content: center;
  align-items: center;
}

.close-label {
  font-family: var(--font-wide);
  font-size: 10px;
  letter-spacing: 5px;
  color: #fff;
  opacity: 0.6;
}

.sheet-close-btn:hover {
  border-color: #fff;
  background: rgba(255,255,255,0.05);
}

.sheet-close-btn:hover .close-label {
  opacity: 1;
}

/* Transitions and Mobile adjustments */
.sheet-enter-from .nav-list-v2, .sheet-leave-to .nav-list-v2 {
  transform: translateY(30px);
  opacity: 0;
}

@media (max-width: 768px) {
  .nav-list-v2 { gap: 20px; }
  .d-label { font-size: 18px; letter-spacing: 4px; }
  .d-nav-item:hover .d-label { letter-spacing: 8px; transform: scale(1.05); }
}

/* SHEET TRANSITION */
.sheet-enter-active, .sheet-leave-active { transition: all 0.7s cubic-bezier(0.19, 1, 0.22, 1); }
.sheet-enter-from, .sheet-leave-to { opacity: 0; backdrop-filter: blur(0px); }
.sheet-enter-from .triangle-nav-grid, .sheet-leave-to .triangle-nav-grid {
  transform: scale(0.9) translateY(20px);
  opacity: 0;
}

@media (max-width: 1024px) {
  .mobile-nav-toggle { display: flex; }
  .navbar .desktop-only, 
  .navbar .social-icons,
  .navbar .menu-btn { display: none !important; }
}

.section-header-archival {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  margin-bottom: 100px;
  padding: 0 50px;
  max-width: 1400px;
}

.section-title-archival {
  font-family: var(--font-wide);
  font-size: 50px; /* Base for desktop */
  font-size: clamp(32px, 5vw, 60px);
  font-weight: 900;
  color: #fff;
  text-transform: uppercase;
  letter-spacing: -2px;
  line-height: 1;
  margin: 0;
}

.section-title-archival i {
  font-weight: 300;
  font-style: italic;
  color: rgba(255,255,255,0.6);
}

.section-rule-archival {
  width: 150px;
  height: 1px;
  background: #fff;
  margin-top: 30px;
}

@media (max-width: 768px) {
  .section-header-archival {
    padding: 0 30px;
    margin-bottom: 60px;
  }
  .section-title-archival {
    font-size: 10vw;
  }
  .section-rule-archival {
    width: 80px;
  }
}

/* HERO SECTION */
.hero {
  position: relative;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  overflow: hidden;
  background: #000;
}

/* Creative hero background */
.hero-bg {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
  z-index: 1;
}

.hb {
  position: absolute;
  font-family: var(--font-wide);
  color: rgba(255,255,255,0.05);
  text-transform: uppercase;
  font-weight: 700;
  letter-spacing: 2px;
  line-height: 1.4;
  white-space: nowrap;
  pointer-events: auto; /* Enable interaction */
  transition: all 0.6s cubic-bezier(0.23, 1, 0.32, 1);
  cursor: default;
}

.hb:hover {
  color: rgba(255,255,255,0.2);
  transform: scale(1.05) translateX(10px);
}

.hb-top-left  { top: 6%;  left: 4%;   font-size: 10px; }
.hb-top-right { top: 6%;  right: 4%;  font-size: 12px; letter-spacing: 8px; }
.hb-cross     { font-size: 30px; color: rgba(255,255,255,0.04); }
.hb-cross-1   { top: 15%; left: 30%; }
.hb-cross-2   { top: 65%; left: 60%; }
.hb-cross-3   { top: 40%; right: 8%; font-size: 50px; }
.hb-mid-left  { top: 45%; left: 3%;  font-size: 9px;  line-height: 2; }
.hb-mid-right { top: 30%; right: 3%; font-size: 9px;  line-height: 2; text-align: right; }
.hb-word-1 { 
  font-size: 80px; 
  color: rgba(255,255,255,0.03); 
  top: 10%; 
  left: 25%; 
  letter-spacing: 0; 
  animation: float 20s infinite alternate ease-in-out;
}
.hb-word-2 { 
  font-size: 70px; 
  color: rgba(255,255,255,0.03); 
  top: 55%; 
  left: 5%;  
  letter-spacing: 0; 
  animation: float 25s infinite alternate-reverse ease-in-out;
}
.hb-word-3 { 
  font-size: 60px; 
  color: rgba(255,255,255,0.03); 
  bottom: 10%; 
  right: 5%; 
  letter-spacing: 0; 
  animation: float 18s infinite alternate ease-in-out;
}

@keyframes float {
  0% { transform: translate(0, 0); }
  100% { transform: translate(30px, 20px); }
}
.hb-bottom-left  { bottom: 5%; left: 4%;  font-size: 9px; }
.hb-bottom-right { bottom: 5%; right: 4%; font-size: 9px; }

/* Decorative rule lines */
.hb-line {
  position: absolute;
  background: rgba(255,255,255,0.05);
}
.hb-line-h1 { top: 25%;  left: 0; right: 0; height: 1px; }
.hb-line-h2 { bottom: 20%; left: 0; right: 0; height: 1px; }
.hb-line-v1 { top: 0; bottom: 0; left: 50%; width: 1px; }

/* Dot grid overlay */
.hb-dot-grid {
  position: absolute;
  inset: 0;
  background-image: radial-gradient(circle, rgba(255,255,255,0.05) 1px, transparent 1px);
  background-size: 40px 40px;
  transform: translateY(calc(var(--scroll-y, 0) * 0.2px)); /* Subparallax */
}

.hero-ring {
  position: absolute;
  width: 600px;
  height: 600px;
  border: 1.5px solid rgba(255,255,255,0.1);
  border-radius: 50%;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  pointer-events: none;
  z-index: 2;
}

.main-title-container {
  position: relative;
  z-index: 3;
  padding-left: 10vw;
  margin-top: 5vh;
}

.hero-ring {
  position: absolute;
  width: 600px;
  height: 600px;
  border: 1.5px solid rgba(255,255,255,0.1);
  border-radius: 50%;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  pointer-events: none;
}

.title-line {
  font-family: var(--font-wide);
  font-weight: 900;
  font-size: 13vw;
  line-height: 0.85;
  letter-spacing: -4px;
  text-transform: uppercase;
  color: #fff;
}

.s-outline {
  -webkit-text-stroke: 2.5px #fff;
  color: transparent !important;
}

.s-solid {
  color: #fff !important;
}

.s-yellow {
  color: #fff !important; /* Shifting to pure white per request */
}

.title-meta {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 25px;
  padding-left: 5px;
  font-family: var(--font-wide);
  font-size: 13px;
  letter-spacing: 5px;
  font-weight: 800;
  color: #fff;
}

.meta-line {
  width: 50px;
  height: 2.5px;
  background: #fff;
}

.title-cursive {
  font-family: var(--font-wide);
  font-weight: 900;
  font-size: 13vw;
  line-height: 0.85;
  color: #fff;
  text-transform: uppercase;
  letter-spacing: -4px;
}

.indent-1 {
  margin-left: 20vw;
  display: inline-block;
}

.indent-2 {
  margin-left: 15vw;
  display: inline-flex;
  align-items: baseline;
}

.year-dot {
  width: 10px;
  height: 10px;
  background: #fff;
  border-radius: 50%;
  margin: 0 15px;
}

.hero-mobile-cta {
  display: none;
}

@media (max-width: 1024px) {
  .desktop-only { display: none !important; }
  .hero-mobile-cta {
    display: flex;
    justify-content: center;
    width: 100%;
    margin-top: 50px;
    position: relative;
    z-index: 10;
  }
}

/* HERO FOOTER TRIANGLE & ROW */
.title-meta-base-row {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 95%;
  margin-top: 50px;
  position: relative;
  z-index: 5;
}

.hero-footer-label-v2 {
  display: flex;
  align-items: center;
  gap: 20px;
  position: relative;
  z-index: 5;
  margin-left: 10vw;
  margin-right: auto;
}

.official-tag {
  font-size: 2vw !important;
  letter-spacing: 8px !important;
  font-weight: 850 !important;
  opacity: 0.6 !important;
  position: absolute;
  right: 0;
  white-space: nowrap;
}

.hf-sep {
  color: #fff;
  opacity: 0.2;
  font-family: var(--font-wide);
  font-size: 10px;
  font-weight: 800;
}

.hf-line-1, .hf-line-2, .hf-line-3, .hf-line-4 {
  font-family: var(--font-wide);
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 5px;
  color: #fff;
  opacity: 0.6;
  text-transform: uppercase;
  white-space: nowrap;
}

.hf-line-1 { font-size: 8px; opacity: 0.4; }
.hf-line-2 { font-size: 12px; opacity: 0.8; letter-spacing: 8px; }
.hf-line-3 { font-size: 10px; opacity: 0.5; }
.hf-line-4 { font-size: 12px; opacity: 1; letter-spacing: 2px; color: #fff; }

@media (max-width: 768px) {
  .title-meta-base-row {
    flex-direction: column;
    align-items: center;
    gap: 30px;
    margin-top: 40px;
  }
  .hero-footer-label-v2 {
    flex-direction: column;
    gap: 8px;
    margin-top: 0;
  }
  .official-tag {
    font-size: 6vw !important;
    text-align: center;
    order: -1;
  }
}

.year {
  font-family: var(--font-body);
  font-size: 1.5vw;
  font-weight: 500;
}

/* SIDEBARS */
.hero-left-sidebar {
  position: absolute;
  left: 50px;
  bottom: 250px;
  z-index: 10;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 100px;
  color: #fff;
}

.shop-now {
  font-family: var(--font-body);
  font-size: 16px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 3px;
  border: 1px solid #fff;
  color: #fff;
  padding: 18px 45px;
  position: relative;
  background: transparent;
  transition: all 0.3s;
  cursor: pointer;
}

.shop-now::before {
  content: '';
  position: absolute;
  left: -100vw;
  top: 50%;
  width: 100vw;
  height: 1px;
  background: #fff;
  z-index: -1;
}

.shop-now:hover {
  background: #fff;
  color: #000;
}

.fixed-scroll-indicator {
  position: fixed;
  left: 50px;
  bottom: 80px;
  z-index: 100;
  mix-blend-mode: difference;
  pointer-events: none; /* Prevents it from blocking clicks */
}

.scroll-wrapper {
  display: flex;
  align-items: center;
  gap: 15px;
  transform: rotate(-90deg);
  transform-origin: left center;
}

.scroll-line {
  width: 60px;
  height: 1px;
  background: #fff;
}

.scroll-text {
  font-family: var(--font-wide);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 2px;
  color: #fff;
}

/* RATINGS BAR */
.ratings-bar {
  background: #000;
  padding: 60px 0;
  border-top: 1px solid rgba(255,255,255,0.1);
  border-bottom: 1px solid rgba(255,255,255,0.1);
  z-index: 10;
  position: relative;
}

.ratings-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 50px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.rating-item {
  display: flex;
  flex-direction: column;
  gap: 15px;
  flex: 1;
}

.r-top {
  display: flex;
  align-items: center;
  gap: 20px;
}

.r-label {
  font-family: var(--font-wide);
  font-size: 11px;
  letter-spacing: 2px;
  color: #888;
}

.r-stars {
  color: #fff;
  font-size: 12px;
  letter-spacing: 4px;
}

.r-val {
  font-family: var(--font-wide);
  font-size: 28px;
  font-weight: 800;
  color: #fff;
}

.r-val i {
  font-family: var(--font-cursive);
  text-transform: none;
  font-weight: 400;
  font-style: italic;
  font-size: 32px;
  color: #fff;
  margin-left: 5px;
}

.rating-v-rule {
  width: 1px;
  height: 60px;
  background: rgba(255,255,255,0.1);
  margin: 0 60px;
}

@media (max-width: 768px) {
  .ratings-container {
    flex-direction: column;
    gap: 50px;
    text-align: center;
  }
  .r-top {
    justify-content: center;
  }
  .rating-v-rule {
    width: 80%;
    height: 1px;
    margin: 0 auto;
  }
  .r-val { font-size: 24px; }
  .r-val i { font-size: 28px; }
}

/* Floating Action Buttons */
.floating-btn {
  position: fixed;
  right: 50px;
  z-index: 100;
  color: #fff;
  background: transparent;
  border: none;
  padding: 0;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.3s ease, opacity 0.4s ease;
  mix-blend-mode: difference;
}

.floating-wa {
  bottom: 110px; /* WhatsApp above the arrow */
}

.floating-scrolltop {
  bottom: 50px; /* Arrow sits at the bottom */
}

.floating-btn svg {
  width: 36px;
  height: 36px;
}

.floating-btn:hover {
  transform: scale(1.15);
}

/* SOFTWARE HUB ADAPTIVE CLASSES */
.portal-hero-header {
  padding: 80px 60px 50px;
  border-bottom: 1px solid rgba(57,255,20,0.06);
}

.portal-metrics-wrap {
  display: flex;
  gap: 30px;
}

.portal-split-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
}

.tech-arch-grid, .cofounder-split-grid {
  grid-template-columns: 1fr 1px 1fr !important;
  gap: 0;
}

/* DEV GRID (SEGMENTED SOFTWARE PORTAL) */
.dev-section-label {
  display: flex;
  align-items: center;
  gap: 15px;
  font-family: var(--font-wide);
  font-size: 12px;
  font-weight: 900;
  letter-spacing: 4px;
  color: #fff;
  margin-bottom: 40px;
}

.dev-section-label span {
  color: #39FF14;
  opacity: 0.8;
}

.dev-grid-v2 {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 30px;
}

 .status-pulse {
  width: 8px;
  height: 8px;
  background: #39FF14;
  border-radius: 50%;
  box-shadow: 0 0 10px #39FF14;
  animation: pulse-dot 2s infinite;
}
@keyframes pulse-dot {
  0% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.5); opacity: 0.5; }
  100% { transform: scale(1); opacity: 1; }
}

.dev-card-v2 {
  background: #080808;
  border: 1px solid rgba(57,255,20,0.05);
  border-radius: 15px;
  overflow: hidden;
  transition: all 0.5s cubic-bezier(0.19, 1, 0.22, 1);
  position: relative;
  text-align: left;
}

.live-card {
  border: 1px solid rgba(57,255,20,0.15);
  box-shadow: 0 0 40px rgba(57,255,20,0.05);
}

.live-card:hover {
  border-color: #39FF14;
  box-shadow: 0 30px 60px rgba(57,255,20,0.1);
}

.dev-card-v2:hover {
  transform: translateY(-10px);
  border-color: rgba(255,255,255,0.4);
  box-shadow: 0 30px 60px rgba(0,0,0,0.8);
}

.live-btn {
  background: #39FF14 !important;
  border-color: #39FF14 !important;
  color: #000 !important;
}

.live-btn:hover {
  background: #fff !important;
  border-color: #fff !important;
  color: #000 !important;
}

.dev-card-img {
  width: 100%;
  height: 280px; /* Increased for mockups */
  position: relative;
  overflow: hidden;
}

.dev-card-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0.5;
  transition: transform 0.8s;
}

.dev-card-v2:hover .dev-card-img img {
  opacity: 1;
}

.dev-card-tag {
  position: absolute;
  top: 20px;
  right: 20px;
  background: #39FF14;
  color: #000;
  padding: 4px 12px;
  font-size: 10px;
  font-weight: 800;
  font-family: var(--font-wide);
  letter-spacing: 1px;
}

.dev-card-body {
  padding: 40px;
}

.dev-card-title {
  font-family: var(--font-wide);
  font-size: 18px;
  font-weight: 800;
  margin-bottom: 12px;
  color: #fff;
  letter-spacing: -1px;
}

.dev-contact-section {
  padding: 150px 50px;
  max-width: 1400px;
  margin: 0 auto;
  border-top: 1px solid rgba(255,255,255,0.05);
}

.dev-card-desc {
  font-size: 14px;
  line-height: 1.6;
  color: #888;
  margin-bottom: 30px;
}

.dev-card-tech {
  font-size: 11px;
  font-weight: 700;
  color: #555;
  letter-spacing: 1px;
  margin-bottom: 25px;
  border-top: 1px solid rgba(255,255,255,0.05);
  padding-top: 20px;
}

.dev-card-tech span {
  color: #39FF14;
}

.dev-card-btn {
  background: transparent;
  border: 1px solid rgba(255,255,255,0.1);
  color: #fff;
  padding: 12px 25px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 2px;
  cursor: pointer;
  transition: all 0.3s;
}

.dev-card-btn:hover {
  background: #fff;
  color: #000;
}

@media (max-width: 900px) {
  .dev-grid-v2 { grid-template-columns: 1fr; }
}

/* =========================================
   PORJECT BADGE BUTTONS (PORTAL HINTS)
========================================= */
.about-section {
  padding: 150px 0 250px;
  background: #000;
  position: relative;
  z-index: 5;
  border-top: 1px solid #1a1a1a;
  display: flex;
  justify-content: center;
}

.about-stack-container {
  max-width: 1400px;
  width: 100%;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 150px;
}

.about-card {
  position: absolute;
  transition: all 1.2s cubic-bezier(0.19, 1, 0.22, 1);
}

.about-card-visual {
  width: 450px;
  height: 550px;
  border: 1px solid rgba(255,255,255,0.05);
  background: transparent;
  top: 10%;
  left: 12%; /* Moved left to make room for right-side bio */
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  z-index: 1;
}

.about-stack-portrait {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: grayscale(1) brightness(0.6);
  transition: all 1.2s cubic-bezier(0.19, 1, 0.22, 1);
}

.about-stack-container:hover .about-stack-portrait {
  filter: grayscale(0) brightness(1);
  transform: scale(1.05);
}

.card-outline-label {
  position: absolute;
  bottom: 40px;
  font-family: var(--font-wide);
  font-size: 9px;
  letter-spacing: 4px;
  opacity: 0.2;
  color: #fff;
}

.about-card-bio {
  width: 600px;
  background: rgba(0,0,0,0.5); /* Semi-transparent for high-tension overlap visibility */
  backdrop-filter: blur(25px);
  -webkit-backdrop-filter: blur(25px);
  padding: 80px 60px;
  border: 1px solid rgba(255,255,255,0.1);
  box-shadow: 40px 40px 100px rgba(0,0,0,1);
  z-index: 10;
  position: absolute;
  top: 58%; /* Nudged bottom for better visual breathing room */
  left: 55%; 
  transform: translate(-35%, -35%);
}

.p-badge {
  display: inline-block;
  color: #fff;
  border: 1px solid rgba(255,255,255,0.2);
  padding: 6px 15px;
  font-family: var(--font-wide);
  font-size: 9px;
  font-weight: 850;
  letter-spacing: 3px;
  text-transform: uppercase;
  margin-bottom: 30px;
}

.about-heading {
  font-family: var(--font-wide);
  font-size: 32px;
  font-weight: 800;
  color: #fff;
  margin-bottom: 25px;
}

.p-desc {
  color: #fff; /* Readable pure white as requested */
  line-height: 1.6;
  font-size: 15px;
  max-width: 500px;
}

.about-heading i {
  font-family: var(--font-cursive);
  text-transform: none;
  font-weight: 400;
  font-style: italic;
  font-size: 32px;
}

.about-card-stats {
  background: #111; /* Dark shade */
  color: #fff;
  padding: 30px 40px;
  display: flex;
  align-items: center;
  gap: 30px;
  border: 1px solid rgba(255,255,255,0.1);
  z-index: 20;
  position: absolute;
  bottom: -40px; /* Anchored to parent Bio card corner */
  right: -40px;
  box-shadow: 20px 20px 50px rgba(0,0,0,0.8);
}

.stat-row {
  display: flex;
  align-items: baseline;
  gap: 10px;
}

.stat-num {
  font-family: var(--font-wide);
  font-size: 24px;
  font-weight: 900;
}

.stat-text {
  font-family: var(--font-wide);
  font-size: 8px;
  font-weight: 800;
  text-transform: uppercase;
  line-height: 1.2;
}

.stat-divider {
  width: 1px;
  height: 40px;
  background: rgba(255,255,255,0.1);
}

/* INTERACTIVE SHIFT EFFECTS */
.about-stack-container:hover .about-card-visual {
  transform: translate(-20px, -20px);
}

.about-stack-container:hover .about-card-bio {
  transform: translate(-38%, -43%);
  box-shadow: 60px 60px 120px rgba(0,0,0,1);
}

.about-stack-container:hover .about-card-stats {
  transform: translate(20px, 20px);
}

/* SKILL CHIPS */
.about-skill-stack {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin: 30px 0;
}

.skill-chip {
  font-family: var(--font-wide);
  font-size: 9px;
  font-weight: 800;
  padding: 6px 12px;
  border: 1px solid rgba(255,255,255,0.1);
  color: #888;
  letter-spacing: 1px;
  transition: all 0.3s;
}

.skill-chip:hover {
  border-color: #fff;
  color: #fff;
  background: rgba(255,255,255,0.05);
}

.about-cta {
  background: transparent;
  border: 1px solid rgba(255,255,255,0.2);
  color: #fff;
  font-family: var(--font-wide);
  font-size: 11px;
  font-weight: 800;
  padding: 12px 25px;
  letter-spacing: 2px;
  cursor: pointer;
  transition: all 0.3s;
}

.about-cta:hover {
  background: #333;
  color: #fff;
  border-color: #fff;
}

.about-cards-row {
  width: 100%;
  position: relative;
  min-height: 850px;
  display: flex;
  justify-content: center;
}

@media (max-width: 1024px) {
  .about-stack-container { 
    height: auto; 
    flex-direction: column; 
    padding: 0 5vw; 
    gap: 0;
    margin-bottom: 50px;
  }
  .about-cards-row {
    height: auto;
    min-height: auto;
    flex-direction: column;
    align-items: center;
    gap: 40px;
  }
  .about-card { 
    position: relative; 
    inset: auto !important; 
    transform: none !important; 
    width: 85vw !important; 
    max-width: 420px; 
    box-shadow: none;
    margin: 0 auto;
  }
  .about-card-visual {
    height: 320px !important;
  }
  .about-card-bio {
    padding: 40px 30px;
    backdrop-filter: none;
    background: #000;
  }
  .about-card-stats { 
    position: relative;
    inset: auto !important;
    align-self: center; 
    margin: 40px 0 0 -20px;
    width: fit-content;
    box-shadow: none;
  }
}

/* =========================================
   POSTER SECTION (EXACT LAYOUT MATCHER)
========================================= */
/* TRIPTYCH EXPERTISE SECTION (v2) */
.expertise-v2-section {
  padding: 180px 0;
  background: #000;
  position: relative;
  overflow: hidden;
  border-top: 1px solid rgba(255,255,255,0.05);
}

.expertise-v2-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 50px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 80px;
  text-align: center;
}

.expertise-triptych {
  width: 100%;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 30px;
  align-items: center;
}

.triptych-card {
  position: relative;
  background: transparent;
  overflow: visible;
  transition: all 0.8s cubic-bezier(0.23, 1, 0.32, 1);
}

.t-card-inner {
  width: 100%;
  position: relative;
  overflow: hidden;
  background: #000;
}

.center-card .t-card-inner {
  height: 600px;
}

.side-card .t-card-inner {
  height: 500px;
}

.t-card-inner {
  width: 100%;
  height: 100%;
  position: relative;
}

.t-card-inner img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0.4;
  transition: all 1s ease;
  filter: grayscale(100%);
}

.triptych-card:hover img {
  opacity: 1;
  transform: scale(1.1);
  filter: grayscale(0%);
}

/* TEXTURE OVERLAY FOR PHOTOGRAPHY: Card Face at rest */
.t-card-texture-overlay {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
  opacity: 0.6; /* Subtly faded at rest as requested */
  z-index: 4; /* Below metadata (z-10) but above imagery */
  pointer-events: none;
  mix-blend-mode: normal; 
  transition: opacity 0.6s cubic-bezier(0.19, 1, 0.22, 1);
}

.triptych-card:hover .t-card-texture-overlay {
  opacity: 0; /* Dissolve to reveal the clear carousel */
}

.t-card-overlay-v3 {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 60%);
  display: flex;
  align-items: flex-end;
  padding: 40px;
  opacity: 1;
  z-index: 10; /* Ensure metadata is always on top (above silhouette z-4) */
  transition: all 0.5s ease;
}

.overlay-meta-v2 {
  text-align: left;
}

.t-card-index {
  font-family: var(--font-wide);
  font-size: 14px;
  color: #fff;
  letter-spacing: 4px;
}

.expertise-v2-header {
  border-left: 2px solid #fff;
  padding-left: 30px;
}

.expertise-v2-title-styled {
  font-family: var(--font-wide);
  font-size: 80px;
  font-weight: 950;
  margin-top: 15px;
  text-transform: uppercase;
  letter-spacing: -4px;
  color: #fff;
  line-height: 0.9;
}

.expertise-v2-title-styled i {
  font-family: var(--font-wide);
  text-transform: uppercase;
  font-weight: 300;
  font-style: italic;
  font-size: 80px;
  color: rgba(255,255,255,0.8);
  margin-left: 15px;
  letter-spacing: -2px;
}

@media (max-width: 1024px) {
  .expertise-v2-section {
    padding: 100px 0;
  }
  .expertise-v2-container {
    padding: 0;
    gap: 40px;
  }
  .expertise-triptych {
    display: flex;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    gap: 20px;
    padding: 0 20px 40px;
    -webkit-overflow-scrolling: touch;
  }
  .expertise-triptych::-webkit-scrollbar {
    display: none;
  }
  .expertise-triptych-item {
    flex: 0 0 280px;
    scroll-snap-align: start;
  }
  .expertise-v2-title-styled,
  .expertise-v2-title-styled i {
    font-size: 10vw;
    letter-spacing: -1px;
    margin-left: 0;
  }
  .t-card-inner, .center-card .t-card-inner, .side-card .t-card-inner {
    height: 350px !important;
  }
}

.expertise-v2-cta {
  background: transparent;
  border: 1px solid rgba(255,255,255,0.1);
  padding: 18px 40px;
  font-family: var(--font-wide);
  font-size: 11px;
  font-weight: 800;
  color: #fff;
  cursor: pointer;
  transition: all 0.4s ease;
  letter-spacing: 2px;
}

.expertise-v2-cta:hover {
  background: #fff;
  color: #000;
  transform: translateY(-5px);
  border-color: #fff;
}

/* DIAGONAL SPLIT PROTOCOL (PROJECT 3) */
.diagonal-split-container {
  width: 100%;
  height: 500px; /* Restored to original placeholder height */
  position: relative;
  overflow: hidden;
  background-image: url('https://i.pinimg.com/736x/77/4f/25/774f250de3e1988eb2ba84eae2520dc6.jpg');
  background-size: cover;
  background-position: center;
  border: 1px solid rgba(255,255,255,0.05);
}

.diag-half {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.5s cubic-bezier(0.19, 1, 0.22, 1);
  cursor: pointer;
}

.diag-half.cv {
  background: linear-gradient(135deg, rgba(0,0,0,0.5), transparent);
  clip-path: polygon(0 0, 100% 0, 0 100%);
  z-index: 10;
}

.diag-half.certifications {
  background: linear-gradient(-45deg, rgba(0,0,0,0.5), transparent);
  clip-path: polygon(100% 0, 100% 100%, 0 100%);
  z-index: 5;
}

.diag-label {
  font-family: var(--font-wide);
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 4px;
  color: #fff;
  opacity: 1;
  background: rgba(0,0,0,0.6);
  backdrop-filter: blur(10px);
  padding: 15px 30px;
  border-radius: 50px;
  border: 1px solid rgba(255,255,255,0.1);
  transition: all 0.4s cubic-bezier(0.19, 1, 0.22, 1);
  box-shadow: 0 10px 30px rgba(0,0,0,0.5);
  pointer-events: none;
}

.diag-half.cv .diag-label { transform: translate(-30%, -30%); }
.diag-half.certifications .diag-label { transform: translate(30%, 30%); }

.diag-half:hover {
  z-index: 100;
  background: #fff;
  clip-path: none; /* Expand on hover to take full focus if needed, or keep split */
}

.diag-half:hover .diag-label {
  background: #fff;
  color: #000;
  transform: translate(0, 0) scale(1.1);
  letter-spacing: 6px;
}

/* DOCUMENT VIEWER OVERLAY: Floating Card Protocol */
.doc-viewer-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.3); /* Ultra clear backdrop */
  backdrop-filter: blur(5px);
  z-index: 10000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px;
}

.doc-close {
  position: absolute;
  top: 8vh;
  right: calc(50% - 430px);
  background: #fff;
  color: #000;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  font-weight: 800;
  z-index: 10001;
  box-shadow: 0 10px 30px rgba(0,0,0,0.5);
}

.doc-floating-card {
  max-width: 750px; /* Reduced width for a sleeker document profile */
  width: 100%;
  height: 85vh; /* Fixed height for full-card utilization */
  background: #000; /* Pure black card for the PDF */
  border: 1px solid rgba(255,255,255,0.05);
  display: flex;
  flex-direction: column;
  box-shadow: 0 100px 200px rgba(0,0,0,1);
  overflow: hidden;
  position: relative;
  animation: cardPop 0.6s cubic-bezier(0.19, 1, 0.22, 1);
}

@keyframes cardPop {
  0% { opacity: 0; transform: scale(0.98) translateY(20px); }
  100% { opacity: 1; transform: scale(1) translateY(0); }
}

/* CERT CAROUSEL PANORAMIC NAV */
.cert-nav-edge {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: rgba(255,255,255,0.05);
  border: 1px solid rgba(255,255,255,0.1);
  color: #fff;
  width: 60px;
  height: 60px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 10001;
  transition: all 0.4s cubic-bezier(0.19, 1, 0.22, 1);
  backdrop-filter: blur(10px);
}

.cert-nav-edge svg {
  width: 24px;
  height: 24px;
}

.cert-nav-edge.prev { left: calc(50% - 430px); }
.cert-nav-edge.next { right: calc(50% - 430px); }

.cert-nav-edge:hover {
  background: #fff;
  color: #000;
  transform: translateY(-50%) scale(1.1);
}

.cert-static-badge {
  position: absolute;
  top: 40px;
  left: 50%;
  transform: translateX(-50%);
  font-family: var(--font-wide);
  font-size: 11px;
  letter-spacing: 5px;
  color: #fff;
  opacity: 0.3;
  z-index: 10001;
}

/* HIDE ARROWS ON MOBILE & ENABLE SWIPE */
@media (max-width: 1024px) {
  .cert-nav-edge {
    display: none;
  }
}

.doc-viewer-container {
  width: 100%;
  height: 100%;
  background: #000;
  overflow: hidden;
}

.doc-viewer-container::-webkit-scrollbar {
  display: none;
}

.pdf-wrapper {
  width: 100%;
  height: 100%;
  position: relative;
}

.pdf-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: rgba(255,255,255,0.02);
}

/* =========================================
   RE-DESIGNED WORK SECTION (V2)
========================================= */
.work-section {
  background: #000;
  color: #fff;
  padding: 150px 0;
  overflow: hidden;
}

.work-container-v2 {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 50px;
}

.work-header {
  margin-bottom: 100px;
  position: relative;
}

.work-big-title {
  font-family: var(--font-wide);
  font-size: 40px;
  font-weight: 800;
  margin-top: 20px;
  text-transform: uppercase;
  letter-spacing: -1px;
}

.work-big-title i {
  font-family: var(--font-cursive);
  text-transform: none;
  font-weight: 400;
  font-style: italic;
  font-size: 48px;
  margin-left: -10px;
}

.work-rule {
  width: 100%;
  height: 2px;
  background: #fff;
  margin-top: 20px;
}

.work-grid-staggered {
  display: flex;
  justify-content: space-between;
  gap: 40px;
  margin-top: -50px;
}

.work-item {
  flex: 1;
  position: relative;
}

.item-2 { margin-top: 80px; }
.item-3 { margin-top: 160px; }

.neon-highlight {
  border-color: #fff !important;
  box-shadow: 0 0 50px rgba(255,255,255,0.4), inset 0 0 20px rgba(255,255,255,0.2) !important;
  transform: scale(1.02);
  transition: all 0.5s cubic-bezier(0.19, 1, 0.22, 1);
  z-index: 50;
}

.work-item-inner {
  position: relative;
  transition: transform 0.5s ease;
}

.work-item-inner:hover {
  transform: translateY(-20px);
}

.work-flag {
  position: absolute;
  top: -30px;
  left: 0;
  color: #fff;
  z-index: 10;
}

.work-img-staggered {
  width: 100%;
  height: 500px;
  object-fit: cover;
  filter: grayscale(1) contrast(1.2);
  transition: filter 0.5s ease, transform 0.1s linear;
  transform-style: preserve-3d;
  /* Basic parallax placeholder - will refine with script or calc if needed */
}

.work-item-inner:hover .work-img-staggered {
  filter: grayscale(0) contrast(1);
  transform: scale(1.05); /* Zoom on hover for depth */
}.work-img-parallax {
  transform: translateY(calc(var(--scroll-y, 0) * 0.05px));
}

.work-placeholder-bg {
  width: 100%;
  height: 500px;
  background: #000;
  display: flex;
  align-items: center;
  justify-content: center;
}

.work-logo-staggered {
  height: 120px;
  opacity: 0.3;
  filter: invert(1);
}

.work-meta {
  margin-top: 25px;
}

.work-id {
  font-family: monospace;
  font-size: 10px;
  color: #888;
  letter-spacing: 2px;
}

.work-title {
  font-family: var(--font-wide);
  font-size: 20px;
  font-weight: 700;
  margin-top: 10px;
}

.work-footer-rule {
  width: 100%;
  height: 2px;
  background: rgba(255,255,255,0.1);
  margin: 150px 0 40px;
}

.work-quote-footer {
  max-width: 600px;
}

/* =========================================
   SHUTTER BEBZ GALLERY
========================================= */
.shutter-section {
  background: #000;
  padding: 0;
  min-height: 100vh;
}

.gallery-overlay {
  position: fixed;
  inset: 0;
  background: #000;
  z-index: 9999;
  overflow-y: auto;
  padding: 0;
  scroll-behavior: smooth; /* Smooth scrolling for portal */
}

.close-gallery {
  position: fixed;
  top: 40px;
  right: 50px;
  z-index: 10000;
  background: transparent;
  color: #fff;
  border: 1px solid rgba(255,255,255,0.3);
  padding: 12px 24px;
  font-family: var(--font-wide);
  font-size: 10px;
  letter-spacing: 2px;
  cursor: pointer;
  transition: all 0.3s;
}

.close-gallery:hover {
  background: #fff;
  color: #000;
}

/* PAGINATION DOTS */
.bottom-pagination-v3 {
  display: flex;
  justify-content: center;
  gap: 15px;
  padding: 60px 0;
}

.page-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: rgba(255,255,255,0.1);
  cursor: pointer;
  transition: all 0.3s;
}

.page-dot.active {
  background: #fff;
  transform: scale(1.3);
  box-shadow: 0 0 15px rgba(255,255,255,0.5);
}

/* CINEMATIC LIGHTBOX MODAL */
.lightbox-modal {
  position: fixed;
  inset: 0;
  z-index: 20000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px;
}

.lightbox-overlay {
  position: absolute;
  inset: 0;
  background: rgba(0,0,0,0.85); /* Slightly clearer background */
  backdrop-filter: blur(5px); /* Minimalist blur */
}

.lightbox-content {
  position: relative;
  max-width: 75%; /* Reduced width */
  max-height: 70vh; /* Reduced height */
  z-index: 20001;
  display: flex;
  justify-content: center;
  align-items: center;
}

.lightbox-img {
  width: auto;
  height: auto;
  max-width: 100%;
  max-height: 70vh; /* Reduced height */
  object-fit: contain;
  box-shadow: 0 40px 100px rgba(0,0,0,1);
  border: 4px solid rgba(255,255,255,0.05);
}

.lb-card-close {
  position: absolute;
  top: -50px;
  right: -50px;
  background: rgba(255,255,255,0.1);
  border: 1px solid rgba(255,255,255,0.2);
  color: #fff;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  cursor: pointer;
  z-index: 20002;
  transition: all 0.3s;
}
.lb-card-close:hover { 
  background: #fff;
  color: #000;
  transform: scale(1.1);
}

@media (max-width: 1200px) {
  .lb-card-close { top: 10px; right: 10px; background: rgba(0,0,0,0.5); }
}

.lightbox-nav {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: rgba(255,255,255,0.1);
  border: 1px solid rgba(255,255,255,0.2);
  color: #fff;
  width: 60px;
  height: 60px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 20002;
  transition: all 0.3s;
  opacity: 0.5;
}

.lightbox-nav:hover {
  background: #fff;
  color: #000;
  opacity: 1;
}

.ln-prev { left: -80px; }
.ln-next { right: -80px; }

@media (max-width: 1200px) {
  .lightbox-content { max-width: 85%; }
  .ln-prev { left: 10px; }
  .ln-next { right: 10px; }
  .lightbox-nav { background: rgba(0,0,0,0.5); }
}

.lightbox-nav svg { width: 30px; height: 30px; }

/* LIGHTBOX TRANSITION */
.lightbox-fade-enter-active, .lightbox-fade-leave-active {
  transition: all 0.5s cubic-bezier(0.19, 1, 0.22, 1);
}
.lightbox-fade-enter-from, .lightbox-fade-leave-to {
  opacity: 0;
  transform: scale(0.95);
}

/* CINEMATIC GALLERY TRANSITION */
.gallery-anim-enter-active {
  transition: all 1.2s cubic-bezier(0.19, 1, 0.22, 1);
}
.gallery-anim-leave-active {
  transition: all 0.8s cubic-bezier(0.19, 1, 0.22, 1);
}

.gallery-anim-enter-from {
  opacity: 0;
  transform: translateY(100px) scale(0.98);
  filter: blur(30px);
}

.gallery-anim-leave-to {
  opacity: 0;
  transform: translateY(40px) scale(1.02);
}

/* CROSSFADE ANIMATION FOR EXPERTISE */
.fade-in-blur-enter-active, .fade-in-blur-leave-active {
  transition: all 1.5s cubic-bezier(0.19, 1, 0.22, 1);
}
.fade-in-blur-enter-from {
  opacity: 0;
  filter: blur(10px) grayscale(100%);
}
.fade-in-blur-leave-to {
  opacity: 0;
  filter: blur(10px) grayscale(100%);
}

.expertise-v2-cta:hover {
  background: #fff;
  color: #000;
  transform: translateY(-5px);
  border-color: #fff;
}

@media (max-width: 900px) {
  .expertise-triptych { grid-template-columns: 1fr; gap: 40px; }
  .triptych-card, .center-card { height: 400px; }
  .expertise-v2-title { font-size: 32px; }
}

/* SHUTTER BEBZ: SOCIAL THEME PORTAL */
.shutter-section {
  background: #000;
  color: #fff;
  font-family: var(--font-body);
}

/* BANNER - SAVAGE STYLE */
.gallery-banner-savage {
  width: 100%;
  height: 320px;
  position: relative;
  overflow: hidden;
  background: #000;
  display: flex;
  align-items: stretch;
}

.savage-inner {
  position: relative;
  z-index: 10;
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 40px;
  gap: 30px;
}

.s-b-block {
  display: flex;
  flex-direction: column;
}

.s-b-left { 
  align-items: flex-start; 
  background: transparent;
  border: 1px solid rgba(255,255,255,0.1);
  padding: 0;
  width: 260px;
  height: 280px;
  justify-content: center;
  overflow: hidden;
  position: relative;
}

.s-b-right { 
  align-items: flex-end; 
  text-align: right; 
  background: transparent;
  border: 1px solid rgba(255,255,255,0.1);
  padding: 0;
  width: 260px;
  height: 280px;
  justify-content: center;
  overflow: hidden;
  position: relative;
}

.card-bg-integrated {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0;
  filter: brightness(0.5);
  z-index: 1;
  transition: opacity 1s ease;
}

.ad-visible .card-bg-integrated {
  opacity: 0.8;
}

.ad-card-overlay {
  position: absolute;
  inset: 0;
  background: rgba(0,0,0,0.2); /* REMOVE DIMMING */
  z-index: 2;
}

.savage-ad-wrap {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  padding: 24px;
  position: relative;
  z-index: 10;
  background: rgba(5,5,5,0.4);
  backdrop-filter: blur(25px);
  border: 1px solid rgba(255,255,255,0.1);
}

/* POP-UP ANIMATIONS FOR TEXT ITEMS */
.s-b-tag, .s-b-main, .s-b-vault, .s-b-footer {
  opacity: 0;
  transform: translateY(40px) scale(0.85);
  transition: all 0.7s cubic-bezier(0.16, 1, 0.3, 1);
}

.ad-visible .s-b-tag { opacity: 1; transform: translateY(0) scale(1); transition-delay: 0.15s; }
.ad-visible .s-b-main { opacity: 1; transform: translateY(0) scale(1); transition-delay: 0.3s; }
.ad-visible .s-b-vault { opacity: 1; transform: translateY(0) scale(1); transition-delay: 0.3s; }
.ad-visible .s-b-footer { opacity: 1; transform: translateY(0) scale(1); transition-delay: 0.45s; }

.s-b-tag {
  font-family: var(--font-wide);
  font-size: 11px;
  font-weight: 950;
  letter-spacing: 2px;
  color: #fff;
  margin-bottom: 20px;
  text-transform: uppercase;
  background: #333;
  padding: 4px 12px;
  text-shadow: 0 2px 4px rgba(0,0,0,0.5);
}

.s-b-main {
  font-family: var(--font-wide);
  font-size: 26px;
  font-weight: 950;
  line-height: 1.1;
  color: #fff;
  letter-spacing: -0.5px;
  text-shadow: 
    -1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000;
}

.red-t { color: #fff; }

.s-b-footer {
  margin-top: 20px;
  display: flex;
  align-items: center;
  gap: 15px;
}

.s-price {
  font-family: var(--font-wide);
  font-size: 22px;
  font-weight: 950;
  color: #fff;
  text-shadow: 
    -1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000,
    0 0 8px #fff;
}

.s-btn-book {
  background: #fff;
  color: #000;
  border: none;
  font-family: var(--font-wide);
  font-size: 10px;
  font-weight: 950;
  padding: 8px 16px;
  cursor: pointer;
  letter-spacing: 1px;
}

.s-b-center { 
  align-items: center; 
  text-align: center;
  justify-content: center;
  flex: 1;
}

.s-b-top-meta {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-family: var(--font-wide);
  font-size: 10px;
  color: #fff;
  letter-spacing: 2px;
  margin-bottom: 20px;
  opacity: 0.8;
}

.loc-ico { width: 14px; height: 14px; }

.savage-main-brand {
  font-family: var(--font-wide);
  font-size: 44px;
  font-weight: 950;
  line-height: 0.95;
  color: #fff;
  letter-spacing: -2px;
  margin-bottom: 30px;
  text-transform: uppercase;
}

.white-t { color: rgba(255,255,255,0.4); }

.s-b-metrics-row {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 24px;
  background: rgba(255,255,255,0.05);
  border: 1px solid rgba(255,255,255,0.1);
  padding: 12px 24px;
  backdrop-filter: blur(10px);
}

.metric-item {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.m-val {
  font-family: var(--font-wide);
  font-size: 14px;
  font-weight: 950;
  color: #fff;
}

.m-lbl {
  font-size: 8px;
  text-transform: uppercase;
  letter-spacing: 1px;
  color: rgba(255,255,255,0.5);
  margin-top: 2px;
}

.metric-sep { width: 1px; height: 20px; background: rgba(255,255,255,0.2); }

.s-b-vault {
  font-family: var(--font-wide);
  font-size: 26px;
  font-weight: 950;
  color: #fff;
  line-height: 1.1;
  text-shadow: 
    -1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000;
}

.s-offer {
  font-family: var(--font-wide);
  font-size: 20px;
  font-weight: 950;
  color: #fff;
  letter-spacing: 1px;
  text-shadow: 0 2px 8px rgba(0,0,0,0.8);
}

.banner-bg-savage {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0.8;
  filter: none;
}

.savage-ad-wrap {
  opacity: 0;
  transform: translateY(10px);
  transition: all 0.4s ease;
  width: 100%;
  display: flex;
  flex-direction: column;
}

.savage-ad-wrap.ad-visible {
  opacity: 1;
  transform: translateY(0);
}

.s-cur { margin-top: 50px; }

.savage-overlay {
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at center, transparent 0%, #000 100%);
  pointer-events: none;
}

/* SAVAGE TOOLBAR HUB */
.savage-toolbar-hub {
  width: 100%;
  background: #000;
  border-top: 1px solid rgba(255,255,255,0.1);
  border-bottom: 2px solid #fff;
  height: 72px;
  display: grid;
  grid-template-columns: 1fr 2fr 2fr;
  align-items: center;
  padding: 0 40px;
}

.s-t-left { display: flex; align-items: center; gap: 20px; border-right: 1px solid rgba(255,255,255,0.1); }
.s-t-hub-btn {
  font-family: var(--font-wide);
  font-size: 11px;
  font-weight: 950;
  letter-spacing: 2px;
  color: #fff;
  border: 1px solid #fff;
  padding: 4px 10px;
  margin-right: 10px;
}

.s-t-socials { display: flex; gap: 12px; }
.s-mini-social { color: rgba(255,255,255,0.4); transition: all 0.3s; }
.s-mini-social:hover { color: #fff; transform: translateY(-2px); }

.s-b-metrics {
  display: flex;
  gap: 20px;
  font-family: var(--font-wide);
  font-size: 11px;
  color: rgba(255,255,255,0.6);
  margin-bottom: 15px;
}
.s-b-metrics b { color: #fff; }

.s-t-middle {
  display: flex;
  align-items: stretch;
  justify-content: center;
  padding: 0;
  border-right: 1px solid rgba(255,255,255,0.1);
}

.s-hub-booking-btn {
  background: #252525;
  color: #fff;
  border: none;
  font-family: var(--font-wide);
  font-size: 13px;
  font-weight: 950;
  padding: 0 60px;
  letter-spacing: 2px;
  text-transform: uppercase;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.23, 1, 0.32, 1);
  clip-path: polygon(10px 0, 100% 0, calc(100% - 10px) 100%, 0 100%);
  width: 100%;
  height: 100%;
  text-align: center;
  position: relative;
  z-index: 10;
}

.s-hub-booking-btn:hover {
  background: #fff;
  color: #000;
  box-shadow: 0 0 30px rgba(255,255,255,0.4);
  transform: scale(1.02);
}

.s-hub-booking-btn:active {
  transform: scale(0.98);
}

.s-hub-booking-btn:hover {
  background: #666;
  color: #fff;
  transform: translateY(-2px);
}

.s-t-right {
  display: flex;
  justify-content: flex-end;
}

.s-tabs-v4 { display: flex; gap: 2px; }

.s-tab-v4 {
  background: #000;
  border: 1px solid rgba(255,255,255,0.1);
  color: rgba(255,255,255,0.5);
  padding: 10px 20px;
  font-family: var(--font-wide);
  font-size: 10px;
  font-weight: 850;
  cursor: pointer;
  letter-spacing: 1px;
  transition: all 0.3s;
}

.s-tab-v4.active {
  background: #fff;
  color: #000;
  border-color: #fff;
}

.s-tab-v4:hover:not(.active) {
  background: rgba(255,255,255,0.05);
  color: #fff;
}

.tech-hub-tabs .s-tab-v4.active {
  background: #39FF14;
  color: #000;
  border-color: #39FF14;
}

.tech-hub-tabs .s-tab-v4:hover:not(.active) {
  background: rgba(57,255,20,0.05);
  color: #39FF14;
}

/* PROFILE */
.profile-section-v3 {
  max-width: 1920px;
  margin: 0 auto;
  padding: 20px 40px;
}

.profile-header-main {
  display: flex;
  align-items: flex-end;
  gap: 30px;
  margin-top: -60px;
  position: relative;
  z-index: 10;
  padding-bottom: 20px;
  border-bottom: 1px solid rgba(255,255,255,0.1);
}

.profile-logo-circle {
  width: 180px;
  height: 180px;
  border-radius: 50%;
  background: #000;
  border: 5px solid #000;
  overflow: hidden;
  box-shadow: 0 10px 40px rgba(0,0,0,0.6);
  flex-shrink: 0;
}

.profile-logo-circle img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.profile-text-content {
  flex: 1;
}

.profile-name {
  font-family: var(--font-wide);
  font-size: 32px;
  font-weight: 800;
  margin: 0;
  letter-spacing: -1px;
}

.profile-handle {
  font-size: 13px;
  color: #777;
  margin: 5px 0 15px;
}

.profile-metrics {
  display: flex;
  gap: 25px;
  font-size: 14px;
}

.profile-metrics span b {
  color: #fff;
}

.profile-actions-v3 {
  display: flex;
  gap: 15px;
  margin-top: 25px;
}

.p-social-btn {
  text-decoration: none;
  background: rgba(255,255,255,0.03);
  border: 1px solid rgba(255,255,255,0.08);
  width: 42px;
  height: 42px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: all 0.5s cubic-bezier(0.19, 1, 0.22, 1);
  color: rgba(255,255,255,0.4);
}

.p-social-btn:hover {
  background: #fff;
  border-color: #fff;
  color: #000;
  transform: translateY(-5px);
  box-shadow: 0 10px 30px rgba(255,255,255,0.2);
}

/* GLOBAL FLOATING BUTTONS CSS */
.floating-btn-group-main, 
.floating-btn-group-portal {
  position: fixed;
  bottom: 40px;
  right: 40px;
  display: flex;
  flex-direction: column;
  gap: 15px;
  z-index: 10001; /* High enough to clear overlay */
}

.fab {
  width: 50px;
  height: 50px;
  border-radius: 50%; /* Modern architectural circle */
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.4s cubic-bezier(0.19, 1, 0.22, 1);
  cursor: pointer;
  border: 1.5px solid rgba(255,255,255,0.4);
  text-decoration: none;
  background: transparent;
  color: #fff;
  z-index: 10002;
}

@media (max-width: 768px) {
  .floating-btn-group-main, 
  .floating-btn-group-portal {
    right: 20px;
    bottom: 80px; /* Elevated to clear bottom nav */
    gap: 10px;
  }
  .fab {
    width: 35px;
    height: 35px;
  }
  .fab svg {
    width: 14px;
    height: 14px;
  }
}

.fab:hover {
  background: #fff;
  color: #000;
  transform: translateY(-8px) scale(1.1);
  border-color: #fff;
  box-shadow: 0 15px 30px rgba(255,255,255,0.2);
}

/* Specific button inheritance removed for pure icon-system look */

@media (max-width: 600px) {
  .floating-btn-group-main, .floating-btn-group-portal {
    bottom: 25px;
    right: 25px;
    gap: 10px;
  }
  .fab { width: 50px; height: 50px; }
}

/* STORIES */
.stories-row {
  display: flex;
  gap: 30px;
  margin: 40px auto;
  max-width: 1920px;
  padding: 0 15px;
  overflow-x: auto;
  padding-bottom: 20px;
}

.story-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
}

.story-circle {
  width: 70px;
  height: 70px;
  border-radius: 50%;
  padding: 3px;
  border: 2px solid #333;
  overflow: hidden;
}

/* UNIFIED INQUIRY HUB (FAQ + CONTACT) - CASCADING THEME */
.inquiry-section {
  padding: 180px 0;
  background: #000;
  position: relative;
  overflow: hidden;
  border-top: 1px solid rgba(255,255,255,0.05);
}

.faq-list-v3 {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.faq-item-v3 {
  border-bottom: 1px solid rgba(255,255,255,0.05);
  padding: 20px 0;
  cursor: pointer;
  transition: all 0.3s ease;
}

.faq-item-v3:hover {
  background: rgba(255,255,255,0.02);
  padding-left: 10px;
}

.faq-q-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.faq-q-text-v3 {
  font-family: var(--font-wide);
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 2px;
  color: #fff;
}

.faq-a-v3 {
  margin-top: 20px;
  font-family: var(--font-body);
  font-size: 14px;
  line-height: 1.8;
  color: #888;
  max-width: 90%;
}

.inquiry-divider {
  display: flex;
  justify-content: center;
  border-left: 1px solid rgba(255,255,255,0.05);
  border-right: 1px solid rgba(255,255,255,0.05);
  height: 100%;
  min-height: 500px;
}

.inquiry-divider .v-text {
  writing-mode: vertical-lr;
  transform: rotate(180deg);
  font-family: var(--font-wide);
  font-size: 9px;
  letter-spacing: 5px;
  color: #333;
}

.inquiry-status-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-top: 1px solid rgba(255,255,255,0.05);
  margin-top: 40px;
}

@media (max-width: 1200px) {
  .inquiry-grid { grid-template-columns: 1fr; gap: 80px; }
  .inquiry-divider { display: none; }
}

.c-v2-title {
  font-family: var(--font-wide);
  font-size: 50px;
  font-weight: 900;
  letter-spacing: -2px;
  line-height: 1;
  color: #fff;
  margin-bottom: 25px;
}

.c-v2-title i {
  font-family: var(--font-cursive);
  text-transform: none;
  font-style: italic;
  font-size: 60px;
  font-weight: 400;
  margin: 0 10px;
}

.c-v2-form {
  display: flex;
  flex-direction: column;
  gap: 30px;
}

.c-v2-group input,
.c-v2-group textarea {
  width: 100%;
  background: transparent;
  border: none;
  border-bottom: 1px solid rgba(255,255,255,0.1);
  padding: 20px 0;
  font-family: var(--font-wide);
  font-size: 13px;
  color: #fff;
  transition: all 0.3s;
  outline: none;
}

.c-v2-group input:focus,
.c-v2-group textarea:focus {
  border-bottom-color: #fff;
}

.c-v2-submit {
  align-self: flex-start;
  background: #fff;
  color: #000;
  border: none;
  padding: 20px 40px;
  font-family: var(--font-wide);
  font-size: 13px;
  font-weight: 800;
  cursor: pointer;
  transition: all 0.3s;
  margin-top: 20px;
}

.c-v2-submit:hover {
  background: #00ffff;
  color: #000;
  transform: translateY(-5px);
}

.c-v2-meta-zone {
  display: flex;
  flex-direction: column;
  gap: 60px;
}

.c-v2-meta-item {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.cm-label {
  font-family: var(--font-wide);
  font-size: 11px;
  letter-spacing: 2px;
  color: #555;
}

.cm-val {
  font-family: var(--font-wide);
  font-size: 15px;
  font-weight: 700;
  color: #fff;
}

.c-v2-status {
  display: flex;
  align-items: center;
  gap: 25px;
  padding-top: 40px;
  border-top: 1px solid rgba(255,255,255,0.05);
}

.status-pulse-large {
  width: 12px;
  height: 12px;
  background: #00ff00;
  border-radius: 50%;
  box-shadow: 0 0 20px rgba(0,255,0,0.4);
  animation: pulse-large 1.5s infinite;
}

@keyframes pulse-large {
  0% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.6); opacity: 0.5; }
  100% { transform: scale(1); opacity: 1; }
}

.status-text-stack {
  display: flex;
  flex-direction: column;
}

.s-main {
  font-family: var(--font-wide);
  font-size: 14px;
  font-weight: 900;
  color: #fff;
}

.s-sub {
  font-family: var(--font-wide);
  font-size: 8px;
  color: #555;
  letter-spacing: 2px;
}

@media (max-width: 1024px) {
  .contact-v2-grid { grid-template-columns: 1fr; gap: 60px; }
  .c-v2-index { display: none; }
  .c-v2-title { font-size: 32px; }
}

.search-bar-v3 {
  flex: 1;
  max-width: 400px;
  background: #000;
  border-radius: 8px;
  display: flex;
  align-items: center;
  padding: 0 15px;
  border: 1px solid rgba(255,255,255,0.05);
}

.search-bar-v3 input {
  background: transparent;
  border: none;
  color: #fff;
  padding: 12px;
  width: 100%;
  outline: none;
  font-size: 13px;
}

.gallery-tabs-v3 {
  display: flex;
  gap: 30px;
}

.tab-v3 {
  font-size: 13px;
  font-weight: 700;
  color: #444;
  cursor: pointer;
  transition: all 0.4s cubic-bezier(0.19, 1, 0.22, 1);
  letter-spacing: 2px;
  text-transform: uppercase;
  padding: 5px 0;
  position: relative;
}

.tab-v3.active {
  color: #fff;
}

.tab-v3.active::after {
  content: '';
  position: absolute;
  bottom: -5px;
  left: 0;
  width: 100%;
  height: 2px;
  background: #fff;
  box-shadow: 0 0 10px rgba(255,255,255,0.5);
}

/* MASONRY PHOTO GRID (V3) */
.gallery-overlay {
  position: fixed;
  inset: 0;
  background: #000;
  z-index: 12000;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
}

.shutter-section {
  position: relative;
  min-height: 100vh;
  background: #000;
  color: #fff;
  padding-bottom: 20px;
}

.shutter-services-marquee {
  margin: 60px 0;
  width: 100%;
}

.marquee-title-row {
  max-width: 1920px;
  margin: 0 auto 30px;
  padding: 0 40px;
  display: flex;
  align-items: center;
  gap: 30px;
}

.hub-title {
  font-family: var(--font-wide);
  font-size: 13px;
  font-weight: 900;
  color: #fff;
  letter-spacing: 5px;
  white-space: nowrap;
}

.hub-title i {
  font-family: var(--font-cursive);
  text-transform: none;
  font-weight: 400;
  font-style: italic;
  font-size: 16px;
  letter-spacing: 0;
}

.hub-line {
  flex: 1;
  height: 1px;
  background: rgba(255,255,255,0.1);
}

.marquee-strip {
  width: 100%;
  background: rgba(255,255,255,0.03);
  border-top: 1px solid rgba(255,255,255,0.05);
  border-bottom: 1px solid rgba(255,255,255,0.05);
  padding: 20px 0;
  overflow: hidden;
  position: relative;
}

.marquee-content {
  display: flex;
  white-space: nowrap;
  animation: marquee-scroll 40s linear infinite;
}

.marquee-group {
  display: flex;
  align-items: center;
}

.marquee-item {
  display: flex;
  align-items: baseline;
  gap: 15px;
  padding: 0 40px;
  flex-shrink: 0;
}

.m-dot {
  font-family: monospace;
  font-size: 14px;
  color: #fff;
  font-weight: 900;
  text-shadow: 0 0 10px rgba(255,255,255,0.8), 0 0 20px rgba(255,255,255,0.3);
}

.m-title {
  font-family: var(--font-wide);
  font-size: 16px;
  font-weight: 950;
  color: #fff;
  letter-spacing: 2px;
}

.m-sub {
  font-family: var(--font-wide);
  font-size: 10px;
  color: rgba(255,255,255,0.3);
  letter-spacing: 3px;
  text-transform: uppercase;
}

@keyframes marquee-scroll {
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}

@media (max-width: 1024px) {
  .marquee-item { padding: 0 20px; }
  .m-title { font-size: 14px; }
}

.gallery-toolbar-main {
  margin: 40px 0;
  padding: 0 40px;
  display: flex;
  justify-content: flex-end;
}

.gallery-tabs-v3 {
  display: flex;
  gap: 10px;
}

.tab-v3 {
  font-family: var(--font-wide);
  font-size: 11px;
  font-weight: 850;
  letter-spacing: 2px;
  color: rgba(255,255,255,0.4);
  padding: 12px 30px;
  cursor: pointer;
  transition: all 0.4s cubic-bezier(0.19, 1, 0.22, 1);
  text-transform: uppercase;
}

.tab-v3.active {
  background: #fff;
  color: #000;
  box-shadow: 0 10px 30px rgba(0,0,0,0.5);
}

.shutter-gallery-container {
  max-width: 1920px;
  margin: 0 auto;
  padding: 0 15px;
}

.photo-grid-v3 {
  columns: 6;
  column-gap: 15px;
}

.photo-box-v3 {
  break-inside: avoid;
  margin-bottom: 15px;
  overflow: hidden;
  transition: all 0.5s cubic-bezier(0.23, 1, 0.32, 1);
  cursor: pointer;
  position: relative;
}

.photo-inner-v3 {
  position: relative;
  width: 100%;
  height: 100%;
}

/* SKELETON SHIMMER */
.skeleton-shimmer {
  position: absolute;
  top: 0; left: 0; right: 0; bottom: 0;
  background: linear-gradient(90deg, #111 25%, #1a1a1a 50%, #111 75%);
  background-size: 200% 100%;
  animation: shimmer-load 0.8s infinite linear;
  min-height: 300px; /* Placeholder height */
}

@keyframes shimmer-load {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}

.photo-box-v3:hover {
  transform: scale(1.04) translateY(-8px);
  z-index: 10;
}

.photo-box-v3 img {
  width: 100%;
  height: auto;
  display: block;
  opacity: 0; /* Hidden initially */
  transition: opacity 0.35s cubic-bezier(0.19, 1, 0.22, 1), transform 0.5s ease;
}

.photo-inner-v3.img-ready img {
  opacity: 0.85; /* Visual density */
}

.photo-box-v3:hover img {
  opacity: 1 !important;
  transform: scale(1.05);
}

@media (max-width: 1000px) {
  .photo-grid-v3 { column-count: 4; }
  .profile-header-main { flex-direction: column; text-align: center; gap: 20px; }
  .profile-metrics { justify-content: center; flex-wrap: wrap; }
  .gallery-toolbar-main { flex-direction: column; align-items: stretch; gap: 25px; }
  .gallery-tabs-v3 { justify-content: center; }
}

@media (max-width: 600px) {
  .gallery-banner { height: 220px; }
  .profile-logo-circle { width: 130px; height: 130px; margin-top: -65px; border-width: 3px; }
  .profile-name { font-size: 22px; }
  .profile-metrics { gap: 15px; font-size: 11px; }
  .photo-grid-v3 { column-count: 3; column-gap: 8px; padding: 0 5px; }
  .photo-box-v3 { margin-bottom: 8px; border-radius: 6px; }
  .tab-v3 { font-size: 11px; letter-spacing: 1px; }
  .gallery-toolbar-main { padding: 0 5px; }
  .shutter-gallery-container { padding: 0 5px; }
}

.work-quote-footer {
  font-family: serif;
  font-style: italic;
  font-size: 24px;
  line-height: 1.4;
  color: #ccc;
  text-transform: lowercase;
}

.work-author {
  display: block;
  margin-top: 20px;
  font-family: var(--font-wide);
  font-size: 10px;
  letter-spacing: 3px;
  font-weight: 700;
  color: #888;
}

/* =========================================
   SITE FOOTER
========================================= */
.site-footer {
  background: #000;
  padding: 40px 50px 20px;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  border-top: 1px solid #1a1a1a;
  color: #fff;
}

.footer-block {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.footer-left {
  align-items: flex-start;
  text-align: left;
}

.footer-center {
  align-items: center;
  text-align: center;
}

.footer-line {
  width: 2px;
  height: 50px;
  background: #fff;
  margin-bottom: 15px;
}

.footer-right {
  align-items: flex-end;
  text-align: right;
}

.mt-4 {
  margin-top: 25px;
}

/* ============================
   TESTIMONIALS (V2)
============================ */
.testimonials-section {
  background: #000;
  padding: 80px 0; /* Compressed from 150px */
  color: #fff;
}

.testi-header {
  max-width: 1400px;
  margin: 0 auto 40px; /* Reduced from 100px */
  padding: 0 50px;
}

.testi-title {
  font-family: var(--font-wide);
  font-size: 38px;
  font-weight: 800;
  margin-top: 20px;
  letter-spacing: -1px;
}

.testi-title i {
  font-family: var(--font-cursive);
  text-transform: none;
  font-size: 44px;
  font-weight: 400;
  font-style: italic;
  margin-left: -8px;
}

.testi-grid-salsa-wrapper {
  max-width: 1800px;
  margin: 0 auto;
  position: relative;
  display: flex;
  align-items: flex-start;
  padding: 0 100px 100px 150px; /* Large left padding for side word */
}

.testi-vertical-side-label {
  position: absolute;
  left: 20px;
  top: 20px;
  writing-mode: vertical-lr;
  transform: rotate(180deg);
  font-family: var(--font-wide);
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 6px;
  color: rgba(255,255,255,0.2);
  white-space: nowrap;
}

.testi-grid-salsa {
  width: 100%;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 30px;
}

.testi-salsa-card {
  position: relative;
  transition: all 0.6s cubic-bezier(0.23, 1, 0.32, 1);
  display: flex;
  flex-direction: column;
}

.testi-salsa-card:hover {
  transform: translateY(-20px);
}

.t-salsa-upper {
  height: 340px;
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: #000;
}

/* Colors for the Salsa Style */
.t-salsa-color-1 .t-salsa-upper { background-color: #111; }
.t-salsa-color-2 .t-salsa-upper { background-color: #080808; }
.t-salsa-color-3 .t-salsa-upper { background-color: #1a1a1a; }
.t-salsa-color-4 .t-salsa-upper { background-color: #050505; }

.t-salsa-vertical {
  position: absolute;
  top: 50%;
  left: 20px;
  transform: rotate(-90deg) translateY(-50%);
  transform-origin: left center;
  font-family: var(--font-wide);
  font-size: 10px;
  font-weight: 950;
  letter-spacing: 5px;
  color: #fff;
  opacity: 0.25;
  z-index: 5;
  white-space: nowrap;
  pointer-events: none;
}

.t-salsa-img-wrap {
  width: 100%;
  height: 100%;
  position: absolute;
  inset: 0;
  z-index: 1;
  overflow: hidden;
  transition: transform 0.8s cubic-bezier(0.19, 1, 0.22, 1);
}

.testi-salsa-card:hover .t-salsa-img-wrap {
  transform: scale(1.08);
}

.t-salsa-portrait {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: grayscale(1) brightness(0.7) contrast(1.1);
  transition: all 0.6s ease;
}

.testi-salsa-card:hover .t-salsa-portrait {
  filter: grayscale(0) brightness(0.9) contrast(1);
}

.t-salsa-shelf {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 100px;
  background: rgba(0,0,0,0.05);
  border-top: 1px solid rgba(0,0,0,0.1);
}

.t-salsa-rating {
  position: absolute;
  bottom: 110px;
  display: flex;
  gap: 5px;
  z-index: 3;
}

.salsa-star {
  color: #fff;
  font-size: 12px;
  opacity: 0.5;
}

.t-salsa-color-4 .salsa-star {
  color: #000;
  opacity: 0.8;
}

.t-salsa-content {
  background: #fff;
  padding: 40px;
  text-align: left;
  position: relative;
  margin-top: -30px;
  width: calc(100% + 20px); /* Significant width increase relative to the card */
  margin-left: -10px;
  z-index: 10;
  box-shadow: 0 40px 80px rgba(0,0,0,0.3);
  min-height: 160px;
  display: flex;
  flex-direction: column;
}

.t-salsa-info {
  display: flex;
  flex-direction: column;
  margin-bottom: 20px;
}

.t-salsa-name {
  font-family: var(--font-wide);
  font-size: 13px;
  font-weight: 800;
  color: #000;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.t-salsa-role {
  font-family: monospace;
  font-size: 9px;
  color: #888;
  margin-top: 5px;
  text-transform: uppercase;
}

.testi-card-creative {
  background: #000;
  border: 1px solid rgba(255,255,255,0.1);
  transition: all 0.7s cubic-bezier(0.19, 1, 0.22, 1);
  overflow: visible;
  position: relative;
  display: flex;
  flex-direction: column;
}

.t-card-body-creative {
  padding: 40px 0;
}

.t-salsa-text {
  font-family: var(--font-wide);
  font-size: 14px;
  line-height: 1.6;
  color: #333;
  margin: 0;
  font-weight: 400;
}

@media (max-width: 1200px) {
  .testi-grid-salsa { 
    grid-template-columns: repeat(2, 1fr); 
  }
}

@media (max-width: 1024px) {
  .testi-grid-salsa-wrapper {
    padding: 0 0 50px 0;
  }
  .testi-grid-salsa { 
    display: flex;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    gap: 20px;
    padding: 0 20px 40px;
    -webkit-overflow-scrolling: touch;
  }
  .testi-grid-salsa::-webkit-scrollbar {
    display: none;
  }
  .testi-salsa-card { 
    flex: 0 0 220px;
    scroll-snap-align: start;
  }
  .t-salsa-upper {
    height: 180px;
    padding: 20px;
  }
  .t-salsa-img-wrap {
    width: 100px;
    height: 100px;
  }
  .t-salsa-content { 
    width: 100%; 
    margin-left: 0; 
    padding: 15px;
    min-height: auto;
    margin-top: -15px;
  }
  .t-salsa-text {
    font-size: 11px;
    line-height: 1.4;
  }
  .t-salsa-name {
    font-size: 10px;
  }
}

.testi-grid-creative-inquiry {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  grid-gap: 60px;
  position: relative;
  max-width: 1400px;
  margin: 0 auto;
}

.inquiry-card-1 { grid-column: 1 / 13; grid-row: 1; z-index: 10; min-height: 240px; }
.inquiry-card-2 { grid-column: 1 / 13; grid-row: 2; z-index: 5; min-height: 400px; }

/* SPLIT CONTACT CARD STYLES */
.contact-split-card {
  display: flex !important;
  flex-direction: row !important;
  background: #000;
  border: 1px solid rgba(255,255,255,0.05);
  overflow: hidden;
  width: 100%;
}

.contact-split-col {
  padding: 60px;
}

.contact-info-panel {
  flex: 1;
  border-right: 1px solid rgba(255,255,255,0.05);
  background: rgba(255,255,255,0.02);
}

.contact-form-panel {
  flex: 1.5;
}

.contact-split-title {
  font-family: var(--font-wide);
  font-size: 32px;
  font-weight: 950;
  color: #fff;
  margin-bottom: 20px;
  letter-spacing: -2px;
}

.contact-split-title i {
  font-family: var(--font-wide);
  font-weight: 300;
  font-style: italic;
  color: rgba(255,255,255,0.6);
}

.contact-split-desc {
  font-family: var(--font-wide);
  font-size: 14px;
  line-height: 1.6;
  color: #ccc;
  margin-bottom: 50px;
}

.contact-split-items {
  display: flex;
  flex-direction: column;
  gap: 35px;
}

.split-item {
  display: flex;
  align-items: center;
  gap: 20px;
}

.split-icon {
  width: 45px;
  height: 45px;
  border-radius: 50%;
  border: 1px solid rgba(255,255,255,0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  background: rgba(255,255,255,0.03);
}

.split-text {
  display: flex;
  flex-direction: column;
}

.split-label {
  font-size: 10px;
  font-weight: 800;
  color: #aaa;
  letter-spacing: 2px;
  margin-bottom: 4px;
}

.split-val {
  font-size: 13px;
  font-weight: 800;
  color: #fff;
  letter-spacing: 1px;
}

/* FORM PANEL SPECIFICS */
.form-row-split {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.form-group-split {
  margin-bottom: 30px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.form-group-split label {
  font-family: var(--font-wide);
  font-size: 12px;
  font-weight: 800;
  color: #fff;
  letter-spacing: 1px;
}

.form-group-split input,
.form-group-split textarea {
  width: 100%;
  background: rgba(255,255,255,0.02);
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 8px;
  padding: 18px 25px;
  color: #fff;
  font-family: var(--font-wide);
  font-size: 14px;
  transition: all 0.3s;
}

.form-group-split input::placeholder,
.form-group-split textarea::placeholder {
  color: rgba(255,255,255,0.4);
}

.form-group-split input:focus,
.form-group-split textarea:focus {
  outline: none;
  border-color: #fff;
  background: rgba(255,255,255,0.05);
}

.contact-split-btn {
  width: 100%;
  background: #fff;
  color: #000;
  border: none;
  padding: 22px;
  font-family: var(--font-wide);
  font-size: 12px;
  font-weight: 950;
  letter-spacing: 4px;
  cursor: pointer;
  transition: all 0.4s cubic-bezier(0.19, 1, 0.22, 1);
  margin-top: 10px;
}

.contact-split-btn:hover {
  background: #333;
  color: #fff;
  transform: translateY(-5px);
}

@media (max-width: 1024px) {
  .contact-split-card {
    flex-direction: column !important;
    overflow-x: auto;
    scroll-snap-align: start;
    flex: 0 0 calc(100vw - 40px) !important;
  }
  .contact-split-col {
    padding: 30px;
  }
  .contact-info-panel {
    border-right: none;
    border-bottom: 1px solid rgba(255,255,255,0.05);
  }
  .form-row-split {
    grid-template-columns: 1fr;
    gap: 0;
  }
}

@media (max-width: 1024px) {
  .testi-grid-creative-inquiry {
    display: flex;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    gap: 20px;
    padding: 0 20px 40px;
    -webkit-overflow-scrolling: touch;
  }
  .testi-grid-creative-inquiry::-webkit-scrollbar {
    display: none;
  }
  .inquiry-card-1, .inquiry-card-2 {
    flex: 0 0 240px;
    scroll-snap-align: start;
    min-height: 380px;
    margin-top: 0;
    margin-left: 0;
  }
  .t-card-body-creative {
    padding: 20px !important;
  }
  .t-text-creative {
    font-size: 15px !important;
  }
  .faq-q-text-v3 {
    font-size: 9px !important;
  }
  .form-group-v2 input, .form-group-v2 textarea {
    padding: 12px 0 !important;
    font-size: 11px !important;
  }
  .form-btn-v2 {
    padding: 15px 20px !important;
    font-size: 10px !important;
  }
}

.testi-grid-creative-inquiry .testi-card-creative:hover {
  z-index: 30 !important;
  transform: scale(1.05) translateY(-20px);
}

.faq-container-v2 {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 50px;
  display: flex;
  gap: 100px;
}

.faq-left-v2 {
  flex: 1;
}

.faq-big-title {
  font-family: var(--font-wide);
  font-size: 36px;
  font-weight: 800;
  margin-top: 20px;
  line-height: 1;
  letter-spacing: -1px;
}

.faq-big-title i {
  font-family: var(--font-cursive);
  text-transform: none;
  font-size: 42px;
  font-weight: 400;
  font-style: italic;
  display: block;
}

.faq-right-v2 {
  flex: 1.5;
}

.faq-item-v2 {
  border-bottom: 2px solid #333;
  padding: 30px 0;
  cursor: pointer;
}

.faq-q-text {
  font-family: var(--font-wide);
  font-size: 16px;
  font-weight: 800;
  letter-spacing: 1px;
}

.faq-q-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.faq-plus {
  font-size: 30px;
  font-weight: 800;
}

.faq-a-v2 {
  margin-top: 30px;
  font-family: var(--font-body);
  font-size: 14px;
  line-height: 1.8;
  color: #aaa;
  max-width: 600px;
}

/* ============================
   CONTACT (V2)
============================ */
.contact-section {
  background: #000;
  color: #fff;
  padding: 150px 0;
}

.contact-container-v2 {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 50px;
}

.contact-header-v2 {
  margin-bottom: 80px;
}

.contact-big-title {
  font-family: var(--font-wide);
  font-size: 40px;
  font-weight: 800;
  margin-top: 20px;
  letter-spacing: -1px;
}

.contact-big-title i {
  font-family: var(--font-cursive);
  text-transform: none;
  font-size: 48px;
  font-weight: 400;
  font-style: italic;
  margin-left: -10px;
}

.contact-grid-v2 {
  display: flex;
  gap: 100px;
}

.contact-info-v2 {
  flex: 1;
}

.contact-meta-v2 {
  display: flex;
  flex-direction: column;
  gap: 40px;
}

.c-meta-item {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.c-label {
  font-family: var(--font-wide);
  font-size: 11px;
  font-weight: 800;
  color: #666;
}

.c-val {
  font-family: var(--font-wide);
  font-size: 18px;
  font-weight: 800;
  letter-spacing: 1px;
}

.contact-status-v2 {
  margin-top: 60px;
  display: flex;
  align-items: center;
  gap: 15px;
  font-family: var(--font-wide);
  font-size: 12px;
  font-weight: 800;
}

.status-dot {
  width: 10px;
  height: 10px;
  background: #39FF14;
  border-radius: 50%;
  box-shadow: 0 0 10px #39FF14;
}

.contact-form-v2 {
  flex: 1.5;
  display: flex;
  flex-direction: column;
  gap: 40px;
}

.form-group-v2 input, 
.form-group-v2 textarea {
  width: 100%;
  background: transparent;
  border: none;
  border-bottom: 2px solid #333;
  color: #fff;
  font-family: var(--font-wide);
  font-size: 14px;
  font-weight: 700;
  padding: 20px 0;
  transition: border-color 0.3s;
}

.form-group-v2 input:focus, 
.form-group-v2 textarea:focus {
  outline: none;
  border-bottom-color: #fff;
}

.form-btn-v2 {
  background: #fff;
  color: #000;
  border: none;
  padding: 25px 50px;
  font-family: var(--font-wide);
  font-size: 14px;
  font-weight: 800;
  cursor: pointer;
  transition: all 0.3s;
  text-align: left;
  display: flex;
  justify-content: space-between;
}

.form-btn-v2:hover {
  background: #333;
  color: #fff;
}

/* ============================
   TOP SECTION NAV
============================ */
.section-nav-main {
  display: flex;
  gap: 40px;
  align-items: center;
  margin-left: auto; /* Push towards the right */
  margin-right: 60px; /* Maintain gap from social icons */
}

.section-nav-m.social-icons {
  display: flex;
  gap: 25px;
  align-items: center;
}

.snav-item {
  display: flex;
  flex-direction: row;
  align-items: baseline;
  gap: 8px;
  cursor: pointer;
  opacity: 0.5;
  transition: all 0.3s ease;
}

.snav-item.active {
  opacity: 1;
}

.snav-item:hover {
  opacity: 0.8;
}

.snav-index {
  font-family: monospace;
  font-size: 9px;
  color: #fff;
  font-weight: 500;
  opacity: 0.6;
}

.snav-item.active .snav-index {
  color: #fff;
  opacity: 1;
}

.snav-label {
  font-family: var(--font-wide);
  font-size: 11px;
  color: #fff;
  letter-spacing: 2px;
  text-transform: uppercase;
  font-weight: 800;
}

/* RESPONSIVENESS */
@media (max-width: 1024px) {
  .navbar {
    padding: 12px 20px;
    background: rgba(0,0,0,0.8);
    backdrop-filter: blur(10px);
  }
  .brand-logo-nav {
    height: 25px;
  }
  .logo {
    font-size: 13px;
  }
  
  .hb-line { display: none !important; }

  .section-nav-main {
    gap: 15px;
  }
  
  .snav-label {
    display: none; /* Icon dots only on tablets */
  }

  .title-line { font-size: 10vw; }
  .title-cursive { font-size: 12vw; }
} /* CLOSE GENERAL MOBILE OVERRIDES (1024px) */

.work-grid-staggered, 
.testi-grid-cascading, 
.contact-grid-v2 {
  gap: 40px;
}

@media (max-width: 768px) {
  .section-nav-main {
    display: flex !important;
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    background: rgba(4, 4, 4, 0.88);
    backdrop-filter: blur(25px);
    -webkit-backdrop-filter: blur(25px);
    padding: 10px 5px max(14px, env(safe-area-inset-bottom)) !important;
    justify-content: space-around;
    border-top: 1px solid rgba(255,255,255,0.08);
    z-index: 10001;
    gap: 0;
  }

  .snav-item {
    gap: 6px !important;
    opacity: 0.4 !important;
  }

  .snav-item.active {
    opacity: 1 !important;
  }

  .snav-dot {
    width: 6px !important;
    height: 6px !important;
  }

  .snav-label {
    display: block !important;
    font-size: 8px !important;
    letter-spacing: 1px !important;
  }

  .navbar {
    background: rgba(14, 14, 14, 0.9);
    backdrop-filter: blur(10px);
  }

  .main-title-container { padding: 0 !important; width: 100% !important; margin-left: 0 !important; }
  .title-line { 
    font-size: 14vw; 
    margin-bottom: 20px;
    letter-spacing: -2px;
    text-align: center !important;
    margin-left: 0 !important;
  }
  .title-cursive { font-size: 16vw; margin-left: 0; text-align: center !important; }
  .title-meta { 
    font-size: 9px !important; 
    letter-spacing: 3px !important; 
    text-align: center !important; 
    margin-left: 0 !important; 
    justify-content: center;
  }
  .title-line[style*="text-align: right"] { 
    text-align: center !important; 
    padding-left: 0 !important; 
    padding-right: 0 !important;
    margin-left: 0 !important;
    font-size: 8px !important; 
    letter-spacing: 5px !important; 
    margin-top: 15px !important;
  }
  
  .indent-1, .indent-2 { margin-left: 0; }

  .hero-left-sidebar {
    bottom: 120px;
    left: 50%;
    transform: translateX(-50%);
    width: max-content;
    gap: 0;
  }
  .shop-now {
    padding: 12px 35px;
    font-size: 12px;
    letter-spacing: 2px;
  }

  .about-container {
    flex-direction: column;
    text-align: center;
    gap: 50px;
  }

  .about-right {
    align-items: center;
  }

  /* POSTER MOBILE */
  .poster-container {
    height: auto;
    padding: 60px 20px;
    display: flex;
    flex-direction: column;
    gap: 80px;
  }

  .ptl, .ptr, .pvl, .pvr {
    position: static;
    transform: none;
    text-align: center;
  }
  
  .pvl, .pvr { display: none; }

  .p-desc {
    margin: 15px auto;
  }

  .p-center-art {
    position: relative;
    width: 100%;
    height: 300px;
    top: 0; left: 0;
  }

  /* SOFTWARE PORTAL MOBILE HORIZONTAL CAROUSEL */
  .gallery-banner { height: 250px !important; }
  .profile-section-v3 { padding: 40px 20px !important; }
  .profile-name { font-size: 24px !important; }
  .profile-metrics { gap: 15px !important; font-size: 11px !important; }
  
  .dev-grid-v2 { 
    display: flex !important;
    overflow-x: auto !important;
    flex-wrap: nowrap !important;
    gap: 20px !important;
    padding: 0 20px 30px !important;
    width: calc(100% + 40px) !important;
    margin-left: -20px !important;
    scroll-snap-type: x mandatory;
    -webkit-overflow-scrolling: touch;
  }
  .dev-card-v2 { 
    flex: 0 0 320px !important; 
    scroll-snap-align: start;
    height: auto !important;
  }
  .dev-card-img { height: 180px !important; }
  .dev-card-title { font-size: 16px !important; }
  .dev-contact-section { padding: 60px 20px !important; }
  .contact-big-title { font-size: 26px !important; }
  .contact-big-title i { font-size: 30px !important; }
  .contact-grid-v2 { flex-direction: column !important; gap: 50px !important; }

  /* COMPACT ARCHIVE OVERRIDES */
  .dev-archive-carousel .dev-card-v2 { flex: 0 0 280px !important; }
  .dev-archive-carousel .dev-card-img { height: 150px !important; }
  .dev-archive-carousel .dev-card-title { font-size: 14px !important; }

  /* WORK MOBILE */
  .work-section { padding: 60px 0; }
  .work-container-v2 { padding: 0 !important; }
  .work-grid-staggered {
    display: flex;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    gap: 30px;
    padding: 0 20px 40px;
    margin-top: 50px;
    -webkit-overflow-scrolling: touch;
    width: 100% !important;
  }
  .work-grid-staggered::-webkit-scrollbar {
    display: none;
  }
  .work-item {
    flex: 0 0 220px;
    scroll-snap-align: start;
    margin: 0 !important;
    border: none !important;
  }
  .work-item-inner { border: none !important; }
  .diagonal-split-container {
    height: 160px !important;
    border: none !important;
  }
  .work-img-staggered {
    height: 160px !important;
    object-fit: contain !important;
    background: #000;
  }

  .dev-card-v2, .photo-box-v3 { border: none !important; }

  /* TESTIMONIALS MOBILE */
  .testi-grid-cascading {
    flex-direction: column;
    gap: 40px;
  }
  
  .t-2 { margin-top: 0; }
  .testi-card-v2 { padding: 30px; }

  /* FAQ MOBILE */
  .faq-container-v2 {
    flex-direction: column;
    gap: 50px;
  }

  /* CONTACT MOBILE */
  .contact-grid-v2 {
    flex-direction: column;
    gap: 60px;
  }

  .contact-status-v2 { margin-top: 30px; justify-content: center; }
  
  .site-footer {
    display: flex;
    flex-direction: column;
    gap: 45px;
    align-items: center;
    text-align: center;
    padding: 60px 20px;
  }
  
  .footer-center { order: 1; }
  .footer-right { order: 2; align-items: center; text-align: center; }
  .footer-left  { display: none !important; }

  .site-footer .p-contact-title { font-size: 13px !important; letter-spacing: 3px !important; margin-bottom: 5px; }
  .site-footer .p-contact-email { font-size: 18px !important; color: #fff !important; }
  .site-footer .brand-logo-footer { max-width: 75px; margin-bottom: 10px; }
  .site-footer .p-contact-style { font-size: 10px !important; opacity: 0.5; }
}

/* UNIVERSAL MOBILE RESPONSIVENESS OVERRIDES */
@media (max-width: 1200px) {
    /* HIDE INTERFERING DECORATIVE BLOCKS */
    .testi-vertical-side-label, 
    .pvl, .pvr, .p-vertical-label,
    .hb-top-left, .hb-top-right, .hb-mid-left, .hb-mid-right, .hb-word-3, .hb-word-1,
    .dev-card-year, .dev-card-swipe-hint { 
      display: none !important; 
    }

    .gallery-banner-savage { height: auto !important; padding: 100px 20px 40px !important; }
    .savage-inner { flex-direction: column !important; gap: 40px !important; text-align: center !important; }
    .s-b-left, .s-b-right, .s-b-block.s-b-left, .s-b-block.s-b-right { display: none !important; }
    .s-b-center { order: -1; margin: 0 auto; width: 100% !important; }
    .savage-main-brand { font-size: clamp(24px, 5vw, 32px) !important; margin-bottom: 20px !important; }
    .s-b-metrics-row { gap: 10px !important; padding: 10px 15px !important; flex-wrap: wrap; justify-content: center; }

    /* SOFTWARE PORTAL SPECIFIC */
    .portal-hero-header { padding: 40px 20px !important; }
    .portal-hero-header h2 { font-size: 28px !important; line-height: 1.1 !important; }
    .portal-hero-header p { font-size: 14px !important; line-height: 1.6 !important; }
    .hms-showcase h2, .cofounder-split-grid h2 { font-size: 24px !important; }
    .hms-showcase p, .cofounder-split-grid p { font-size: 13px !important; line-height: 1.6 !important; }
    .portal-metrics-wrap { flex-direction: column; gap: 15px; margin-top: 20px !important; }
    .portal-split-grid { grid-template-columns: 1fr !important; }
    .tech-arch-grid > div:nth-child(2),
    .cofounder-split-grid > div:nth-child(2) { display: none !important; }
    .tech-arch-grid > div,
    .cofounder-split-grid > div { padding: 30px 20px !important; border-right: none !important; border-left: none !important; }
    .portal-metrics-wrap > div > div:first-child { font-size: 24px !important; }
    
    .dev-cards-container { padding: 40px 10px !important; }
    .dev-grid-v2 { padding: 0 !important; grid-template-columns: repeat(2, 1fr) !important; gap: 10px !important; }
    .dev-card-v2 { aspect-ratio: 1/1 !important; display: flex !important; flex-direction: column !important; padding: 10px !important; overflow: hidden; }
    .dev-card-img { height: 55% !important; border-radius: 4px; overflow: hidden; }
    .dev-card-body { padding: 8px 0 !important; flex-grow: 1; display: flex; flex-direction: column; }
    .dev-card-title { font-size: 11px !important; margin-bottom: 5px !important; line-height: 1.2 !important; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .dev-card-desc { font-size: 8px !important; margin-bottom: 8px !important; line-height: 1.3 !important; display: -webkit-box; -webkit-line-clamp: 2; line-clamp: 2 !important; -webkit-box-orient: vertical; overflow: hidden; }
    .dev-card-tech { font-size: 8px !important; display: none !important; }
    .dev-card-btn { margin-top: auto; padding: 6px 0 !important; font-size: 8px !important; width: 100% !important; text-align: center; }
    .dev-section-label { font-size: 10px !important; margin-bottom: 25px !important; }

    .tech-hub-tabs { flex-wrap: wrap; justify-content: center; gap: 4px !important; padding: 5px !important; }
    .s-tab-v4 { flex: 1 1 50px !important; font-size: 7px !important; padding: 5px 2px !important; text-align: center; letter-spacing: 0.5px !important; }
    .search-bar-v3 { max-width: 100% !important; margin: 5px 0 !important; }
    .savage-toolbar-hub { grid-template-columns: 1fr !important; height: auto; }
    .s-hub-booking-btn { padding: 10px !important; height: 40px !important; clip-path: none !important; font-size: 9px !important; }
    .s-btn-book { padding: 8px 15px !important; font-size: 8px !important; height: auto !important; width: auto !important; }
    
    .photo-grid-v3 { columns: 2 !important; column-gap: 10px !important; }
    .booking-modal-overlay { padding: 5px !important; }
    .booking-modal-card { max-width: 380px !important; }
    .popup-ritual-card { padding: 15px !important; border-radius: 0 !important; }
    .book-ritual-split { grid-template-columns: 1fr !important; gap: 15px !important; }
    .contact-split-title { font-size: 18px !important; margin-bottom: 10px !important; }
    .contact-split-desc { display: block !important; font-size: 11px !important; line-height: 1.5 !important; margin-bottom: 20px; color: #888; }
    .contact-split-items { display: flex !important; flex-direction: column !important; gap: 12px !important; margin-top: 20px !important; }
    .split-text .split-label { font-size: 7px !important; }
    .split-text .split-val { font-size: 10px !important; }
    .portal-ritual-form { gap: 15px !important; }
    .rit-right { margin-top: 20px; }
    .modal-close-btn { top: 8px !important; right: 8px !important; transform: scale(0.7) !important; }

    /* REDUCED BACK BUTTON IN HEADER */
    .close-gallery { display: none !important; }
    .header-back-btn {
      display: block !important;
      position: absolute;
      top: 20px;
      right: 20px;
      background: transparent;
      color: #39FF14;
      border: 1px solid rgba(57,255,20,0.2);
      padding: 6px 15px;
      font-size: 8px;
      font-family: var(--font-wide);
      letter-spacing: 1px;
      z-index: 100;
      border-radius: 2px;
    }
  }

  .header-back-btn { display: none; }


  /* BOOK A RITUAL CARD - SAVAGE PORTAL EDITION */
  .book-ritual-section-full {
    width: 100%;
    position: relative;
    z-index: 10;
    margin-top: 200px;
    margin-bottom: 240px;
    padding: 0 50px;
  }

  .book-ritual-card {
    max-width: 1400px;
    margin: 0 auto;
    position: relative;
    background: rgba(5,5,5,0.4);
    backdrop-filter: blur(30px);
    -webkit-backdrop-filter: blur(30px);
    border: 1px solid rgba(255,255,255,0.05);
    border-radius: 0;
    padding: 80px;
    box-shadow: 0 50px 100px rgba(0,0,0,0.5);
  }

  .book-ritual-split {
    display: grid;
    grid-template-columns: 1fr 1.25fr;
    gap: 120px;
    align-items: flex-start;
  }

  .rit-left {
    display: flex;
    flex-direction: column;
  }

  .rit-right {
    width: 100%;
  }

  .portal-ritual-form {
    display: flex;
    flex-direction: column;
    gap: 30px;
  }

  .portal-ritual-form label {
    font-family: var(--font-wide);
    font-size: 11px;
    font-weight: 900;
    text-transform: uppercase;
    letter-spacing: 2px;
    color: #fff;
    opacity: 0.8;
    margin-bottom: 12px;
    display: block;
  }
  /* BOOKING RITUAL MODAL (CRYSTAL POPUP) STYLING */
  .booking-modal-overlay {
    position: fixed;
    inset: 0;
    z-index: 200000;
    background: rgba(0,0,0,0.6); /* Clearer overlay */
    backdrop-filter: blur(15px);
    -webkit-backdrop-filter: blur(15px);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 40px;
    animation: modal-fade-in 0.6s cubic-bezier(0.19, 1, 0.22, 1);
  }

  .booking-modal-card {
    position: relative;
    width: 100%;
    max-width: 1200px;
    animation: modal-slide-up 0.8s cubic-bezier(0.19, 1, 0.22, 1);
  }

  .popup-ritual-card {
    background: rgba(255,255,255,0.03); /* CRYSTALLINE BACKGROUND */
    border: 1px solid rgba(255,255,255,0.1);
    box-shadow: 0 100px 150px rgba(0,0,0,0.2);
    backdrop-filter: blur(80px);
    -webkit-backdrop-filter: blur(80px);
    padding: 60px !important;
  }

  .modal-close-btn {
    position: absolute;
    top: -40px;
    right: 0;
    background: transparent;
    border: none;
    color: #fff;
    font-family: var(--font-wide);
    font-size: 11px;
    font-weight: 900;
    letter-spacing: 2px;
    opacity: 0.5;
    cursor: pointer;
    transition: all 0.3s;
  }

  .modal-close-btn:hover {
    opacity: 1;
  }

  .p-select-savage {
    width: 100%;
    background: rgba(255,255,255,0.03);
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 8px;
    padding: 18px 24px;
    color: #fff;
    font-family: var(--font-body);
    font-size: 14px;
    appearance: none;
    -webkit-appearance: none;
    cursor: pointer;
  }

  .p-select-savage option {
    background: #111;
    color: #fff;
  }

  .initiate-ritual-btn {
    background: #fff;
    color: #000;
    border: none;
    padding: 20px;
    font-family: var(--font-wide);
    font-weight: 950;
    letter-spacing: 2px;
    cursor: pointer;
    transition: all 0.3s;
  }

  .initiate-ritual-btn:hover {
    background: #39FF14;
    transform: translateY(-5px);
  }


  @keyframes modal-fade-in {
    from { opacity: 0; }
    to { opacity: 1; }
  }

  /* PORTAL FADE TRANSITION */
  /* PORTAL FADE TRANSITION */
  .portal-fade-enter-active, .portal-fade-leave-active {
    transition: all 0.6s cubic-bezier(0.19, 1, 0.22, 1);
  }
  .portal-fade-enter-from, .portal-fade-leave-to {
    opacity: 0;
    backdrop-filter: blur(0px);
    -webkit-backdrop-filter: blur(0px);
  }
  .portal-fade-enter-from .booking-modal-card,
  .portal-fade-leave-to .booking-modal-card {
    transform: translateY(40px) scale(0.95);
    opacity: 0;
  }
</style>
