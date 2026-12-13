export interface ServiceProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface ServiceFaqItem {
  question: string;
  answer: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  path: string;
  number: string;
  title: string;
  category: 'web' | 'software' | 'ai' | 'design';
  iconKey:
    | 'globe'
    | 'building'
    | 'shopping'
    | 'layers'
    | 'smartphone'
    | 'palette'
    | 'cpu'
    | 'pentool'
    | 'trending'
    | 'shield'
    | 'plug'
    | 'code';
  shortDescription: string;
  heroSubtitle: string;
  detailedOverview: string;
  deliverables: string[];
  problemsSolved: string[];
  stack: string[];
  process: ServiceProcessStep[];
  faqs: ServiceFaqItem[];
  relatedDemoSlug?: string;
  startingPrice: string;
  numericPrice: number;
  priceSuffix?: string;
  budgetPreset: string;
  featured?: boolean;
}

export interface AboutPillar {
  id: string;
  title: string;
  summary: string;
  points: string[];
}

export interface WhyChooseItem {
  id: string;
  title: string;
  description: string;
  detail: string;
}

export interface DemoProject {
  id: string;
  slug: string;
  path: string;
  title: string;
  label: string;
  category: string;
  serviceValue: string;
  budgetValue: string;
  image: string;
  imageAlt: string;
  technologies: string[];
  overview: string;
  challenge: string;
  designApproach: string[];
  architecture: string[];
  highlights: string[];
  disclaimer: string;
}

export interface ComparisonRow {
  feature: string;
  website: string;
  business: string;
  ecommerce: string;
  webapp: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  initials: string;
}

export interface LegalDocument {
  id: 'privacy' | 'terms' | 'cookies';
  path: string;
  title: string;
  summary: string;
  updated: string;
  sections: {
    heading: string;
    body: string;
  }[];
}

export const NAV_ITEMS = [
  { id: 'home', label: 'Home', path: '/' },
  { id: 'about', label: 'About', path: '/about' },
  { id: 'services', label: 'Services', path: '/services', hasDropdown: true },
  { id: 'work', label: 'Our Work', path: '/work' },
  { id: 'pricing', label: 'Pricing', path: '/pricing' },
  { id: 'team', label: 'Our Team', path: '/team' },
  { id: 'contact', label: 'Contact', path: '/contact' },
] as const;

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'sanjeev-kumar-m',
    name: 'Sanjeev Kumar M',
    role: 'Team Head',
    initials: 'SM',
  },
  {
    id: 'bhushan',
    name: 'Bhushan',
    role: 'Team Member',
    initials: 'B',
  },
  {
    id: 'mohammad-issam',
    name: 'Mohammad Issam',
    role: 'Team Member',
    initials: 'MI',
  },
];

export const PRICING_ESTIMATE_DISCLAIMER =
  'All prices are introductory estimates, not guaranteed fixed quotations. Final pricing depends on confirmed scope, complexity, integrations, and delivery requirements. Separate expenses may include domain registration, cloud hosting, paid APIs, AI model usage, app store developer accounts, external software licenses, and third-party subscriptions.';

export const THIRD_PARTY_EXPENSES = [
  'Domain registration & DNS renewal',
  'Cloud hosting & managed server infrastructure',
  'Paid third-party APIs & payment gateway fees',
  'AI model usage & inference credits',
  'Apple App Store & Google Play developer accounts',
  'External software licenses & commercial fonts',
  'Third-party SaaS subscriptions & email relays',
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'website-development',
    slug: 'website-development',
    path: '/services/website-development',
    number: '01',
    title: 'Website Development',
    category: 'web',
    iconKey: 'globe',
    shortDescription:
      'Fast, responsive modern websites built with clean architecture, technical SEO foundations, and refined visual polish.',
    heroSubtitle:
      'Responsive websites and product launch sites engineered for speed, accessibility, and clear brand presentation.',
    detailedOverview:
      'We design and build custom websites from clean component foundations rather than bloated templates. Every page adapts smoothly across desktop, tablet, and mobile screens with clear visual hierarchy and validated inquiry forms.',
    deliverables: [
      'Custom responsive layouts tailored to your brand and audience',
      'Clean React & TypeScript frontend architecture with accessible navigation',
      'Core on-page SEO metadata, Open Graph tags, and fast asset loading',
      'Validated contact form integration and deployment handover guide',
    ],
    problemsSolved: [
      'Generic template sites that look identical to competitors and load slowly',
      'Broken mobile spacing and hard-to-read layouts on smartphone screens',
      'Unclear user journeys that fail to guide visitors toward sending an inquiry',
      'Disorganized codebases that make simple content updates costly later',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Node.js', 'Technical SEO'],
    process: [
      {
        step: '01',
        title: 'Discovery & Sitemap',
        description: 'Define target audience, page structure, key messaging, and functional goals.',
      },
      {
        step: '02',
        title: 'Interface & Visual System',
        description: 'Establish typography, color discipline, responsive grids, and interactive states.',
      },
      {
        step: '03',
        title: 'Engineering & Integration',
        description: 'Build modular pages with validated inquiry capture and clean semantic markup.',
      },
      {
        step: '04',
        title: 'QA & Launch Handover',
        description: 'Verify cross-device rendering, build performance, and prepare production release.',
      },
    ],
    faqs: [
      {
        question: 'Is hosting or a domain included in the ₹4,999 starting estimate?',
        answer:
          'No. Domain registration, SSL/hosting plans, and any paid third-party subscriptions are separate expenses billed directly by the chosen provider.',
      },
      {
        question: 'Can the website expand into more pages later?',
        answer:
          'Yes. We structure pages with reusable components so new services, landing pages, or content sections can be added cleanly as your business grows.',
      },
    ],
    relatedDemoSlug: 'corporate-business-website',
    startingPrice: 'Starting at ₹4,999',
    numericPrice: 4999,
    budgetPreset: '₹5,000–₹10,000',
    featured: true,
  },
  {
    id: 'business-website',
    slug: 'business-website',
    path: '/services/business-website',
    number: '02',
    title: 'Business Website',
    category: 'web',
    iconKey: 'building',
    shortDescription:
      'Multi-page corporate websites structured to present company capabilities, build credibility, and capture qualified leads.',
    heroSubtitle:
      'Structured multi-page company websites built for clarity, trust, and consistent lead generation.',
    detailedOverview:
      'A growing company needs more than a single landing page. We architect multi-page corporate websites with dedicated About, Services, Work, Pricing, and Contact routes so prospects can evaluate your capabilities without friction.',
    deliverables: [
      'Multi-page site architecture with clean URL routing and breadcrumb navigation',
      'Dedicated service overview and detail layouts tailored to your offering',
      'Server-validated project inquiry system with spam protection',
      'Consistent design tokens, responsive navigation drawer, and SEO metadata',
    ],
    problemsSolved: [
      'Single-page sites that bury critical company and service details',
      'Inconsistent visual styling across pages undermining prospective client trust',
      'Missing or unreliable lead capture forms without proper validation',
      'Poor search indexing across distinct service offerings',
    ],
    stack: ['React', 'TypeScript', 'React Router', 'Tailwind CSS', 'Express', 'SEO'],
    process: [
      {
        step: '01',
        title: 'Information Architecture',
        description: 'Map navigation hierarchy, service pages, and inquiry conversion pathways.',
      },
      {
        step: '02',
        title: 'Corporate Design Language',
        description: 'Craft a disciplined multi-page UI system calibrated for readability and authority.',
      },
      {
        step: '03',
        title: 'Multi-Page Implementation',
        description: 'Develop independent routes, interactive forms, and backend inquiry handling.',
      },
      {
        step: '04',
        title: 'Verification & Handover',
        description: 'Test every route, browser refresh behavior, mobile layout, and production build.',
      },
    ],
    faqs: [
      {
        question: 'How is a Business Website different from basic Website Development?',
        answer:
          'Business Websites include structured multi-page routing, service breakdowns, tailored corporate navigation, and a dedicated inquiry workflow suited to established or growing teams.',
      },
      {
        question: 'How is final pricing confirmed?',
        answer:
          'After reviewing your page count, custom sections, and any external integrations, we provide a written milestone scope and confirmed quotation before kickoff.',
      },
    ],
    relatedDemoSlug: 'corporate-business-website',
    startingPrice: 'Starting at ₹9,999',
    numericPrice: 9999,
    budgetPreset: '₹10,000–₹25,000',
    featured: true,
  },
  {
    id: 'ecommerce',
    slug: 'ecommerce',
    path: '/services/ecommerce',
    number: '03',
    title: 'E-commerce Development',
    category: 'web',
    iconKey: 'shopping',
    shortDescription:
      'Conversion-focused online storefronts with structured product catalogues, smooth cart flows, and payment gateway readiness.',
    heroSubtitle:
      'Modern online storefronts engineered for effortless browsing, clear product presentation, and reliable checkout.',
    detailedOverview:
      'We build structured e-commerce storefronts designed to keep product discovery fast and checkout frictionless across mobile and desktop devices, ready to connect with your chosen payment gateway and inventory workflow.',
    deliverables: [
      'Responsive storefront, category filtering, and detailed product pages',
      'Interactive shopping cart and streamlined checkout user experience',
      'Order management structure and payment gateway integration readiness',
      'Mobile-first touch ergonomics and product metadata optimization',
    ],
    problemsSolved: [
      'Cluttered store themes that slow down mobile browsing and raise cart abandonment',
      'Confusing product variants, filters, or checkout forms frustrating buyers',
      'Rigid storefront layouts that cannot showcase brand quality clearly',
      'Disjointed order tracking between storefront and business operations',
    ],
    stack: ['React', 'TypeScript', 'Node.js', 'REST APIs', 'Payment Gateways', 'Database'],
    process: [
      {
        step: '01',
        title: 'Catalogue & Checkout Scope',
        description: 'Define product attributes, categories, shipping rules, and payment provider needs.',
      },
      {
        step: '02',
        title: 'Storefront UX Design',
        description: 'Design high-clarity product grids, detail views, and frictionless cart drawers.',
      },
      {
        step: '03',
        title: 'Storefront & API Build',
        description: 'Engineer catalogue logic, cart state, backend order handling, and gateway hooks.',
      },
      {
        step: '04',
        title: 'Checkout Testing & Launch',
        description: 'Verify end-to-end sandbox checkout, responsive views, and security controls.',
      },
    ],
    faqs: [
      {
        question: 'Are payment gateway transaction fees included?',
        answer:
          'No. Payment gateway merchant accounts, transaction fees, shipping provider fees, and hosting costs are paid directly to the respective providers.',
      },
      {
        question: 'Can we start with a focused catalogue and scale later?',
        answer:
          'Yes. We structure product data cleanly so you can launch with a curated range and expand categories and integrations over time.',
      },
    ],
    startingPrice: 'Starting at ₹19,999',
    numericPrice: 19999,
    budgetPreset: '₹10,000–₹25,000',
  },
  {
    id: 'web-application-development',
    slug: 'web-application-development',
    path: '/services/web-application-development',
    number: '04',
    title: 'Web Application Development',
    category: 'software',
    iconKey: 'layers',
    shortDescription:
      'Structured full-stack web platforms, internal operations dashboards, and customer portals engineered for reliability and growth.',
    heroSubtitle:
      'Custom browser-based software, management dashboards, and SaaS platforms built on typed full-stack foundations.',
    detailedOverview:
      'From internal operations tools to customer-facing portals, we engineer modular web applications with typed APIs, structured data models, and clear workspace interfaces designed to evolve cleanly alongside your business.',
    deliverables: [
      'End-to-end frontend workspace and validated backend API engineering',
      'Structured database schema design and role-aware access workflows',
      'Interactive analytics views, filterable tables, and form state handling',
      'Clean repository layout and technical handover documentation',
    ],
    problemsSolved: [
      'Disconnected spreadsheets and manual tracking slowing down daily operations',
      'Rigid off-the-shelf SaaS tools that do not match real team workflows',
      'Fragile early prototypes that become hard to maintain as usage grows',
      'Lack of real-time visibility across projects, requests, or operational records',
    ],
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'REST APIs', 'SQL / Cloud DB'],
    process: [
      {
        step: '01',
        title: 'Workflow & Data Architecture',
        description: 'Map user roles, core data entities, permissions, and API contracts upfront.',
      },
      {
        step: '02',
        title: 'Workspace UI Design',
        description: 'Design focused screens with crisp information density and tabular legibility.',
      },
      {
        step: '03',
        title: 'Full-Stack Implementation',
        description: 'Build typed frontend views, secure server routes, and persistent storage.',
      },
      {
        step: '04',
        title: 'Verification & Rollout',
        description: 'Validate edge cases, authorization checks, and responsive behavior prior to launch.',
      },
    ],
    faqs: [
      {
        question: 'Do you build both the frontend interface and backend API?',
        answer:
          'Yes. Web Application Development covers both the user-facing application interface and the supporting server endpoints and database structure agreed in scope.',
      },
      {
        question: 'Where will the web application and database be hosted?',
        answer:
          'We design applications for standard cloud hosts and managed databases. Cloud hosting and database subscriptions are separate expenses owned under your account.',
      },
    ],
    relatedDemoSlug: 'business-management-dashboard',
    startingPrice: 'Starting at ₹24,999',
    numericPrice: 24999,
    budgetPreset: '₹25,000–₹50,000',
    featured: true,
  },
  {
    id: 'mobile-app-development',
    slug: 'mobile-app-development',
    path: '/services/mobile-app-development',
    number: '05',
    title: 'Mobile App Development',
    category: 'software',
    iconKey: 'smartphone',
    shortDescription:
      'Focused iOS and Android applications built with responsive touch ergonomics, API synchronization, and maintainable codebases.',
    heroSubtitle:
      'Cross-platform iOS and Android applications engineered for smooth touch interactions and dependable utility.',
    detailedOverview:
      'We design and build cross-platform mobile applications tailored for everyday customer and operational utility, emphasizing thumb-zone navigation, clean visual contrast, and unified maintainability.',
    deliverables: [
      'Cross-platform iOS and Android application architecture',
      'Backend API synchronization and structured local state handling',
      'Touch-first navigation with accessible tap targets and smooth transitions',
      'Release build preparation and store submission checklist',
    ],
    problemsSolved: [
      'Maintaining two separate native codebases when a cross-platform architecture fits goals',
      'Desktop-only workflows that customers or field staff struggle to use on phones',
      'Crowded mobile interfaces that bury core daily tasks behind too many screens',
      'Inconsistent interaction patterns between Android and iOS devices',
    ],
    stack: ['React Native', 'Flutter', 'TypeScript', 'REST APIs', 'Mobile UX Systems'],
    process: [
      {
        step: '01',
        title: 'User Journeys & Screen Map',
        description: 'Prioritize essential mobile actions and streamline navigation for one-handed use.',
      },
      {
        step: '02',
        title: 'Interactive Mobile Design',
        description: 'Craft high-contrast layouts calibrated for varied mobile screen dimensions.',
      },
      {
        step: '03',
        title: 'Cross-Platform Engineering',
        description: 'Implement shared business logic, API sync, and responsive touch components.',
      },
      {
        step: '04',
        title: 'Device Testing & Release Prep',
        description: 'Verify smooth responsiveness and prepare store packaging documentation.',
      },
    ],
    faqs: [
      {
        question: 'Are Apple App Store and Google Play developer fees included?',
        answer:
          'No. Official Apple Developer Program and Google Play Console accounts must be registered directly under your organization and are billed separately by Apple and Google.',
      },
      {
        question: 'Can a mobile app connect to our existing website or backend?',
        answer:
          'Yes. We can integrate with existing REST APIs or build a dedicated backend service as part of a combined project scope.',
      },
    ],
    relatedDemoSlug: 'mobile-application-concept',
    startingPrice: 'Starting at ₹39,999',
    numericPrice: 39999,
    budgetPreset: '₹25,000–₹50,000',
  },
  {
    id: 'ui-ux-design',
    slug: 'ui-ux-design',
    path: '/services/ui-ux-design',
    number: '06',
    title: 'UI/UX Design',
    category: 'design',
    iconKey: 'palette',
    shortDescription:
      'Structured user journeys, interactive prototypes, and disciplined interface systems for websites, dashboards, and mobile apps.',
    heroSubtitle:
      'Human-centered interface architecture, wireframes, and reusable design systems built before engineering begins.',
    detailedOverview:
      'Good software feels effortless because every layout decision is resolved before development starts. We map user flows, build interactive prototypes, and define cohesive typography, spacing, and component rules ready for clean engineering handover.',
    deliverables: [
      'User flow diagrams and low-fidelity structural wireframes',
      'High-fidelity desktop and mobile interface screens',
      'Reusable typography, color, spacing, and component design tokens',
      'Developer-ready interactive prototype and layout specifications',
    ],
    problemsSolved: [
      'High user drop-off caused by confusing navigation or unclear visual hierarchy',
      'Costly engineering rework due to building without validated screen layouts',
      'Inconsistent buttons, forms, and typography across different product screens',
      'Low contrast and poor accessibility making interfaces tiring to use',
    ],
    stack: ['Figma', 'Design Systems', 'Prototyping', 'Wireframing', 'Accessibility QA'],
    process: [
      {
        step: '01',
        title: 'User & Goal Discovery',
        description: 'Understand target users, core tasks, and key friction points to solve.',
      },
      {
        step: '02',
        title: 'Wireframing & Flows',
        description: 'Map screen hierarchy and interaction pathways before styling.',
      },
      {
        step: '03',
        title: 'Visual System & Screens',
        description: 'Apply typography, contrast discipline, and responsive layout grids.',
      },
      {
        step: '04',
        title: 'Prototype & Dev Handover',
        description: 'Deliver organized files and component guidelines ready for implementation.',
      },
    ],
    faqs: [
      {
        question: 'Can we hire QAZS for UI/UX Design before committing to full development?',
        answer:
          'Yes. Many teams start with a standalone UI/UX prototype and design system so they can validate screens with stakeholders before engineering begins.',
      },
    ],
    startingPrice: 'Starting at ₹4,999',
    numericPrice: 4999,
    budgetPreset: '₹5,000–₹10,000',
  },
  {
    id: 'ai-automation',
    slug: 'ai-automation',
    path: '/services/ai-automation',
    number: '07',
    title: 'AI & Business Automation',
    category: 'ai',
    iconKey: 'cpu',
    shortDescription:
      'Practical workflow automation, intelligent inquiry triage, and custom AI-assisted tooling that reduce repetitive manual work.',
    heroSubtitle:
      'Pragmatic AI integrations and automated operational pipelines engineered around measurable business bottlenecks.',
    detailedOverview:
      'We focus on practical automation that solves real operational friction—connecting forms, notifications, knowledge workflows, and LLM-assisted tools with clear human oversight, validation, and transparent usage controls.',
    deliverables: [
      'Operational workflow audit and automation blueprint',
      'Custom AI-assisted inquiry triage, summarization, or internal helper tooling',
      'Automated webhook, CRM, notification, or spreadsheet data pipelines',
      'Server-side secret isolation, fallback handling, and usage documentation',
    ],
    problemsSolved: [
      'Hours lost weekly moving repetitive data manually between tools and inboxes',
      'Delayed initial responses to inbound customer questions and project leads',
      'Manual categorization, drafting, or internal status reporting overhead',
      'Uncontrolled AI scripts lacking input validation, error fallbacks, or budget caps',
    ],
    stack: ['Node.js', 'Python', 'LLM APIs', 'Webhooks', 'REST Integrations', 'Automation'],
    process: [
      {
        step: '01',
        title: 'Bottleneck Audit',
        description: 'Identify repetitive manual workflows with clear operational time savings.',
      },
      {
        step: '02',
        title: 'Pipeline & Schema Design',
        description: 'Define structured inputs, deterministic outputs, and safe failure fallbacks.',
      },
      {
        step: '03',
        title: 'Secure Integration',
        description: 'Connect APIs with server-side credentials and human review checkpoints.',
      },
      {
        step: '04',
        title: 'Verification & Handover',
        description: 'Test edge cases, configure usage limits, and deliver operator guides.',
      },
    ],
    faqs: [
      {
        question: 'Are third-party AI API or model usage costs included?',
        answer:
          'No. Ongoing AI model API credits, cloud compute, and third-party automation platform subscriptions are billed directly under your provider account.',
      },
      {
        question: 'How do you keep business data safe in AI workflows?',
        answer:
          'All API keys remain strictly server-side, inputs are validated before processing, and workflows include clear human review controls where appropriate.',
      },
    ],
    startingPrice: 'Starting at ₹7,999',
    numericPrice: 7999,
    budgetPreset: '₹5,000–₹10,000',
  },
  {
    id: 'branding',
    slug: 'branding',
    path: '/services/branding',
    number: '08',
    title: 'Branding & Graphic Design',
    category: 'design',
    iconKey: 'pentool',
    shortDescription:
      'Disciplined visual identities, typography systems, pitch collateral, and digital design kits built for lasting clarity.',
    heroSubtitle:
      'Minimalist visual identities, typography pairings, and digital brand collateral built for unmistakable recognition.',
    detailedOverview:
      'Every strong digital presence rests on a coherent visual language. We craft crisp brand marks, balanced typography and color systems, and digital launch collateral that scale cleanly from favicons to presentation decks.',
    deliverables: [
      'Primary wordmark, geometric brand mark, and monochrome lockups',
      'Structured typography hierarchy and digital color palette specification',
      'Digital launch graphics, social kits, and presentation slide templates',
      'Editable vector source files and concise brand usage guidelines',
    ],
    problemsSolved: [
      'Inconsistent visual presentation across website, documents, and social channels',
      'Overly intricate logos that blur or lose legibility at small digital sizes',
      'Absence of repeatable color and font guidelines slowing down future design work',
      'Generic graphic assets that fail to distinguish an emerging brand',
    ],
    stack: ['Brand Identity Systems', 'Figma', 'Vector Design', 'Typography', 'Design Tokens'],
    process: [
      {
        step: '01',
        title: 'Positioning Brief',
        description: 'Clarify audience perception, visual tone, and primary brand touchpoints.',
      },
      {
        step: '02',
        title: 'Identity Exploration',
        description: 'Develop clean mark geometry, wordmark studies, and disciplined color pairings.',
      },
      {
        step: '03',
        title: 'Contrast & Scale Testing',
        description: 'Verify legibility across dark/light surfaces, mobile icons, and documents.',
      },
      {
        step: '04',
        title: 'Asset Packaging',
        description: 'Deliver organized vector files, web exports, and a clear usage sheet.',
      },
    ],
    faqs: [
      {
        question: 'Will I receive editable source files?',
        answer:
          'Yes. Final branding deliverables include scalable SVG/vector exports and web-ready PNG assets alongside your typography and color sheet.',
      },
    ],
    startingPrice: 'Starting at ₹2,999',
    numericPrice: 2999,
    budgetPreset: 'Under ₹5,000',
  },
  {
    id: 'seo',
    slug: 'seo',
    path: '/services/seo',
    number: '09',
    title: 'SEO & Website Optimization',
    category: 'design',
    iconKey: 'trending',
    shortDescription:
      'Technical SEO architecture, Core Web Vitals tuning, semantic markup, and page-speed improvements for organic discoverability.',
    heroSubtitle:
      'Clean technical SEO foundations and front-end performance tuning to help search engines and visitors navigate your site faster.',
    detailedOverview:
      'Search visibility starts with sound engineering—fast load times, clean heading structures, accurate page metadata, crawlable routes, and mobile usability. We audit and optimize technical foundations without spammy shortcuts.',
    deliverables: [
      'Technical SEO audit covering metadata, headings, sitemap, and crawlability',
      'Page-specific title, description, Open Graph, and structured semantic markup',
      'Image optimization, lazy loading, and bundle/render performance improvements',
      'Actionable post-optimization summary report',
    ],
    problemsSolved: [
      'Slow-loading pages causing visitors to bounce before content renders',
      'Missing or duplicate meta titles and broken social-share previews',
      'Poor heading hierarchy and unoptimized images hurting search crawl quality',
      'Mobile layout shifts or overflow issues lowering Core Web Vitals scores',
    ],
    stack: ['Technical SEO', 'Semantic HTML', 'Open Graph', 'Core Web Vitals', 'Lighthouse'],
    process: [
      {
        step: '01',
        title: 'Technical & Speed Audit',
        description: 'Inspect crawl structure, metadata coverage, asset weight, and layout metrics.',
      },
      {
        step: '02',
        title: 'Metadata & Semantic Cleanup',
        description: 'Implement clean titles, descriptions, canonical structure, and accessibility tags.',
      },
      {
        step: '03',
        title: 'Performance Tuning',
        description: 'Optimize media loading, font delivery, and render-blocking assets.',
      },
      {
        step: '04',
        title: 'Verification Summary',
        description: 'Re-test across desktop and mobile viewports and deliver a clear handover checklist.',
      },
    ],
    faqs: [
      {
        question: 'Do you guarantee #1 search rankings?',
        answer:
          'No honest engineering team can guarantee search engine rankings because algorithms depend on many external factors. We guarantee clean, compliant technical SEO and measurable page-quality improvements.',
      },
    ],
    startingPrice: 'Starting at ₹3,999',
    numericPrice: 3999,
    budgetPreset: 'Under ₹5,000',
  },
  {
    id: 'maintenance',
    slug: 'maintenance',
    path: '/services/maintenance',
    number: '10',
    title: 'Website Maintenance',
    category: 'web',
    iconKey: 'shield',
    shortDescription:
      'Ongoing content updates, dependency security patching, uptime verification, and performance care for your live website.',
    heroSubtitle:
      'Dependable monthly care keeping your live website secure, current, and performing cleanly.',
    detailedOverview:
      'Websites require steady upkeep after launch. Our monthly maintenance support covers routine content adjustments, dependency and security updates, form checks, and build verification so your team can focus on running the business.',
    deliverables: [
      'Scheduled dependency checks and security patch updates',
      'Routine text, media, and minor layout content updates within agreed monthly scope',
      'Periodic form submission, link integrity, and responsive health checks',
      'Clear monthly summary of updates applied',
    ],
    problemsSolved: [
      'Outdated packages accumulating security vulnerabilities over time',
      'Small text or pricing updates waiting weeks because no engineer is available',
      'Broken forms or expired links going unnoticed on a live business site',
      'Gradual performance degradation as unoptimized assets get added',
    ],
    stack: ['Git Workflows', 'Security Patching', 'Performance QA', 'Uptime Checks', 'CI Builds'],
    process: [
      {
        step: '01',
        title: 'Site Baseline Review',
        description: 'Inspect repository health, dependencies, hosting setup, and critical flows.',
      },
      {
        step: '02',
        title: 'Patch & Update Schedule',
        description: 'Establish a clean update cadence and change-request channel.',
      },
      {
        step: '03',
        title: 'Routine Care & Updates',
        description: 'Apply verified content edits, package updates, and form checks.',
      },
      {
        step: '04',
        title: 'Monthly Check-In',
        description: 'Share a concise summary of completed maintenance items and recommendations.',
      },
    ],
    faqs: [
      {
        question: 'Does Website Maintenance include major redesigns or unlimited new features?',
        answer:
          'No. Monthly maintenance covers routine upkeep, security patching, and minor content updates within an agreed monthly scope. Larger new features or redesigns are quoted separately.',
      },
    ],
    startingPrice: 'Starting at ₹1,499/month',
    numericPrice: 1499,
    priceSuffix: '/month',
    budgetPreset: 'Under ₹5,000',
  },
  {
    id: 'api-integration',
    slug: 'api-integration',
    path: '/services/api-integration',
    number: '11',
    title: 'API Integration',
    category: 'ai',
    iconKey: 'plug',
    shortDescription:
      'Reliable, secure integrations connecting payment gateways, CRMs, webhooks, email relays, and third-party business systems.',
    heroSubtitle:
      'Clean server-side API connections that keep your applications, payment flows, and business tools synchronized.',
    detailedOverview:
      'Modern digital products rely on dependable connections between services. We engineer typed, server-side API integrations with strict input validation, error retries, and secure credential isolation so external services work smoothly without leaking keys to the browser.',
    deliverables: [
      'Server-side REST/webhook integration endpoints with strict validation',
      'Secure environment-based credential handling (never exposed to client bundles)',
      'Structured error handling, timeouts, and clean status responses',
      'Integration testing and environment variable setup documentation',
    ],
    problemsSolved: [
      'Manual copy-pasting of leads, orders, or notifications between disconnected tools',
      'Insecure frontend API calls exposing private keys in browser network traffic',
      'Silent webhook failures or unhandled API timeouts breaking user flows',
      'Inconsistent data formats between third-party services and your application',
    ],
    stack: ['Node.js', 'TypeScript', 'Express', 'REST APIs', 'Webhooks', 'OAuth / Auth'],
    process: [
      {
        step: '01',
        title: 'API Specification Review',
        description: 'Review provider docs, auth requirements, rate limits, and payload schemas.',
      },
      {
        step: '02',
        title: 'Secure Proxy & Mapping',
        description: 'Build server-side routes isolating secrets and normalizing external payloads.',
      },
      {
        step: '03',
        title: 'Error & Edge-Case Handling',
        description: 'Add timeouts, input validation, and clear user-facing error states.',
      },
      {
        step: '04',
        title: 'End-to-End Verification',
        description: 'Test against sandbox/live credentials and document required env variables.',
      },
    ],
    faqs: [
      {
        question: 'Do I need to provide my own third-party API accounts?',
        answer:
          'Yes. Any third-party service accounts, API keys, and usage-based subscriptions remain owned directly by your organization and are configured via secure server environment variables.',
      },
    ],
    startingPrice: 'Starting at ₹4,999',
    numericPrice: 4999,
    budgetPreset: '₹5,000–₹10,000',
  },
  {
    id: 'custom-software',
    slug: 'custom-software',
    path: '/services/custom-software',
    number: '12',
    title: 'Custom Software Development',
    category: 'software',
    iconKey: 'code',
    shortDescription:
      'Tailored internal tools, specialized business software, and multi-module digital systems engineered around your exact workflows.',
    heroSubtitle:
      'Bespoke software systems architected from first principles when off-the-shelf tools cannot fit your operations.',
    detailedOverview:
      'When your business relies on specialized workflows, off-the-shelf tools often create expensive workarounds. We design and engineer custom software tailored to your data model, access rules, and operational milestones—built on clean, extensible TypeScript and Node.js foundations.',
    deliverables: [
      'Technical architecture specification and milestone delivery plan',
      'Custom frontend interfaces, backend services, and structured database layer',
      'Role-based access controls, audit-friendly validation, and clean error handling',
      'Complete source code handover and deployment documentation',
    ],
    problemsSolved: [
      'Paying high recurring per-seat fees for generic tools that only fit half your workflow',
      'Operational bottlenecks caused by juggling five disconnected spreadsheets and tools',
      'Legacy internal scripts lacking proper authentication, validation, or UI clarity',
      'Difficulty extending software as new departments or business lines emerge',
    ],
    stack: ['TypeScript', 'React', 'Node.js', 'Express', 'PostgreSQL / Cloud DB', 'REST APIs'],
    process: [
      {
        step: '01',
        title: 'Requirements & Architecture',
        description: 'Document operational rules, data schemas, user roles, and phased milestones.',
      },
      {
        step: '02',
        title: 'System & UI Blueprint',
        description: 'Validate core screens, API contracts, and security boundaries before coding.',
      },
      {
        step: '03',
        title: 'Iterative Engineering',
        description: 'Deliver tested modules with transparent progress reviews at each milestone.',
      },
      {
        step: '04',
        title: 'QA, Deployment & Handover',
        description: 'Verify security, responsive layouts, and production readiness with clear docs.',
      },
    ],
    faqs: [
      {
        question: 'How do custom software projects get scoped and priced?',
        answer:
          'We break custom software into clear discovery and delivery milestones. The ₹29,999 starting estimate reflects an introductory custom module; larger multi-role systems are quoted transparently after discovery.',
      },
    ],
    relatedDemoSlug: 'business-management-dashboard',
    startingPrice: 'Starting at ₹29,999',
    numericPrice: 29999,
    budgetPreset: '₹25,000–₹50,000',
  },
];

export const ABOUT_PILLARS: AboutPillar[] = [
  {
    id: 'mission',
    title: 'Mission',
    summary:
      'Build dependable, well-crafted software and digital systems that help ambitious organizations operate faster and present themselves with clarity.',
    points: [
      'Translate complex business requirements into clean, usable interfaces',
      'Deliver modern engineering practices accessible to growing companies',
      'Keep scope, timelines, and pricing transparent from day one',
    ],
  },
  {
    id: 'vision',
    title: 'Vision',
    summary:
      'Grow into an international technology company recognized for thoughtful engineering, architectural minimalism, and long-term product stewardship.',
    points: [
      'Bridge global design standards with practical software delivery',
      'Continuously adopt proven advances in web, mobile, and AI engineering',
      'Build enduring digital foundations rather than disposable templates',
    ],
  },
  {
    id: 'values',
    title: 'Core Values',
    summary:
      'Every decision across architecture, interface design, and client communication is anchored in non-negotiable engineering principles.',
    points: [
      'Precision over excess — every pixel and line of code earns its place',
      'Honest communication — clear estimates, realistic timelines, zero hype',
      'Maintainable craft — clean codebases teams can confidently build upon',
    ],
  },
  {
    id: 'approach',
    title: 'Our Approach',
    summary:
      'A structured four-stage delivery cadence that eliminates guesswork and keeps stakeholders aligned at every milestone.',
    points: [
      '01. Discover — align on goals, user flows, and technical architecture',
      '02. Architect — establish typography, data models, layout rhythm, and interactions',
      '03. Engineer — build modular software with responsive, security, and accessibility checks',
      '04. Deliver — verify production builds and complete clean handover documentation',
    ],
  },
  {
    id: 'ambitions',
    title: 'Long-Term Ambitions',
    summary:
      'As an emerging technology business, QAZS is laying the groundwork to expand from bespoke digital engineering into enduring software products.',
    points: [
      'Develop reusable engineering accelerators and practical automation frameworks',
      'Collaborate with forward-looking founders and businesses across international markets',
      'Cultivate a multidisciplinary engineering and design culture centered on quality',
    ],
  },
];

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    id: 'modern-technology',
    title: 'Modern Technology',
    description:
      'Built on current, widely supported web, mobile, and automation stacks—prioritizing speed, type safety, and clean maintainability.',
    detail: 'TypeScript-first architecture with zero bloated legacy dependencies.',
  },
  {
    id: 'customer-focused',
    title: 'Customer-Focused Solutions',
    description:
      'Every project begins by mapping your actual operational goals and customer journeys rather than forcing a pre-built template.',
    detail: 'Direct collaboration from discovery through deployment.',
  },
  {
    id: 'quality-driven',
    title: 'Quality-Driven Development',
    description:
      'Structured code reviews, responsive layout verification, and accessible interaction patterns integrated throughout the build process.',
    detail: 'Disciplined attention to typography, contrast, and edge-case handling.',
  },
  {
    id: 'scalable-experiences',
    title: 'Scalable Digital Experiences',
    description:
      'Modular components and extensible data structures designed to grow smoothly as your product catalog, traffic, or workflows expand.',
    detail: 'Engineered to evolve without costly ground-up rewrites.',
  },
];

export const DEMO_PROJECTS: DemoProject[] = [
  {
    id: 'corporate-business-website',
    slug: 'corporate-business-website',
    path: '/work/corporate-business-website',
    title: 'Corporate Business Website',
    label: 'Concept Demonstration',
    category: 'Web Architecture',
    serviceValue: 'Business Website',
    budgetValue: '₹10,000–₹25,000',
    image: '/src/assets/images/demo_corporate_website_1797099277125.jpg',
    imageAlt: 'Concept demonstration of a minimalist corporate business website on a desktop monitor',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Motion'],
    overview:
      'A fictional enterprise web presence concept demonstrating architectural typography, multi-section narrative pacing, and responsive corporate presentation.',
    challenge:
      'Demonstrate how an international B2B organization can communicate complex service lines with executive clarity and minimal visual noise.',
    designApproach: [
      'Restrained midnight-navy surface hierarchy with focused electric-blue action cues',
      'Generous negative space and strict typographic scale to support executive readability',
      'Modular multi-page layout structure enabling effortless expansion of services and case studies',
    ],
    architecture: [
      'Modular section architecture with unified design tokens and responsive grid math',
      'Structured navigation with clear hierarchy and accessible keyboard support',
      'Performance-conscious asset loading and semantic SEO document structure',
    ],
    highlights: [
      'Minimalist dark-slate palette with restrained cobalt action hierarchy',
      'Full mobile-to-widescreen layout adaptation without horizontal overflow',
      'Validated lead-capture flow ready for backend webhook or CRM routing',
    ],
    disclaimer:
      'This is a fictional concept demonstration created by QAZS to showcase design and engineering capabilities. It does not represent an actual client engagement.',
  },
  {
    id: 'business-management-dashboard',
    slug: 'business-management-dashboard',
    path: '/work/business-management-dashboard',
    title: 'Business Management Dashboard',
    label: 'Concept Demonstration',
    category: 'Web Application',
    serviceValue: 'Web Application Development',
    budgetValue: '₹25,000–₹50,000',
    image: '/src/assets/images/demo_management_dashboard_1797099277353.jpg',
    imageAlt: 'Concept demonstration of a dark-mode enterprise business management analytics dashboard',
    technologies: ['React', 'TypeScript', 'Node.js', 'SQL Schema'],
    overview:
      'A conceptual operations and finance workspace illustrating how distributed teams can monitor workflows, project pipelines, and revenue metrics in one interface.',
    challenge:
      'Organize high-density operational tables and trend visualizations into an interface that stays legible during long daily work sessions.',
    designApproach: [
      'Low-glare dark palette tuned for sustained analytical focus without visual fatigue',
      'Tabular numeral alignment across all financial figures, deltas, and KPI rows',
      'Clear separation between summary trends and actionable drill-down tables',
    ],
    architecture: [
      'Componentized data views using tabular numeral alignment for rapid scanning',
      'Role-aware sidebar navigation and filterable reporting workspace patterns',
      'Typed REST API layer designed for clean backend and database integration',
    ],
    highlights: [
      'Structured KPI summary views paired with drill-down financial tables',
      'Low-glare dark interface calibrated for contrast and visual hierarchy',
      'Scalable front-end state architecture ready for multi-tenant expansion',
    ],
    disclaimer:
      'This is a conceptual demonstration designed by QAZS to illustrate web application engineering patterns. All metrics shown in preview visuals are illustrative placeholders.',
  },
  {
    id: 'mobile-application-concept',
    slug: 'mobile-application-concept',
    path: '/work/mobile-application-concept',
    title: 'Mobile Application Concept',
    label: 'Concept Demonstration',
    category: 'Mobile Engineering',
    serviceValue: 'Mobile App Development',
    budgetValue: '₹25,000–₹50,000',
    image: '/src/assets/images/demo_mobile_concept_1797099277336.jpg',
    imageAlt: 'Concept demonstration of a sleek mobile business management application on a smartphone',
    technologies: ['React Native', 'TypeScript', 'REST API', 'Design System'],
    overview:
      'A mobile companion app concept built for founders and team leads to review daily activity, project milestones, and pending approvals on the move.',
    challenge:
      'Condense essential operational oversight into a thumb-friendly mobile layout while maintaining crisp legibility and fast navigation.',
    designApproach: [
      'One-handed thumb-zone hierarchy placing frequent actions within natural reach',
      'High-contrast card surfaces and unboxed status typography for instant outdoor legibility',
      'Reduced-motion friendly transitions honoring platform ergonomics on iOS and Android',
    ],
    architecture: [
      'Thumb-zone navigation geometry with 44px+ touch targets throughout',
      'Card-free whitespace separation and restrained high-contrast summaries',
      'Shared TypeScript data contracts enabling seamless web-to-mobile parity',
    ],
    highlights: [
      'Focused home summary screen surfacing active projects and priority tasks',
      'Fluid gesture transitions engineered with reduced-motion accessibility',
      'Cross-platform component blueprint targeting both iOS and Android',
    ],
    disclaimer:
      'This is an original concept demonstration produced by QAZS to illustrate mobile product architecture. It is not a commissioned client application.',
  },
];

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    feature: 'Introductory Starting Estimate',
    website: 'Starting at ₹4,999',
    business: 'Starting at ₹9,999',
    ecommerce: 'Starting at ₹19,999',
    webapp: 'Starting at ₹24,999',
  },
  {
    feature: 'Responsive Desktop & Mobile Layout',
    website: 'Included',
    business: 'Included',
    ecommerce: 'Included',
    webapp: 'Included',
  },
  {
    feature: 'Site / Application Architecture',
    website: 'Focused Site',
    business: 'Multi-Page Corporate',
    ecommerce: 'Storefront + Cart',
    webapp: 'Full-Stack Platform',
  },
  {
    feature: 'Backend API & Data Handling',
    website: 'Contact Validation',
    business: 'Inquiry Workflow',
    ecommerce: 'Catalogue & Orders',
    webapp: 'Custom API + DB',
  },
  {
    feature: 'SEO & Semantic Metadata',
    website: 'Core Setup',
    business: 'Per-Route SEO',
    ecommerce: 'Product Metadata',
    webapp: 'App Metadata',
  },
  {
    feature: 'Third-Party Hosting, Domains & APIs',
    website: 'Separate',
    business: 'Separate',
    ecommerce: 'Separate',
    webapp: 'Separate',
  },
];

export const SERVICE_OPTIONS = [
  'Website Development',
  'Business Website',
  'E-commerce Development',
  'Web Application Development',
  'Mobile App Development',
  'UI/UX Design',
  'AI & Business Automation',
  'Branding & Graphic Design',
  'SEO & Website Optimization',
  'Website Maintenance',
  'API Integration',
  'Custom Software Development',
] as const;

export const BUDGET_OPTIONS = [
  'Under ₹5,000',
  '₹5,000–₹10,000',
  '₹10,000–₹25,000',
  '₹25,000–₹50,000',
  '₹50,000–₹1,00,000',
  'Above ₹1,00,000',
  'Not decided yet',
] as const;

export const TIMELINE_OPTIONS = [
  'Within 2 weeks',
  '2–4 weeks',
  '1–3 months',
  '3+ months',
  'Flexible / Exploring',
] as const;

export const LEGAL_DOCUMENTS: Record<'privacy' | 'terms' | 'cookies', LegalDocument> = {
  privacy: {
    id: 'privacy',
    path: '/privacy',
    title: 'Privacy Policy',
    summary:
      'How QAZS collects, uses, and safeguards information submitted through this website.',
    updated: 'Last updated: December 2026',
    sections: [
      {
        heading: '1. Information We Collect',
        body: 'When you submit an inquiry through the QAZS contact form, we collect only the details you voluntarily provide: your full name, email address, optional company name, selected service, estimated budget range, expected timeline, project description, and explicit privacy consent confirmation.',
      },
      {
        heading: '2. How We Use Information',
        body: 'Submitted inquiry details are used solely to review your project requirements, prepare an estimate or proposal, and communicate with you directly regarding your request. We do not sell, rent, or trade contact data to third parties.',
      },
      {
        heading: '3. Data Retention & Security',
        body: 'We apply reasonable technical and organizational safeguards—including server-side input validation, spam protection, and rate limiting—to protect inquiry submissions against unauthorized access or abuse. You may request correction or deletion of your submitted contact information through our Contact page.',
      },
      {
        heading: '4. Third-Party Services',
        body: 'If your engagement involves third-party infrastructure such as domain registrars, cloud hosting providers, or external APIs, those services operate under their own independent privacy policies.',
      },
    ],
  },
  terms: {
    id: 'terms',
    path: '/terms',
    title: 'Terms of Service',
    summary:
      'General terms governing website usage, introductory project estimates, and demonstration content.',
    updated: 'Last updated: December 2026',
    sections: [
      {
        heading: '1. Introductory Estimates & Scope Confirmation',
        body: 'All pricing displayed on the QAZS website represents introductory starting estimates, not guaranteed fixed quotations. Final project fees, timelines, revision boundaries, and deliverables are confirmed in writing only after requirements discovery and mutual scope approval.',
      },
      {
        heading: '2. Third-Party Expenses',
        body: 'Third-party expenses—including domain registration, cloud hosting, paid APIs, AI model usage, app store developer accounts, external software licenses, and third-party subscriptions—are not included in development estimates and are charged separately or paid directly to the respective provider.',
      },
      {
        heading: '3. Demonstration Projects',
        body: 'Projects displayed in the Our Work section are clearly marked concept demonstrations created to illustrate QAZS engineering and visual design capabilities unless explicitly stated otherwise.',
      },
      {
        heading: '4. Intellectual Property',
        body: 'Upon full settlement of agreed project invoices, ownership of custom project deliverables transfers according to the written project agreement. Underlying open-source libraries remain subject to their respective open-source licenses.',
      },
    ],
  },
  cookies: {
    id: 'cookies',
    path: '/cookies',
    title: 'Cookie Policy',
    summary:
      'Clear overview of how cookies and browser storage are handled on the QAZS website.',
    updated: 'Last updated: December 2026',
    sections: [
      {
        heading: '1. What Cookies & Browser Storage Are',
        body: 'Cookies and browser session storage are small pieces of browser data used by websites to remember active selections, support technical functionality, or respect accessibility settings.',
      },
      {
        heading: '2. How QAZS Uses Browser Storage',
        body: 'The QAZS website does not deploy third-party advertising trackers or behavioral retargeting cookies. Safe URL query parameters are used solely when you choose a specific service to pre-fill the Contact form.',
      },
      {
        heading: '3. Third-Party Infrastructure',
        body: 'External assets such as web fonts (Google Fonts) or hosting network edge providers may process standard technical request headers (such as IP address or browser user agent) to deliver resources reliably.',
      },
      {
        heading: '4. Managing Browser Preferences',
        body: 'You can inspect, restrict, or clear cookies and browser storage at any time through your browser settings. Core navigation and project inquiry submission remain accessible without non-essential tracking cookies.',
      },
    ],
  },
};

export function getServiceBySlug(slug?: string): ServiceItem | undefined {
  if (!slug) return undefined;
  return SERVICES.find((s) => s.slug === slug);
}

export function getServiceByNameOrId(value?: string | null): ServiceItem | undefined {
  if (!value) return undefined;
  const normalized = value.trim().toLowerCase();
  return SERVICES.find(
    (item) =>
      item.title.toLowerCase() === normalized ||
      item.id.toLowerCase() === normalized ||
      item.slug.toLowerCase() === normalized
  );
}

export function getProjectBySlug(slug?: string): DemoProject | undefined {
  if (!slug) return undefined;
  return DEMO_PROJECTS.find((p) => p.slug === slug);
}
