export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string; // Used to dynamically select Lucide icons
  duration?: string;
  price?: string;
  badge?: string;
}

export interface PackageFeature {
  name: string;
  basic: boolean | string;
  standard: boolean | string;
  premium: boolean | string;
}

export interface DrivingPackage {
  id: string;
  name: string;
  price: string;
  description: string;
  features: string[];
}

export interface Instructor {
  id: string;
  name: string;
  experience: string;
  speciality: string;
  rating: number;
  imageUrl: string;
}

export interface Property {
  id: string;
  title: string;
  price: string;
  address: string;
  beds: number;
  baths: number;
  sqft: number;
  status: 'For Sale' | 'Pending';
  imageUrl: string;
  type: string;
  neighborhood: string;
  description: string;
}

export interface Neighborhood {
  id: string;
  name: string;
  priceRange: string;
  vibe: string;
  schools: string;
  description: string;
  imageUrl: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  text: string;
  rating: number;
  businessType: 'driving' | 'realestate';
}

export interface AboutTimeline {
  year: string;
  title: string;
  description: string;
  business: 'driving' | 'realestate' | 'both';
}

export interface AccordionItem {
  question: string;
  answer: string;
}
