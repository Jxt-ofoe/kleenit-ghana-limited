
import React from 'react';
import { Home, Building2, Sparkles, HardHat, ShieldCheck } from 'lucide-react';

export const BUSINESS_INFO = {
  name: "Kleenit Ghana Limited",
  phone: "054 402 6418",
  address: "Pillar Two, 18 Flower Street, Accra",
  areas: "Accra, Kumasi, and Nationwide Coverage",
  hours: "Opens 8:00 AM",
  rating: 4.5,
  reviewsCount: 4,
  social: {
    instagram: "https://instagram.com/kleenitgh",
    facebook: "https://facebook.com/kleenitgh",
    whatsapp: "https://wa.me/233544026418"
  },
  email: "info@kleenitgh.com"
};

export const SERVICES = [
  {
    id: 'domestic',
    title: 'Domestic / House Cleaning',
    description: 'Comprehensive cleaning for homes, from daily chores to detailed deep scrubs.',
    icon: <Home className="w-8 h-8 text-green-600" />,
    fullDescription: 'Our domestic cleaning service is designed to give you back your time. We handle everything from vacuuming and dusting to kitchen sanitation and bathroom scrubbing. Perfect for busy professionals and families who value a pristine living environment.',
    features: ['Regular Maid Services', 'Kitchen & Bathroom Sanitization', 'Window Cleaning', 'Living Area Dusting']
  },
  {
    id: 'commercial',
    title: 'Commercial & Office Cleaning',
    description: 'Professional workspace maintenance for offices, retail, and corporate environments.',
    icon: <Building2 className="w-8 h-8 text-blue-900" />,
    fullDescription: 'A clean office is a productive office. We provide flexible schedules to clean your commercial space without disrupting your business operations. Trusted by leading brands in Accra and Kumasi.',
    features: ['Desk & Workstation Sanitization', 'Common Area Maintenance', 'Floor Care & Buffing', 'Restroom Management']
  },
  {
    id: 'deep-cleaning',
    title: 'Deep Cleaning',
    description: 'An intensive, detailed top-to-bottom cleaning service for ultimate hygiene.',
    icon: <Sparkles className="w-8 h-8 text-green-600" />,
    fullDescription: 'Our deep cleaning service goes beyond the surface. We target hidden dust, grime, and allergens in hard-to-reach places. Ideal for annual refreshes or specialized hygiene requirements.',
    features: ['Cabinet & Cupboard Interior Cleaning', 'Appliance Deep Clean', 'Wall Washing', 'Deep Carpet Scrubbing']
  },
  {
    id: 'post-construction',
    title: 'Post-Construction Cleaning',
    description: 'Clearing dust and debris from newly renovated or constructed properties.',
    icon: <HardHat className="w-8 h-8 text-blue-900" />,
    fullDescription: 'Construction leaves a mess. We ensure your new project is move-in ready by removing fine dust, paint splatters, and construction debris from every corner.',
    features: ['Dust Removal from All Surfaces', 'Window Frame & Sill Cleaning', 'Debris Disposal', 'Final Polish for Move-in']
  },
  {
    id: 'general-pro',
    title: 'General Professional Cleaning',
    description: 'Bespoke cleaning solutions tailored to your specific industrial or residential needs.',
    icon: <ShieldCheck className="w-8 h-8 text-green-600" />,
    fullDescription: 'Sometimes you need something specific. Whether it is a warehouse, a school, or a special event venue, we provide customized cleaning plans that meet your exact standards.',
    features: ['Tailored Cleaning Plans', 'Special Event Cleanup', 'Industrial Space Maintenance', 'High-Standard Disinfection']
  }
];

export const TESTIMONIALS = [
  {
    name: "Kwame Boateng",
    role: "Home Owner",
    text: "Very reliable & professional company... Will definitely recommend them for any domestic cleaning job.",
    rating: 5
  },
  {
    name: "Akosua Mensah",
    role: "Office Manager",
    text: "Friendly, knowledgeable, and excellent quality cleaning. They transformed our workspace in Accra.",
    rating: 5
  },
  {
    name: "James Tetteh",
    role: "Property Developer",
    text: "Kleenit handled our post-construction cleaning perfectly. Punctual and very thorough.",
    rating: 4
  }
];
