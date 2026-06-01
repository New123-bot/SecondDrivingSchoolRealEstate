import { 
  Service, 
  DrivingPackage, 
  Instructor, 
  Property, 
  Neighborhood, 
  Testimonial, 
  AboutTimeline,
  AccordionItem
} from './types';

// ==========================================
// DRIVING SCHOOL DATA
// ==========================================

export const drivingServices: Service[] = [
  {
    id: 'ds-1',
    title: "Beginner's Comprehensive Course",
    description: 'Perfect for first-time drivers. Covers basic maneuvers, road rules, and building split-second decision confidence on the open road.',
    iconName: 'Compass',
    duration: '10 Hours In-Car + Theory',
    price: '$450',
    badge: 'Popular'
  },
  {
    id: 'ds-2',
    title: 'Defensive Driving Training',
    description: 'Learn to anticipate hazards and avoid accidents in extreme weather, heavy highway traffic, or emergency breaking scenarios. Insurance certificate qualified.',
    iconName: 'ShieldAlert',
    duration: '4 Hours Active Course',
    price: '$210',
    badge: 'Save on Insurance'
  },
  {
    id: 'ds-3',
    title: 'Highway & Lane Merging',
    description: 'Overcome high-speed road anxiety. Master lane changes, merging smoothly on busy interstates, and driving safely alongside large shipping trucks.',
    iconName: 'Gauge',
    duration: '3 Hours Focused',
    price: '$160'
  },
  {
    id: 'ds-4',
    title: 'Refresher & Road-Test Prep',
    description: 'A mock-test session focusing on typical examiner patterns, parallel parking, block checks, and immediate feedback to guarantee passing.',
    iconName: 'CheckCircle',
    duration: '2 Hours Intensive',
    price: '$120'
  }
];

export const packageFeatures = [
  { name: 'Behind the Wheel Training', basic: '5 Hours', standard: '10 Hours', premium: '20 Hours' },
  { name: 'Theory & Simulator Prep', basic: 'Online Module', standard: 'Online + In-Class', premium: 'Full Integration' },
  { name: 'Defensive Driving Tactics', basic: false, standard: true, premium: true },
  { name: 'Highway Mastery Sessions', basic: false, standard: '1 Session', premium: '3 Sessions' },
  { name: 'Practice Mock Tests', basic: false, standard: '1 Test', premium: 'Unlimited' },
  { name: 'Road Test Car Rental', basic: false, standard: 'Add-on ($50)', premium: 'Included' },
  { name: 'Certificate for Insurance Discount', basic: false, standard: true, premium: true },
];

export const drivingPackages: DrivingPackage[] = [
  {
    id: 'pkg-basic',
    name: 'Basic License Starter',
    price: '$299',
    description: 'Great for learners looking for baseline confidence before testing or who have extensive practice at home.',
    features: [
      '5 Hours Behind-the-Wheel',
      'One-on-One Instructor',
      'Online Theory Portal',
      'Basic Maneuvers & Parking'
    ]
  },
  {
    id: 'pkg-standard',
    name: 'Standard Safe Driver',
    price: '$525',
    description: 'The standard choice for solid readiness. Covers defensive tactics and gives the insurance discount certificate.',
    features: [
      '10 Hours Behind-the-Wheel',
      'Defensive Driving Certificate',
      '1 Highway Merging Session',
      'Full Simulated Mock Test',
      'Insurance Rebate Qualification'
    ]
  },
  {
    id: 'pkg-premium',
    name: 'Ultimate Road Elite',
    price: '$899',
    description: 'Full white-glove support, maximum practice hours, absolute security, and car provided directly for your road test.',
    features: [
      '20 Hours Behind-the-Wheel',
      'Defensive Driving Certificate',
      'Unlimited Theory Access',
      '3 Highway Mastery Sessions',
      'Car Rental for Road Test Day',
      'Guaranteed Pass Policy'
    ]
  }
];

export const instructors: Instructor[] = [
  {
    id: 'ins-1',
    name: 'John Smith',
    experience: '15+ Years',
    speciality: 'Defensive Strategy & Anxiety Relief',
    rating: 4.9,
    imageUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'ins-2',
    name: 'Sarah Jenkins',
    experience: '8 Years',
    speciality: 'Teen Learners & Highway Merging',
    rating: 4.8,
    imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'ins-3',
    name: 'David Carver',
    experience: '12 Years',
    speciality: 'Senior Refresher & Parking Precision',
    rating: 4.9,
    imageUrl: 'https://images.unsplash.com/photo-1600486913747-55e5470d6f40?auto=format&fit=crop&q=80&w=800'
  }
];

export const drivingFAQs: AccordionItem[] = [
  {
    question: 'How old do I need to be to take driving lessons?',
    answer: 'You must have a valid state learner permit/license to start in-car training. Usually, students start at 15 or 16 depending on state regulations. Adults of all ages are also welcome!'
  },
  {
    question: 'Is the training car provided for my state road test?',
    answer: 'Yes! It is fully included in our Premium Package. For Basic or Standard packages, you can add it as a specialized service option for an extra $50 fee, which covers warmup drive-time and scheduling.'
  },
  {
    question: 'Can I reschedule a driving session if my plans change?',
    answer: 'Absolutely. We request at least 24 hours notice to reschedule or cancel a driving session so instructors can re-allocate their slots. Within 24 hours, a minor re-booking fee may apply.'
  },
  {
    question: 'What is the defensive driving course benefit?',
    answer: 'Our state-approved defensive driving curriculum teaches predictive road hazard defense and qualifies you for up to a 10% auto insurance discount with major providers for up to three years.'
  },
  {
    question: 'Are lessons conducted in manual or automatic transmission?',
    answer: 'All our primary safety training fleet vehicles are modern automatic sedans with dual-brake controls for the highest safety, as 95% of state tests and vehicles are automatic.'
  }
];

// ==========================================
// REAL ESTATE DATA
// ==========================================

export const realEstateServices: Service[] = [
  {
    id: 're-1',
    title: 'Buyer Agency Representation',
    description: 'We find properties that match your specifications perfectly, perform structural/location due diligence, and negotiate the absolute best price terms.',
    iconName: 'Compass'
  },
  {
    id: 're-2',
    title: 'White-glove Listing Services',
    description: 'Sell your home for top dollar. Included: professional HDR photography, 3D walking tours, targeted social ads, home staging advice, and open houses.',
    iconName: 'TrendingUp'
  },
  {
    id: 're-3',
    title: 'Investment & Flipping Consultation',
    description: 'Discover high-yield rental properties. We calculate precise cap rates, rental benchmarks, and renovation ROI maps to build your wealth.',
    iconName: 'Layers'
  },
  {
    id: 're-4',
    title: 'Comprehensive Home Valuations',
    description: 'Get an accurate, expert-vetted Comparative Market Analysis (CMA) based on real, live transaction records to know your equity value.',
    iconName: 'BadgePercent'
  }
];

export const properties: Property[] = [
  {
    id: 'prop-1',
    title: 'Modern Architectural Masterpiece',
    price: '$925,000',
    address: '104 Crestview Lane, Oakridge Heights',
    beds: 4,
    baths: 3.5,
    sqft: 3450,
    status: 'For Sale',
    imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800',
    type: 'House',
    neighborhood: 'Oakridge Heights',
    description: 'Exquisite modern residence boasting floor-to-ceiling glass walls, premium chef-curated kitchen appliances, wide oak flooring, and a solar-equipped infinity patio with stunning city views.'
  },
  {
    id: 'prop-2',
    title: 'Contemporary Townhouse Residence',
    price: '$540,000',
    address: '42 Pinecrest Dr, Pinecrest Estates',
    beds: 3,
    baths: 2.5,
    sqft: 2100,
    status: 'For Sale',
    imageUrl: 'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?auto=format&fit=crop&q=80&w=800',
    type: 'Townhouse',
    neighborhood: 'Pinecrest Estates',
    description: 'Beautiful tri-level townhouse with an attached double-car garage. Features an open-concept living area, master retreat with private en-suite bath, and smart home lighting throughout.'
  },
  {
    id: 'prop-3',
    title: 'Waterfront Luxury Villa',
    price: '$1,480,000',
    address: '302 Yacht Club Road, Bayside Marina',
    beds: 5,
    baths: 5.0,
    sqft: 4800,
    status: 'Pending',
    imageUrl: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=800',
    type: 'House',
    neighborhood: 'Bayside Marina',
    description: 'A masterpiece of coastal luxury with direct oceanfront access and deep water boat slip. High ceilings, panoramic dual balconies, marble tile baths, and top-tier smart climate zones.'
  },
  {
    id: 'prop-4',
    title: 'High-rise Sanctuary Penthouse',
    price: '$675,000',
    address: '1504 Skyline Way #P2, Bayside Marina',
    beds: 2,
    baths: 2.0,
    sqft: 1450,
    status: 'For Sale',
    imageUrl: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=800',
    type: 'Apartment',
    neighborhood: 'Bayside Marina',
    description: 'Top floor penthouses with high-ceilings and sweeping skyline views. Features soundproof heavy glazing, automatic shades, high-end marble bath trims, and 24/7 lobby concierge services.'
  },
  {
    id: 'prop-5',
    title: 'Suburban Serenade Family Estate',
    price: '$450,000',
    address: '89 Maplewood Court, Pinecrest Estates',
    beds: 4,
    baths: 2.5,
    sqft: 2800,
    status: 'For Sale',
    imageUrl: 'https://images.unsplash.com/photo-1513584684374-8bab748fbf90?auto=format&fit=crop&q=80&w=800',
    type: 'House',
    neighborhood: 'Pinecrest Estates',
    description: 'Idyllic family home on a spacious quarter-acre lot with mature trees. Custom stone hearth fireplace, finished basement rec room, and massive multi-deck backyard perfect for summer BBQs.'
  },
  {
    id: 'prop-6',
    title: 'Hillside Modernist Pavilion',
    price: '$1,150,000',
    address: '228 Ridgecrest Dr, Oakridge Heights',
    beds: 4,
    baths: 4.0,
    sqft: 3900,
    status: 'Pending',
    imageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800',
    type: 'House',
    neighborhood: 'Oakridge Heights',
    description: 'A beautiful mid-century inspired architectural design with incredible canyon vistas. Floating steel staircases, radiant floor heating, custom wine cellar room, and a massive concrete gas fire pit.'
  }
];

export const neighborhoods: Neighborhood[] = [
  {
    id: 'nh-1',
    name: 'Oakridge Heights',
    priceRange: '$750k - $2.5M',
    vibe: 'Scenic, elite, private luxury, architectural designs.',
    schools: 'Oakridge Prep & High (10/10 Rating)',
    description: 'An exclusive hillside enclave known for multi-million dollar architectural masterpieces, scenic mountain hikes, and high security.',
    imageUrl: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'nh-2',
    name: 'Pinecrest Estates',
    priceRange: '$350k - $650k',
    vibe: 'Family-friendly, active parks, tree-lined quiet avenues.',
    schools: 'Pinecrest Elementary & West Academy (9/10 Rating)',
    description: 'Perfect for raising families, featuring large safe cul-de-sacs, beautiful multi-tier community parks, and standard modern suburban lots.',
    imageUrl: 'https://images.unsplash.com/photo-1510497999148-52b31603e35c?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'nh-3',
    name: 'Bayside Marina',
    priceRange: '$500k - $1.8M',
    vibe: 'Urban seaside flare, sunset dining, yachting lifestyle.',
    schools: 'Bayside International Academy (8.5/10 Rating)',
    description: 'A master-planned shoreline hub combining high-rise luxury towers, fine dining spots, direct marina docking slip ownership, and ocean boardwalk walks.',
    imageUrl: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&q=80&w=800'
  }
];

// ==========================================
// TESTIMONIALS DATA
// ==========================================

export const testimonials: Testimonial[] = [
  {
    id: 't-1',
    name: 'Marcus Brody',
    role: 'Driving Student',
    text: 'John Smith is an incredibly patient driving instructor. Thanks to his anxiety relief coaching, I passed my road test on the very first try with zero points deducted. Cannot recommend him enough!',
    rating: 5,
    businessType: 'driving'
  },
  {
    id: 't-2',
    name: 'Elena & Lucas Ramirez',
    role: 'Home Buyers',
    text: 'Buying a home in a chaotic market seemed impossible. John searched for off-market options and negotiated $35,000 off the listing price for us. His real estate acumen combined with local trust is unparalleled.',
    rating: 5,
    businessType: 'realestate'
  },
  {
    id: 't-3',
    name: 'Chloe Peterson',
    role: 'Defensive Course Graduate',
    text: 'I took the defensive driving curriculum last summer. The skid control and evasive steering maneuvers I learned saved me from a major crash a month later on an ice-slicked highway. Worth every single penny.',
    rating: 5,
    businessType: 'driving'
  },
  {
    id: 't-4',
    name: 'Michael Chen',
    role: 'Real Estate Seller',
    text: 'John sold my modern home in Pinecrest in just 4 days with multiple competing bids over asking. His HDR photography layout, modern staging consulting, and targeted social media marketing hit the mark!',
    rating: 5,
    businessType: 'realestate'
  }
];

// ==========================================
// ABOUT HISTORY TIMELINE
// ==========================================

export const aboutTimeline: AboutTimeline[] = [
  {
    year: '2011',
    title: 'Founding of Smith Safety Driving Academy',
    description: 'John Smith, drawing on his background in traffic control engineering and defense safety driving, establishes his driving academy with a single primary dual-brake safety vehicle.',
    business: 'driving'
  },
  {
    year: '2014',
    title: 'Expanding the Fleet & Regional Recognition',
    description: 'The driving school expands to 3 instructor vehicles and introduces a tailored, highly successful "Anxiety Relief and Teen Safety" training pathway, achieving a 95% first-pass mark.',
    business: 'driving'
  },
  {
    year: '2017',
    title: 'Entering the Real Estate Industry',
    description: 'Fascinated by local urban development, John completes his real estate licensing. He applies his meticulous communication, detail-checks, and trust networks to start helping clients buy homes.',
    business: 'realestate'
  },
  {
    year: '2020',
    title: 'Inception of J&S Business Group Cohesive Group',
    description: 'John merges his driving training academy with his booming luxury and suburban real estate practice, creating a unified corporate office to manage his team of agents and driving guides.',
    business: 'both'
  },
  {
    year: '2023',
    title: 'Community Trusted Leader Award',
    description: 'J&S Business Group receives local municipal recognition and the "Community Choice Excellence Award" for 12 straight years of accident-free learner records and over 200 high-integrity home keys handed over.',
    business: 'both'
  }
];
