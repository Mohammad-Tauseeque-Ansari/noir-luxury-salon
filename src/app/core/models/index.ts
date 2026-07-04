export interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: 'hair' | 'beauty' | 'body' | 'nails' | 'groom';
}

export interface WhyChooseUs {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export interface GalleryItem {
  id: string;
  image: string;
  title: string;
  category: 'hair' | 'makeup' | 'nails' | 'facial' | 'bridal';
  before?: string;
  after?: string;
}

export interface BridalPackage {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  features: string[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  specialization: string;
  experience: number;
  image: string;
  instagram: string;
}

export interface Testimonial {
  id: string;
  name: string;
  service: string;
  rating: number;
  text: string;
  avatar: string;
}

export interface PricingTier {
  id: string;
  name: string;
  price: number;
  period: string;
  description: string;
  features: string[];
  highlighted?: boolean;
}

export interface AppointmentForm {
  name: string;
  phone: string;
  email: string;
  service: string;
  date: string;
  time: string;
  notes: string;
}

export interface NavLink {
  label: string;
  path: string;
  fragment?: string;
}

export interface MegaMenuCategory {
  title: string;
  items: { label: string; path: string }[];
}

export interface Statistic {
  value: number;
  suffix: string;
  label: string;
}

export interface BusinessHours {
  day: string;
  hours: string;
}

export interface InstagramPost {
  id: string;
  image: string;
  likes: number;
  url: string;
}

export interface SeoMeta {
  title: string;
  description: string;
  keywords: string;
  image?: string;
}
