export interface NavItem {
  label: string;
  href: string;
}

export interface PhilosophyMetric {
  value: string;
  label: string;
}

export interface ExperienceCard {
  id: string;
  title: string;
  tagline: string;
  description: string;
  details: string[];
}

export interface TimelineMilestone {
  year: string;
  title: string;
  description: string;
  details?: string;
}

export interface ShowcaseImage {
  id: string;
  url: string;
  alt: string;
  title: string;
  category: string;
  aspect: 'portrait' | 'landscape' | 'square';
}

export interface CraftsmanshipPillar {
  title: string;
  description: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  location: string;
}

export interface StoreLocation {
  city: string;
  address: string;
  phone: string;
  hours: string[];
}
