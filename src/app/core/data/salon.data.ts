import {
  Service,
  WhyChooseUs,
  GalleryItem,
  BridalPackage,
  TeamMember,
  Testimonial,
  PricingTier,
  Statistic,
  BusinessHours,
  InstagramPost,
  MegaMenuCategory,
  NavLink,
} from '../models';
import { IMAGES } from './images';

export const NAV_LINKS: NavLink[] = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Bridal', path: '/bridal' },
  { label: 'Pricing', path: '/pricing' },
  { label: 'Contact', path: '/contact' },
];

export const MEGA_MENU: MegaMenuCategory[] = [
  {
    title: 'Hair',
    items: [
      { label: 'Hair Cut', path: '/services', },
      { label: 'Hair Spa', path: '/services' },
      { label: 'Hair Color', path: '/services' },
      { label: 'Keratin', path: '/services' },
      { label: 'Smoothening', path: '/services' },
    ],
  },
  {
    title: 'Beauty',
    items: [
      { label: 'Bridal Makeup', path: '/bridal' },
      { label: 'Party Makeup', path: '/services' },
      { label: 'Facial', path: '/services' },
      { label: 'Cleanup', path: '/services' },
    ],
  },
  {
    title: 'Body & Nails',
    items: [
      { label: 'Nail Art', path: '/services' },
      { label: 'Manicure', path: '/services' },
      { label: 'Pedicure', path: '/services' },
      { label: 'Groom Package', path: '/services' },
      { label: 'Beard Styling', path: '/services' },
    ],
  },
];

export const SERVICES: Service[] = [
  { id: 'hair-cut', name: 'Hair Cut', description: 'Precision cuts tailored to your face shape and lifestyle by master stylists.', price: 1500, image: IMAGES.styling1, category: 'hair' },
  { id: 'hair-spa', name: 'Hair Spa', description: 'Deep nourishing treatment restoring shine, strength, and silkiness.', price: 2500, image: IMAGES.wash, category: 'hair' },
  { id: 'hair-color', name: 'Hair Color', description: 'Premium color artistry using international luxury color brands.', price: 4500, image: IMAGES.styling2, category: 'hair' },
  { id: 'keratin', name: 'Keratin', description: 'Long-lasting frizz-free transformation with premium keratin formulas.', price: 8000, image: IMAGES.styling3, category: 'hair' },
  { id: 'smoothening', name: 'Smoothening', description: 'Silky smooth hair with advanced smoothening technology.', price: 7000, image: IMAGES.wash2, category: 'hair' },
  { id: 'bridal-makeup', name: 'Bridal Makeup', description: 'Flawless bridal looks crafted for your most precious day.', price: 25000, image: IMAGES.bridal, category: 'beauty' },
  { id: 'party-makeup', name: 'Party Makeup', description: 'Glamorous looks for every celebration and special occasion.', price: 5000, image: IMAGES.mirror, category: 'beauty' },
  { id: 'facial', name: 'Facial', description: 'Advanced skincare facials for radiant, youthful skin.', price: 3500, image: IMAGES.facial, category: 'beauty' },
  { id: 'cleanup', name: 'Cleanup', description: 'Refreshing deep cleanse for instant glow and clarity.', price: 1500, image: IMAGES.facial2, category: 'beauty' },
  { id: 'nail-art', name: 'Nail Art', description: 'Artistic nail designs with premium polishes and techniques.', price: 2000, image: IMAGES.nail, category: 'nails' },
  { id: 'manicure', name: 'Manicure', description: 'Luxurious hand care with cuticle treatment and polish.', price: 1200, image: IMAGES.nail, category: 'nails' },
  { id: 'pedicure', name: 'Pedicure', description: 'Relaxing foot spa with exfoliation and premium products.', price: 1800, image: IMAGES.pedicure, category: 'nails' },
  { id: 'beard-styling', name: 'Beard Styling', description: 'Expert beard sculpting and grooming for the modern gentleman.', price: 800, image: IMAGES.client, category: 'groom' },
  { id: 'groom-package', name: 'Groom Package', description: 'Complete grooming experience for the distinguished gentleman.', price: 5000, image: IMAGES.client2, category: 'groom' },
];

export const WHY_CHOOSE_US: WhyChooseUs[] = [
  { id: 'experts', icon: '✦', title: 'Certified Experts', description: 'Internationally trained stylists with years of luxury salon experience.' },
  { id: 'products', icon: '◈', title: 'Premium Products', description: 'Only the finest professional brands from L\'Oréal, Kerastase, and OPI.' },
  { id: 'hygiene', icon: '◇', title: 'Hygienic Environment', description: 'Hospital-grade sterilization and pristine cleanliness standards.' },
  { id: 'consultation', icon: '◎', title: 'Personalized Consultation', description: 'Every service begins with a bespoke consultation tailored to you.' },
  { id: 'interior', icon: '❖', title: 'Luxury Interior', description: 'An opulent space designed for comfort, elegance, and tranquility.' },
  { id: 'satisfaction', icon: '★', title: 'Customer Satisfaction', description: '98% client satisfaction rate with thousands of happy clients.' },
];

export const GALLERY: GalleryItem[] = [
  { id: 'g1', image: IMAGES.client, title: 'Precision Cut', category: 'hair' },
  { id: 'g2', image: IMAGES.client2, title: 'Groom Styling', category: 'hair' },
  { id: 'g3', image: IMAGES.styling1, title: 'Color Transformation', category: 'hair' },
  { id: 'g4', image: IMAGES.styling4, title: 'Luxury Styling', category: 'hair' },
  { id: 'g5', image: IMAGES.bridal, title: 'Bridal Elegance', category: 'bridal' },
  { id: 'g6', image: IMAGES.mirror, title: 'Party Glam', category: 'makeup' },
  { id: 'g7', image: IMAGES.nail, title: 'Nail Artistry', category: 'nails' },
  { id: 'g8', image: IMAGES.facial, title: 'Skin Revival', category: 'facial' },
  { id: 'g9', image: IMAGES.facial2, title: 'Glow Treatment', category: 'facial' },
  { id: 'g10', image: IMAGES.wash, title: 'Hair Spa Bliss', category: 'hair' },
  { id: 'g11', image: IMAGES.pedicure, title: 'Spa Pedicure', category: 'nails' },
  { id: 'g12', image: IMAGES.reception, title: 'Salon Ambience', category: 'bridal' },
];

export const BRIDAL_PACKAGES: BridalPackage[] = [
  {
    id: 'classic',
    name: 'Classic Bride',
    description: 'Essential bridal beauty for the elegant minimalist bride.',
    price: 35000,
    image: IMAGES.bridal,
    features: ['Bridal Makeup', 'Hair Styling', 'Saree Draping', 'Trial Session', 'Touch-up Kit'],
  },
  {
    id: 'royal',
    name: 'Royal Bride',
    description: 'Complete luxury bridal experience with pre-wedding care.',
    price: 65000,
    image: IMAGES.mirror,
    features: ['Bridal Makeup', 'Hair Styling', 'Pre-Bridal Facials (3)', 'Manicure & Pedicure', 'Trial + Touch-up', 'Bridal Spa'],
  },
  {
    id: 'noir',
    name: "N'OIR Signature",
    description: 'The ultimate bridal transformation — our most exclusive package.',
    price: 95000,
    image: IMAGES.reception,
    features: ['HD Bridal Makeup', 'Premium Hair Design', 'Full Pre-Bridal Package', 'Bridal Spa Day', 'Groom Grooming', 'Dedicated Stylist', 'On-location Service'],
  },
];

export const TEAM: TeamMember[] = [
  { id: 't1', name: 'Arjun Mehta', role: 'Creative Director', specialization: 'Hair Color & Styling', experience: 12, image: IMAGES.team1, instagram: 'https://instagram.com' },
  { id: 't2', name: 'Priya Sharma', role: 'Senior Stylist', specialization: 'Bridal & Makeup', experience: 10, image: IMAGES.team2, instagram: 'https://instagram.com' },
  { id: 't3', name: 'Rahul Kapoor', role: 'Master Barber', specialization: 'Groom & Beard', experience: 8, image: IMAGES.team3, instagram: 'https://instagram.com' },
  { id: 't4', name: 'Ananya Desai', role: 'Skin Specialist', specialization: 'Facial & Skincare', experience: 7, image: IMAGES.team4, instagram: 'https://instagram.com' },
];

export const TESTIMONIALS: Testimonial[] = [
  { id: 'r1', name: 'Sneha Patel', service: 'Bridal Makeup', rating: 5, text: "N'OIR made my wedding day absolutely magical. The team understood my vision perfectly and delivered beyond expectations.", avatar: IMAGES.client },
  { id: 'r2', name: 'Vikram Singh', service: 'Groom Package', rating: 5, text: 'The groom package was exceptional. From beard styling to the final look — pure luxury experience.', avatar: IMAGES.client2 },
  { id: 'r3', name: 'Meera Joshi', service: 'Hair Color', rating: 5, text: 'Best hair color I have ever had. The attention to detail and premium products make all the difference.', avatar: IMAGES.styling1 },
  { id: 'r4', name: 'Aditya Rao', service: 'Hair Cut', rating: 5, text: 'Finally found a salon that understands precision cutting. The ambience alone is worth the visit.', avatar: IMAGES.styling2 },
  { id: 'r5', name: 'Kavya Nair', service: 'Facial', rating: 5, text: 'My skin has never looked better. The facial treatments here are truly world-class.', avatar: IMAGES.facial },
];

export const PRICING: PricingTier[] = [
  {
    id: 'silver',
    name: 'Silver',
    price: 4999,
    period: 'month',
    description: 'Essential luxury care for the discerning client.',
    features: ['2 Hair Cuts', '1 Hair Spa', '1 Cleanup', '10% Product Discount', 'Priority Booking'],
  },
  {
    id: 'gold',
    name: 'Gold',
    price: 9999,
    period: 'month',
    description: 'Premium pampering with exclusive benefits.',
    features: ['4 Hair Cuts', '2 Hair Spa', '2 Facials', '1 Manicure + Pedicure', '20% Product Discount', 'Complimentary Beverages'],
    highlighted: true,
  },
  {
    id: 'platinum',
    name: 'Platinum',
    price: 19999,
    period: 'month',
    description: 'The ultimate VIP salon membership experience.',
    features: ['Unlimited Hair Cuts', '4 Premium Treatments', 'Monthly Facial', 'Personal Stylist', '30% Product Discount', 'Exclusive Events', 'Home Service'],
  },
];

export const STATISTICS: Statistic[] = [
  { value: 15000, suffix: '+', label: 'Happy Clients' },
  { value: 14, suffix: '+', label: 'Services' },
  { value: 25, suffix: '+', label: 'Expert Stylists' },
];

export const BUSINESS_HOURS: BusinessHours[] = [
  { day: 'Monday – Sunday', hours: '9:00 AM – 9:00 PM' },
];

export const INSTAGRAM: InstagramPost[] = [
  { id: 'i1', image: IMAGES.styling1, likes: 1240, url: 'https://instagram.com' },
  { id: 'i2', image: IMAGES.nail, likes: 890, url: 'https://instagram.com' },
  { id: 'i3', image: IMAGES.client, likes: 2100, url: 'https://instagram.com' },
  { id: 'i4', image: IMAGES.facial, likes: 756, url: 'https://instagram.com' },
  { id: 'i5', image: IMAGES.bridal, likes: 3200, url: 'https://instagram.com' },
  { id: 'i6', image: IMAGES.terrace, likes: 980, url: 'https://instagram.com' },
];

export const CONTACT = {
  address: 'Shiv Arcade, Plot No. 22, Ganesh Nagar, Nandanvan, Nagpur, Maharashtra 440009',
  phone: '+91 88550 59100',
  email: 'hello@noirtheluxurysalon.com',
  whatsapp: '918855059100',
  mapEmbed:
    'https://maps.google.com/maps?q=Shiv+Arcade,+Plot+No.+22,+Ganesh+Nagar,+Nandanvan,+Nagpur,+Maharashtra+440009&hl=en&z=16&output=embed',
  mapUrl:
    'https://www.google.com/maps/search/?api=1&query=Shiv+Arcade,+Plot+No.+22,+Ganesh+Nagar,+Nandanvan,+Nagpur,+Maharashtra+440009',
};

export const SALON_INFO = {
  tagline: 'The Luxury Salon',
  founded: '2018',
  founderMessage: 'At N\'OIR, we believe beauty is an art form. Every client who walks through our doors deserves an experience that transcends ordinary salon visits — a journey of transformation, elegance, and self-discovery.',
  story: 'Born from a passion for exceptional beauty experiences, N\'OIR The Luxury Salon was founded with a singular vision: to create a sanctuary where artistry meets luxury. Our name, inspired by the French word for black, represents sophistication, mystery, and timeless elegance.',
  experience: 'Step into a world where every detail has been curated for your comfort. From our champagne welcome to our personalized consultations, we ensure every moment at N\'OIR is unforgettable.',
};
