export interface ServiceItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  services: string[];
  deliverables: string[];
  specs: { label: string; value: string }[];
  category: 'Growth' | 'Design' | 'Systems' | 'Engineering';
  ctaLabel: string;
}

export interface EcosystemProduct {
  id: string;
  name: string;
  status: 'AVAILABLE' | 'COMING SOON';
  isFlagship?: boolean;
  tagline: string;
  description: string;
  categories: string[];
  highlights: string[];
  ctaText: string;
  schematicType: 'brain' | 'heart' | 'network' | 'store' | 'lattice' | 'matrix' | 'flow';
}

export interface CaseStudy {
  id: string;
  title: string;
  category: string;
  tags: string[];
  client: string;
  year: string;
  summary: string;
  challenge: string;
  solution: string;
  results: { label: string; metric: string }[];
  technologies: string[];
  schematicType: 'matrix' | 'flow' | 'network' | 'lattice' | 'brain' | 'store';
}

export interface BrainNode {
  id: string;
  label: string;
  category: 'LIFE' | 'HEALTH' | 'ALL-IN-ONE' | 'CORE' | 'BUSINESS' | 'MARKETING' | 'DATA' | 'PRODUCTS' | 'AUTOMATION';
  title: string;
  description: string;
  status: 'AVAILABLE' | 'COMING SOON' | 'ACTIVE';
  actionType: 'lifeos' | 'heartos' | 'businessos' | 'products' | 'service' | 'project';
  targetService?: string;
  x: number; // 3D normalized coordinate
  y: number;
  z: number;
  glowStrength: number;
}

export interface EcosystemNetworkNode {
  id: string;
  label: string;
  type: 'core' | 'product' | 'service' | 'infrastructure';
  status: 'AVAILABLE' | 'COMING SOON' | 'ACTIVE';
  description: string;
  angle: number;
  distance: number;
  connections: string[];
}

export interface TimelineStage {
  stage: 'NOW' | 'NEXT' | 'FUTURE';
  headline: string;
  items: {
    name: string;
    type: string;
    status: 'AVAILABLE' | 'IN DEVELOPMENT' | 'CONCEPT';
    description: string;
  }[];
}

export interface ProjectInquiry {
  services: string[];
  budget: string;
  timeline: string;
  name: string;
  email: string;
  company: string;
  details: string;
}

export interface WaitlistInquiry {
  product: string;
  email: string;
  name?: string;
  useCase?: string;
}
