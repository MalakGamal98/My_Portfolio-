import type { Project, Experience, SkillCategory, Testimonial } from '../types';

export const personalInfo = {
  name: 'Aura Vance',
  title: 'Creative Developer & UI Designer',
  bio: 'Crafting premium, high-performance digital experiences where design meets precise engineering. Specializing in elegant typography, micro-interactions, and scalable front-end architectures.',
  location: 'San Francisco, CA (Available for Remote Work)',
  email: 'hello@auravance.design',
  github: 'https://github.com',
  linkedin: 'https://linkedin.com',
  twitter: 'https://twitter.com',
};

export const skillsData: SkillCategory[] = [
  {
    title: 'Frontend Engineering',
    skills: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Framer Motion', 'HTML5/CSS3'],
  },
  {
    title: 'Design & Prototyping',
    skills: ['Figma', 'UI/UX Design', 'Design Systems', 'Typography', 'Wireframing', 'Motion Design'],
  },
  {
    title: 'Backend & Tooling',
    skills: ['Node.js', 'REST APIs', 'GraphQL', 'Git / GitHub', 'Vite', 'PostgreSQL'],
  },
];

export const projectsData: Project[] = [
  {
    id: '1',
    title: 'Vespera E-Commerce',
    description: 'A premium, high-fidelity luxury goods storefront featuring fluid transitions, spatial shopping bag interactive overlays, and optimized state management.',
    longDescription: 'Vespera is an immersive digital flagship experience designed for premium lifestyle brands. Built with React and Framer Motion, it features dynamic layout shifting, fluid animation workflows, and seamless integrations with modern payment gateways.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Zustand'],
    demoUrl: 'https://vespera.example.com',
    githubUrl: 'https://github.com/example/vespera',
    featured: true,
  },
  {
    id: '2',
    title: 'Atelier Architecture Studio',
    description: 'A minimal showcase site for an architectural agency featuring masonry grid images, dark/light contrast typography, and custom page transitions.',
    longDescription: 'Atelier showcases architectural portfolios with high-resolution media loading optimizations, smooth scroll layouts, and clean typographic grids utilizing Playfair Display.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'React Router'],
    demoUrl: 'https://atelier.example.com',
    githubUrl: 'https://github.com/example/atelier',
    featured: true,
  },
  {
    id: '3',
    title: 'Halcyon Wellness App',
    description: 'An interactive mindfulness and breathing guide app focused on smooth svg-based path animations and calming, responsive layout structures.',
    longDescription: 'Halcyon is a client-side meditation guide focusing on visual therapy. It provides real-time breathing visualizers powered by SVG path animations synced with web audio timers.',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=800&q=80',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'SVG Animations', 'Framer Motion'],
    demoUrl: 'https://halcyon.example.com',
    githubUrl: 'https://github.com/example/halcyon',
    featured: true,
  },
];

export const experienceData: Experience[] = [
  {
    id: 'exp-1',
    role: 'Lead Front-End Architect',
    company: 'Stellar Digital Agency',
    period: '2024 — Present',
    description: 'Leading a team of frontend engineers to design, build, and deploy premium web applications for international brands.',
    points: [
      'Architected a internal UI library utilizing Tailwind and React, reducing development overhead by 30%.',
      'Engineered smooth-scrolling visual interfaces utilizing custom canvas and Framer Motion pipelines.',
      'Collaborated closely with visual designers to implement pixel-perfect, high-fidelity micro-interactions.',
    ],
  },
  {
    id: 'exp-2',
    role: 'Senior UI Developer',
    company: 'Nouveau Tech Labs',
    period: '2022 — 2024',
    description: 'Built interactive and motion-rich web applications focusing on data visualizations and e-commerce dashboards.',
    points: [
      'Developed accessible, semantic layouts that score 100/100 on Google Lighthouse audits.',
      'Integrated complex search mechanisms and form-validation modules using Zod and React Hook Form.',
      'Refactored legacy React apps to TypeScript, eliminating 95% of runtime type errors.',
    ],
  },
];

export const testimonialsData: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Sarah Jenkins',
    role: 'Creative Director',
    company: 'Vanguard Brand Co.',
    quote: 'Aura brings an incredible blend of visual taste and technical precision. The micro-interactions and smooth transitions they built transformed our brand presentation entirely.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80',
  },
  {
    id: 'test-2',
    name: 'Marcus Chen',
    role: 'Founder',
    company: 'Apex Venture Capital',
    quote: 'Extremely professional, reliable, and clean execution. The form flows, layouts, and accessibility were handled perfectly. A truly premium developer experience.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80',
  },
];
