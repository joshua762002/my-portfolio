export const PROFILE = {
  name: 'Joshua Eviota',
  monogram: 'J.E',
  role: 'UI/UX & Product Designer',
  tagline: 'Crafting calm, high-leverage digital products & design systems.',
  bio: 'I partner with ambitious founders and product teams to turn complex workflows into intuitive, tactile interfaces—bridging user research, visual craft, and scalable systems.',
  location: 'Manila, PH · Remote Worldwide',
  timezone: 'Asia/Manila',
  availability: 'Available for select projects',
  email: 'joshuaeviota60@gmail.com',
  resumeUrl: '#contact',
  stats: [
    { value: '6+', label: 'Years designing shipped products' },
    { value: '24+', label: 'Products & design systems' },
    { value: '4.8★', label: 'Average user satisfaction' },
  ],
  socials: [
    { label: 'LinkedIn', handle: 'in/joshua-eviota', href: 'https://linkedin.com' },
    { label: 'Dribbble', handle: '@joshuaeviota', href: 'https://dribbble.com' },
    { label: 'Figma', handle: 'Community', href: 'https://figma.com' },
    { label: 'Behance', handle: 'behance.net', href: 'https://behance.net' },
  ],
};

export const CATEGORIES = ['All', 'Product Design', 'Design Systems', 'Mobile', 'Web App'];

export const CASE_STUDIES = [
  {
    id: 'vesper-treasury',
    number: '01',
    title: 'Vesper Treasury',
    subtitle: 'Multi-entity cash flow & approval OS for modern finance teams',
    category: 'Web App',
    tags: ['Product Design', 'Web App', 'Fintech'],
    year: '2026',
    role: 'Lead Product Designer',
    timeline: '16 Weeks',
    client: 'Vesper Financial',
    featured: true,
    previewType: 'fintech',
    accent: '#E2C799',
    summary:
      'Redesigned a fragmented corporate treasury suite into a unified liquidity cockpit—cutting approval friction and surfacing real-time FX exposure at a glance.',
    metrics: [
      { value: '+41%', label: 'Faster approval cycles' },
      { value: '-62%', label: 'Reconciliation errors' },
      { value: '94', label: 'SUS usability score' },
    ],
    overview:
      'Controllers and CFOs at scaling startups were juggling four separate spreadsheets alongside Vesper’s legacy portal just to authorize cross-border payouts. I led end-to-end discovery, IA restructuring, and high-density UI craft.',
    problem:
      'Critical liquidity signals were buried behind five modal layers. Approvers lacked context on currency risk or budget impact at the moment of sign-off, causing multi-day bottlenecks.',
    research: [
      'Shadowed 14 finance leads and controllers across weekly close rituals.',
      'Mapped 23 distinct payout edge cases and dual-signature compliance rules.',
      'Tested three density variants using realistic multi-currency ledger data.',
    ],
    solution: [
      'Designed an inline "Decision Drawer" showing runway impact, FX delta, and audit trail beside every pending payout.',
      'Introduced keyboard-first batch approvals and customizable cash-position widgets.',
      'Created a calm dark-first tabular numeric hierarchy using tabular lining figures.',
    ],
    deliverables: ['UX Research Synthesis', 'Information Architecture', 'Interactive Figma Prototype', 'Design QA'],
  },
  {
    id: 'kinetix-system',
    number: '02',
    title: 'Kinetix Design System',
    subtitle: 'Multi-brand token architecture & accessible component library',
    category: 'Design Systems',
    tags: ['Design Systems', 'Product Design'],
    year: '2025',
    role: 'Staff Design Systems Lead',
    timeline: '5 Months',
    client: 'Kinetix Cloud',
    featured: true,
    previewType: 'system',
    accent: '#9EC5AB',
    summary:
      'Unified 14 autonomous product squads under a semantic token pipeline and 68 WCAG AA-verified components synced directly between Figma and React.',
    metrics: [
      { value: '3.2x', label: 'Faster UI handoff' },
      { value: '68', label: 'Production components' },
      { value: '100%', label: 'WCAG AA contrast pass' },
    ],
    overview:
      'After three acquisitions, Kinetix shipped four incompatible UI kits across its suite. Engineers rebuilt modals from scratch every sprint and accessibility audits stalled enterprise deals.',
    problem:
      'Hardcoded hex values, inconsistent spacing scales, and zero documentation on keyboard focus states created massive visual drift and slow engineering velocity.',
    research: [
      'Audited 190+ live production screens to catalog component redundancy.',
      'Interviewed 18 frontend engineers and 9 designers on handoff pain points.',
      'Co-authored semantic naming conventions (surface, ink, border, accent).',
    ],
    solution: [
      'Architected a 3-tier token model (Primitive → Semantic → Component) supporting instant dark/light & enterprise whitelabeling.',
      'Built interactive Figma component specs with slot patterns, focus rings, and motion curves.',
      'Established weekly design-engineering office hours and automated Storybook visual diffing.',
    ],
    deliverables: ['Design Token Architecture', 'Figma Variable Library', 'Documentation Portal', 'Accessibility Audit'],
  },
  {
    id: 'sora-health',
    number: '03',
    title: 'Sora Care Companion',
    subtitle: 'Calm, adherence-first mobile experience for chronic care',
    category: 'Mobile',
    tags: ['Mobile', 'Product Design'],
    year: '2025',
    role: 'Senior UX/UI Designer',
    timeline: '12 Weeks',
    client: 'Sora Health',
    featured: false,
    previewType: 'mobile',
    accent: '#A9B8E8',
    summary:
      'Replaced clinical anxiety and notification fatigue with an empathetic daily check-in flow, lifting 30-day patient adherence across iOS and Android.',
    metrics: [
      { value: '+34%', label: '30-day retention' },
      { value: '4.9★', label: 'App Store rating' },
      { value: '18k+', label: 'Weekly active patients' },
    ],
    overview:
      'Patients managing long-term care abandoned tracking apps within two weeks because every screen felt like a cold medical spreadsheet.',
    problem:
      'Onboarding required 19 mandatory fields, charts penalized missed days with harsh red alerts, and medication reminders lacked snooze context.',
    research: [
      'Conducted 22 diary-study interviews with patients aged 28–71.',
      'Tested low-vision readability, dynamic font scaling, and one-handed thumb reach.',
      'Collaborated with behavioral clinicians to replace punitive streaks with gentle momentum.',
    ],
    solution: [
      'Progressive 3-step onboarding with immediate value in under 45 seconds.',
      'Tactile gesture-based symptom logging and adaptive reminder windows.',
      'Shareable clinician summary cards exported cleanly as 1-page PDFs.',
    ],
    deliverables: ['Diary Study & Personas', 'iOS & Android UI Kit', 'Micro-interaction Specs', 'Usability Testing'],
  },
  {
    id: 'looma-canvas',
    number: '04',
    title: 'Looma AI Canvas',
    subtitle: 'Spatial research workspace for qualitative synthesis',
    category: 'Product Design',
    tags: ['Product Design', 'Web App'],
    year: '2026',
    role: 'Principal Product Designer',
    timeline: '14 Weeks',
    client: 'Looma Labs',
    featured: false,
    previewType: 'canvas',
    accent: '#E2C799',
    summary:
      'Designed an infinite multiplayer canvas where UX researchers cluster interview transcripts, trace AI-assisted themes, and preserve human citation trust.',
    metrics: [
      { value: '-55%', label: 'Synthesis time' },
      { value: '4.2x', label: 'Insight citation recall' },
      { value: '120+', label: 'Adopting UX teams' },
    ],
    overview:
      'AI summary tools hallucinated takeaways without linking back to real user quotes, making stakeholders distrust automated research decks.',
    problem:
      'Researchers needed AI speed without sacrificing provenance—every synthesized insight had to trace back to exact timestamps and video snippets.',
    research: [
      'Analyzed synthesis boards from 16 product discovery teams.',
      'Prototyped citation-pinning interactions in Framer to test spatial navigation speed.',
      'Evaluated progressive disclosure so AI suggestions assist rather than overwrite.',
    ],
    solution: [
      'Built "Grounded Evidence Chips" that expand inline into original audio/transcript moments on hover.',
      'Created spatial affinity clustering with crisp semantic zooming from 10,000ft themes down to verbatim quotes.',
      'Added 1-click executive brief export tailored for PMs and engineers.',
    ],
    deliverables: ['Canvas Interaction Model', 'AI UX Patterns', 'Framer Prototypes', 'Design Direction'],
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discover & Frame',
    description:
      'Uncover the real user tension before drawing pixels. Stakeholder alignment, user interviews, funnel diagnostics, and crisp problem framing.',
    artifacts: ['User Interviews', 'Journey Mapping', 'Problem Brief'],
  },
  {
    step: '02',
    title: 'Structure & Flows',
    description:
      'Map information architecture, edge cases, and low-friction user flows so every interaction feels inevitable and clear.',
    artifacts: ['IA & Sitemaps', 'Wireflows', 'Edge-Case Matrix'],
  },
  {
    step: '03',
    title: 'Craft & Systems',
    description:
      'Elevate typography, spacing, motion, and accessible design tokens into a cohesive visual language engineers love to build.',
    artifacts: ['Visual Direction', 'Interactive Prototypes', 'Tokenized UI Kit'],
  },
  {
    step: '04',
    title: 'Validate & Ship',
    description:
      'Usability testing, interactive motion specs, and side-by-side design QA with engineering until the live build matches the intent.',
    artifacts: ['Usability Sessions', 'Dev Handoff Specs', 'Production QA'],
  },
];

export const CAPABILITIES = [
  {
    title: 'Product & UX Design',
    items: [
      'End-to-End 0→1 Product Design',
      'Complex SaaS & Workflow Simplification',
      'Information Architecture & User Flows',
      'Usability Testing & Research Synthesis',
    ],
  },
  {
    title: 'UI Craft & Design Systems',
    items: [
      'Multi-brand Design Token Architecture',
      'WCAG AA/AAA Accessible Component Kits',
      'Editorial Typography & Visual Hierarchy',
      'Micro-interactions & Motion Choreography',
    ],
  },
  {
    title: 'Prototyping & Handoff',
    items: [
      'High-Fidelity Interactive Prototypes',
      'Figma Variables & Auto-Layout Systems',
      'React / Tailwind Design-to-Code Fluency',
      'Design QA & Engineering Collaboration',
    ],
  },
];

export const TOOLKIT = [
  'Figma',
  'Framer',
  'Tokens Studio',
  'React & Tailwind',
  'Maze',
  'Linear',
  'Storybook',
  'Principle',
  'Notion',
];

export const EXPERIENCE = [
  {
    period: '2024 — Present',
    role: 'Lead Product Designer',
    company: 'Independent Studio · Select Partners',
    summary:
      'Partnering with seed-to-Series B SaaS, AI, and fintech teams to design flagship products, overhaul core workflows, and ship scalable design systems.',
  },
  {
    period: '2022 — 2024',
    role: 'Senior UI/UX Designer',
    company: 'Kinetix Cloud',
    summary:
      'Led core workspace redesign and architected the Kinetix Design System adopted across 14 engineering squads.',
  },
  {
    period: '2020 — 2022',
    role: 'Product Designer',
    company: 'Northstar Digital Labs',
    summary:
      'Designed consumer mobile apps and B2B web dashboards across healthcare, logistics, and creator tooling.',
  },
];

export const TESTIMONIALS = [
  {
    quote:
      'Joshua has a rare ability to sit with messy domain complexity for a week and return with an interface that feels effortless on the first click.',
    author: 'Elena Vance',
    role: 'VP of Product, Vesper Financial',
  },
  {
    quote:
      'His Figma token architecture cut our frontend UI bugs in half. Every state, keyboard focus ring, and responsive edge case was already thought through.',
    author: 'Marcus Chen',
    role: 'Staff Frontend Engineer, Kinetix Cloud',
  },
  {
    quote:
      'Working with Joshua felt like adding a founding product partner. Our onboarding completion jumped almost immediately after launch.',
    author: 'Dr. Hannah Sato',
    role: 'Co-founder, Sora Health',
  },
];
