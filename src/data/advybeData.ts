export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  disciplineTag: string;
  deliverables: string[];
  visualSpec: string;
}

export interface ConceptProject {
  id: string;
  number: string;
  title: string;
  conceptLabel: string;
  industry: string;
  imageUrl: string;
  services: string[];
  description: string;
  aspectClass: string;
  spanClass: string;
  palette: {
    surface: string;
    ink: string;
    accent: string;
  };
  directionNotes: string;
  deliverableBreakdown: string[];
  mockupType: 'editorial-web' | 'vertical-ugc' | 'hardware-launch' | 'architecture-grid';
}

export interface WhyItem {
  number: string;
  title: string;
  description: string;
  pillar: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  summary: string;
  detail: string;
  output: string;
}

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'digital-marketing',
    number: '01',
    title: 'Digital Marketing',
    description:
      'Strategic campaigns designed to increase brand awareness and customer acquisition.',
    disciplineTag: 'Full-Funnel Strategy',
    deliverables: ['Channel Architecture', 'Campaign Messaging', 'Acquisition Funnels'],
    visualSpec: 'Specimen 01 — Precision Signal Prism',
  },
  {
    id: 'social-media-growth',
    number: '02',
    title: 'Social Media Growth',
    description:
      'Build a stronger online presence through consistent content and creative strategy.',
    disciplineTag: 'Editorial & Community',
    deliverables: ['Content Pillars', 'Visual Feed Direction', 'Publishing Cadence'],
    visualSpec: 'Specimen 02 — Orbital Reach Rings',
  },
  {
    id: 'ugc-video-ads',
    number: '03',
    title: 'UGC & Video Ads',
    description:
      'Create engaging video advertisements designed for modern social platforms.',
    disciplineTag: 'Short-Form Production',
    deliverables: ['Hook & Script Systems', 'Creator Direction', '9:16 Ad Cutdowns'],
    visualSpec: 'Specimen 03 — Cinema Aperture Rig',
  },
  {
    id: 'website-development',
    number: '04',
    title: 'Website Development',
    description:
      'Build premium, conversion-focused websites that make brands look credible.',
    disciplineTag: 'Web & 3D Engineering',
    deliverables: ['UI/UX Architecture', 'Interactive Motion & 3D', 'Conversion Systems'],
    visualSpec: 'Specimen 04 — Architectural Grid Slab',
  },
  {
    id: 'performance-marketing',
    number: '05',
    title: 'Performance Marketing',
    description:
      'Use data-driven campaigns to improve marketing efficiency and reach potential customers.',
    disciplineTag: 'Paid Media & Testing',
    deliverables: ['Creative Testing Matrix', 'Audience Segmentation', 'Efficiency Reporting'],
    visualSpec: 'Specimen 05 — Calibration Vector Helix',
  },
  {
    id: 'creative-branding',
    number: '06',
    title: 'Creative & Branding',
    description:
      'Develop distinctive visual identities and creative systems.',
    disciplineTag: 'Identity Systems',
    deliverables: ['Brand Positioning', 'Visual Identity', 'Campaign Art Direction'],
    visualSpec: 'Specimen 06 — Sculpted Brand Monolith',
  },
];

export const CONCEPT_PROJECTS: ConceptProject[] = [
  {
    id: 'solis-botanicals',
    number: '01',
    title: 'Solis Botanicals',
    conceptLabel: 'CONCEPT STUDY — SKINCARE',
    industry: 'Skincare & Wellness',
    imageUrl: '/work/solis-botanicals.jpg',
    services: ['Brand Strategy', 'Website Design & Development', 'Creative Advertising'],
    description:
      'An editorial e-commerce flagship concept built around tactile product storytelling, quiet luxury typography, and high-clarity conversion architecture.',
    aspectClass: 'aspect-[16/10]',
    spanClass: 'lg:col-span-7',
    palette: {
      surface: '#EBE9E2',
      ink: '#171717',
      accent: '#FF6338',
    },
    directionNotes:
      'Designed as a conceptual demonstration of how D2C skincare brands can replace cluttered discount popups with calm, credible editorial product staging.',
    deliverableBreakdown: [
      'Modular product narrative & PDP architecture',
      'Custom Swiss-grid typography pairing',
      'Launch campaign art direction & visual guidelines',
    ],
    mockupType: 'editorial-web',
  },
  {
    id: 'kinetic-archive',
    number: '02',
    title: 'Kinetic Archive',
    conceptLabel: 'CONCEPT STUDY — APPAREL',
    industry: 'Performance Apparel',
    imageUrl: '/work/kinetic-archive.jpg',
    services: ['UGC Advertisement Creation', 'Short-form Video Production', 'Social Media Marketing'],
    description:
      'A modular 9:16 paid-social creative system built to pair studio-grade product visuals with native creator-led hook variations.',
    aspectClass: 'aspect-[4/5]',
    spanClass: 'lg:col-span-5',
    palette: {
      surface: '#171817',
      ink: '#F5F4F0',
      accent: '#FF6338',
    },
    directionNotes:
      'Conceptual social ad architecture illustrating how first-frame visual contrast, pacing markers, and structured hook testing align creative craft with paid media.',
    deliverableBreakdown: [
      '3-second visual hook storyboard framework',
      'Creator framing & lighting spec sheet',
      'Multi-variant paid-social cutdown matrix',
    ],
    mockupType: 'vertical-ugc',
  },
  {
    id: 'valence-audio',
    number: '03',
    title: 'Valence Acoustics',
    conceptLabel: 'CONCEPT STUDY — HARDWARE',
    industry: 'Consumer Hardware',
    imageUrl: '/work/valence-acoustics.jpg',
    services: ['Digital Marketing', 'Creative & Branding', 'Performance Marketing'],
    description:
      'A disciplined product-launch campaign and visual identity concept uniting precision industrial framing with full-funnel demand generation.',
    aspectClass: 'aspect-[4/3]',
    spanClass: 'lg:col-span-5',
    palette: {
      surface: '#1F201E',
      ink: '#F5F4F0',
      accent: '#FF6338',
    },
    directionNotes:
      'Created as an internal creative direction study demonstrating cohesive pre-launch waitlists, display creative, and hardware-inspired art direction.',
    deliverableBreakdown: [
      'Industrial campaign key visuals & grid',
      'Pre-launch demand capture landing structure',
      'Paid acquisition creative angle taxonomy',
    ],
    mockupType: 'hardware-launch',
  },
  {
    id: 'monolith-studio',
    number: '04',
    title: 'Atelier Monolith',
    conceptLabel: 'CONCEPT STUDY — ARCHITECTURE',
    industry: 'Architecture & Spatial Design',
    imageUrl: '/work/atelier-monolith.jpg',
    services: ['Website Design & Development', 'Brand Strategy'],
    description:
      'An asymmetric architectural portfolio concept highlighting spatial restraint, editorial rhythm, and high-trust inquiry pathways.',
    aspectClass: 'aspect-[16/10]',
    spanClass: 'lg:col-span-7',
    palette: {
      surface: '#E4E2DA',
      ink: '#171717',
      accent: '#FF6338',
    },
    directionNotes:
      'Conceptual web architecture focused on elevating service-led firms through disciplined typography, restrained motion, and clear consultation CTAs.',
    deliverableBreakdown: [
      'Asymmetric editorial layout system',
      'Case archive filtering & reading typography',
      'Structured consultation intake flow',
    ],
    mockupType: 'architecture-grid',
  },
];

export const WHY_ADVYBE: WhyItem[] = [
  {
    number: '01.',
    title: 'Strategy Before Execution',
    description: 'Every project starts with understanding the business.',
    pillar: 'Commercial Clarity',
  },
  {
    number: '02.',
    title: 'Creativity With Purpose',
    description: 'Every creative decision has a reason.',
    pillar: 'Art Direction',
  },
  {
    number: '03.',
    title: 'Built Around Growth',
    description: 'Focus on meaningful business outcomes.',
    pillar: 'Measurable Impact',
  },
  {
    number: '04.',
    title: 'One Creative Partner',
    description: 'Marketing, content and digital experiences under one roof.',
    pillar: 'Unified Execution',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Discover',
    summary: 'Understand the business, audience and objectives.',
    detail:
      'We audit your current positioning, offer structure, creative assets, and acquisition channels to uncover where attention is leaking.',
    output: 'Strategic Brief & Audit',
  },
  {
    number: '02',
    title: 'Strategize',
    summary: 'Develop the right marketing and creative direction.',
    detail:
      'We define the messaging angles, channel architecture, content systems, and conversion journey tailored to how your buyers decide.',
    output: 'Growth & Creative Roadmap',
  },
  {
    number: '03',
    title: 'Create',
    summary: 'Design, develop and execute the campaign.',
    detail:
      'Our team produces high-craft brand visuals, short-form video ads, and bespoke web experiences engineered to earn trust immediately.',
    output: 'Campaigns, Video & Web Build',
  },
  {
    number: '04',
    title: 'Optimize',
    summary: 'Review performance and improve the results.',
    detail:
      'We treat launch as day one—refining creative hooks, landing clarity, and media allocation based on real market feedback.',
    output: 'Iterative Growth Loops',
  },
];

export const STUDIO_STANDARDS = [
  {
    label: 'Transparent Reporting',
    detail: 'Clear weekly visibility into what is shipping, what is testing, and why.',
  },
  {
    label: 'Senior Creative Ownership',
    detail: 'Strategy, design, and production stay tightly aligned—no handoff dilution.',
  },
  {
    label: 'Honest Scope & Proof',
    detail: 'No inflated vanity metrics or borrowed case studies—only work built for your brand.',
  },
];
