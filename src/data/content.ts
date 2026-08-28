import { ServiceItem, BrainNode } from '../types';

export const SERVICES: ServiceItem[] = [
  {
    id: 'marketing',
    title: 'Marketing',
    tagline: 'Performance marketing and digital growth designed to help businesses reach the right audience and turn attention into results.',
    description: 'Performance marketing and digital growth designed to help businesses reach the right audience and turn attention into results.',
    services: [
      'Performance Marketing',
      'Digital Growth Strategy',
      'Audience Acquisition',
      'Conversion Optimization'
    ],
    deliverables: [
      'Targeted Growth Campaigns',
      'Conversion Optimization',
      'Audience Reach & Funnels',
      'Performance Attribution'
    ],
    specs: [
      { label: 'Focus', value: 'High-Signal Growth' },
      { label: 'Conversion', value: 'Optimized Funnels' },
      { label: 'Execution', value: 'End-to-End' }
    ],
    category: 'Growth',
    ctaLabel: 'Inquire Marketing'
  },
  {
    id: 'website-design',
    title: 'Website Design',
    tagline: 'Premium, modern and interactive websites designed to communicate brands clearly and convert visitors into customers.',
    description: 'Premium, modern and interactive websites designed to communicate brands clearly and convert visitors into customers.',
    services: [
      'Website Design & Build',
      'Interactive Experiences',
      'Brand & Visual Identity',
      'Responsive Architecture'
    ],
    deliverables: [
      'Custom Responsive Architecture',
      'Interactive Micro-Animations',
      'High-Speed Edge Performance',
      'Conversion-Led Layouts'
    ],
    specs: [
      { label: 'Design', value: 'Bespoke & Minimal' },
      { label: 'Fidelity', value: '60fps Vector' },
      { label: 'Performance', value: 'Lightning-Fast' }
    ],
    category: 'Design',
    ctaLabel: 'Build a Website'
  }
];

export const BRAIN_NODES: BrainNode[] = [
  {
    id: 'node-lifeos',
    label: 'LIFEOS',
    category: 'LIFE',
    title: 'LifeOS',
    description: 'A complete operating system for life, focus & growth. Track horizons, rituals, habits and tasks in one unified command center.',
    status: 'AVAILABLE',
    actionType: 'lifeos',
    x: 0,
    y: 0.22,
    z: 0.45,
    glowStrength: 1.0
  },
  {
    id: 'node-heartos',
    label: 'HEARTOS',
    category: 'ALL-IN-ONE',
    title: 'HeartOS',
    description: 'The heart and core of all OS products. Contains all products in one master engine: LifeOS, BusinessOS, trackers, planners, finance, and everything.',
    status: 'ACTIVE',
    actionType: 'heartos',
    x: -0.45,
    y: -0.15,
    z: 0.25,
    glowStrength: 0.95
  },
  {
    id: 'node-businessos',
    label: 'BUSINESSOS',
    category: 'BUSINESS',
    title: 'BusinessOS',
    description: 'A future operating system designed to help businesses work smarter and grow more efficiently.',
    status: 'COMING SOON',
    actionType: 'businessos',
    x: 0.45,
    y: -0.2,
    z: -0.3,
    glowStrength: 0.85
  }
];
