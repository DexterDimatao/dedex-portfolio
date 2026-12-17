import ownerHeroImg from '../assets/owner-1.jpg';
import ownerAboutImg from '../assets/owner-2.jpg';
import earlyLearnHubImg from '../assets/projects/early-learn-hub.jpg';

/**
 * Central editable content file for Dexter P. Dimatao's portfolio.
 * Swap photos by replacing src/assets/owner-1.jpg and src/assets/owner-2.jpg,
 * or update any text, skills, projects, timeline entries, or links below.
 */
export const portfolioData = {
  owner: {
    firstName: 'DEXTER',
    lastNamePrefix: 'DI',
    lastNameRest: 'MATAO',
    fullName: 'Dexter P. Dimatao',
    birthYearSpan: '2004 — 2026',
    age: 22,
    born: 'May 5, 2004',
    location: 'Sumilao, Bukidnon, Philippines',
    focus: 'PC Building, Hardware Diagnostics & Web Exploration',
    tagline:
      'Custom PC builder & hardware troubleshooter crafting clean, reliable machines — and bringing that craft to the web.',
    jpAccent: 'ポートフォリオ',
    jpSubAccent: 'ハードウェア // ビルド',
    cv: {
      href: '/Dexter-Dimatao-CV.pdf',
      filename: 'Dexter-P-Dimatao-CV.pdf',
      label: 'Download CV',
    },
    heroPhoto: {
      src: ownerHeroImg,
      alt: 'Portrait of Dexter P. Dimatao in formal suit against a clean backdrop',
      caption: 'FIG. 01 — DEXTER P. DIMATAO // SUMILAO, PH',
    },
    aboutPhoto: {
      src: ownerAboutImg,
      alt: 'Dexter P. Dimatao working at a desktop workstation with monitor, PC tower, and headset',
      caption: 'FIG. 02 — WORKSTATION // DEXTER P. DIMATAO',
    },
    bio: "Hi, I'm Dexter, a 22-year-old tech enthusiast from Sumilao, Bukidnon. I love taking machines apart and putting them back together better: building custom PCs, tracking down hardware faults, and making old rigs run like new. I'm also exploring web development, building small projects like Early Learn Hub to bring my hands-on tech mindset to the web.",
    quickFacts: [
      { label: 'AGE / BORN', value: '22 · May 5, 2004' },
      { label: 'BASE', value: 'Sumilao, Bukidnon, PH' },
      { label: 'PRIMARY CRAFT', value: 'PC Building & Repair' },
      { label: 'SECONDARY', value: 'React, JS & Git/GitHub' },
    ],
  },

  nav: {
    wordmark: 'DEXTER',
    links: [
      { label: 'Home', href: '#home' },
      { label: 'About', href: '#about' },
      { label: 'Skills', href: '#skills' },
      { label: 'Projects', href: '#projects' },
      { label: 'Contact', href: '#contact' },
    ],
    ctaLabel: 'Hire Me',
    ctaHref: '#contact',
  },

  skills: [
    {
      number: '01',
      icon: 'pc-tower',
      title: 'PC Building',
      category: 'PRIMARY // HARDWARE',
      levelLabel: 'CORE SPECIALTY',
      levelPercent: 94,
      description:
        'Custom desktop builds tailored to budget and workload — thoughtful component pairing, airflow planning, and clean cable management.',
      tags: [
        { label: 'Custom Builds', icon: 'cpu' },
        { label: 'Part Selection', icon: 'gpu' },
        { label: 'Cable Routing', icon: 'cable-management' },
      ],
    },
    {
      number: '02',
      icon: 'tools-troubleshoot',
      title: 'Hardware Troubleshooting',
      category: 'PRIMARY // DIAGNOSTICS',
      levelLabel: 'CORE SPECIALTY',
      levelPercent: 92,
      description:
        'Systematic fault isolation for no-POST, random shutdowns, power delivery faults, RAM instability, GPU artifacts, and storage failures.',
      tags: [
        { label: 'POST / Boot', icon: 'motherboard' },
        { label: 'PSU & Power', icon: 'psu' },
        { label: 'RAM / GPU / SSD', icon: 'ram' },
      ],
    },
    {
      number: '03',
      icon: 'thermal-paste',
      title: 'Maintenance & Upgrades',
      category: 'PRIMARY // RESTORATION',
      levelLabel: 'HANDS-ON PRO',
      levelPercent: 90,
      description:
        'Deep chassis cleaning, thermal paste repasting, BIOS configuration and updates, storage cloning, and fresh OS installations.',
      tags: [
        { label: 'Thermal Paste', icon: 'thermal-paste' },
        { label: 'BIOS Setup', icon: 'motherboard' },
        { label: 'SSD & OS Installs', icon: 'ssd' },
      ],
    },
    {
      number: '04',
      icon: 'code',
      title: 'Web Development Basics',
      category: 'SECONDARY // SOFTWARE',
      levelLabel: 'GROWING STACK',
      levelPercent: 68,
      description:
        'Building clean, responsive web interfaces and practical tools using modern front-end fundamentals and version control.',
      tags: [
        { label: 'React', icon: 'code' },
        { label: 'HTML / CSS / JS', icon: 'code' },
        { label: 'Git & GitHub', icon: 'git-branch' },
      ],
    },
  ],

  projects: [
    {
      number: '01',
      title: 'Early Learn Hub',
      subtitle: 'ECCD Web Platform · Manolo Fortich',
      status: 'LIVE',
      featured: true,
      description:
        'An Early Childhood Care and Development (ECCD) web platform built for the Municipality of Manolo Fortich, Bukidnon — bringing structured digital workflows and accessible login tooling to local early-learning programs.',
      tags: ['React', 'Web App', 'Vercel', 'ECCD'],
      url: 'https://early-learn-hub.vercel.app/login',
      ctaLabel: 'Visit',
      image: earlyLearnHubImg,
      imageAlt:
        'EarlyLearn Hub sign-in page for the Municipality of Manolo Fortich MSWDO Early Childhood Care and Development dashboard',
      previewLabel: 'EARLYLEARN HUB // MANOLO FORTICH, BUKIDNON',
    },
    {
      number: '02',
      title: 'Custom Rig Build Log',
      subtitle: 'Hardware Showcase · Coming Soon',
      status: 'COMING SOON',
      featured: false,
      description:
        'A documented breakdown of custom client and personal PC builds — full parts lists, airflow diagrams, thermal benchmarks, and cable-routing notes.',
      tags: ['PC Building', 'Thermals', 'Benchmarks'],
      url: null,
      ctaLabel: 'Coming Soon',
      previewLabel: 'BUILD SPEC // AIRFLOW & CABLE LOG',
    },
    {
      number: '03',
      title: 'POST & Fault Playbook',
      subtitle: 'Diagnostic Guide · Coming Soon',
      status: 'COMING SOON',
      featured: false,
      description:
        'An interactive hardware troubleshooting checklist covering power rails, memory training, storage health checks, and beep/LED debug codes.',
      tags: ['Diagnostics', 'Hardware', 'Field Notes'],
      url: null,
      ctaLabel: 'Coming Soon',
      previewLabel: 'FAULT TREE // RAM · PSU · GPU · SSD',
    },
  ],

  timeline: [
    {
      id: 'snhs',
      period: '2017 — 2023',
      institution: 'Sumilao National High School (SNHS)',
      level: 'SECONDARY EDUCATION',
      location: 'Sumilao, Bukidnon',
      notes:
        'Developed curiosity for computer systems, hands-on repairs, and practical problem-solving.',
    },
    {
      id: 'ses',
      period: '2011 — 2017',
      institution: 'Sumilao Elementary School (SES)',
      level: 'PRIMARY EDUCATION',
      location: 'Sumilao, Bukidnon',
      notes:
        'Foundational schooling in Sumilao, Bukidnon.',
    },
  ],

  contact: {
    headline: "LET'S TALK",
    subcopy:
      'Need a custom PC build, hardware diagnostics, or want to collaborate on a web project? Reach out through any channel below.',
    email: 'sonicdexter12@gmail.com',
    links: [
      {
        id: 'email',
        label: 'Email',
        handle: 'sonicdexter12@gmail.com',
        href: 'mailto:sonicdexter12@gmail.com',
        external: false,
      },
      {
        id: 'github',
        label: 'GitHub',
        handle: 'github.com/DexterDimatao',
        href: 'https://github.com/DexterDimatao',
        external: true,
      },
      {
        id: 'facebook',
        label: 'Facebook',
        handle: 'fb.com/dodokdedex',
        href: 'https://www.facebook.com/dodokdedex',
        external: true,
      },
      {
        id: 'linkedin',
        label: 'LinkedIn',
        handle: 'in/dexter-dimatao',
        href: 'https://www.linkedin.com/in/dexter-dimatao-9a5188457',
        external: true,
      },
    ],
  },

  footer: {
    copyright: '© 2026 Dexter P. Dimatao.',
    note: 'Built with Swiss precision & manga ink.',
  },
};
