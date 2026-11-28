
// ==========================================
// 1. IMAGE PATH HELPER
// ==========================================
const assetPath = (path) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

// ==========================================
// 2. PROJECTS LIST
// ==========================================
export const projects = [
  {
    id: 1,
    slug: 'lored',
    title: "lore'D",
    tags: ['UI/UX Design', 'WordPress Development'],
    image: assetPath('/images/lored-cover.jpg'),
    year: '2026',
    client: "lore'D",
    overview:
      'A corporate website designed to give an IT services company a clearer digital presence, communicate its capabilities, and turn visitors into potential clients.',
    extended:
      'I handled the project from design to development, creating the website interface in Figma and bringing it to life using WordPress, Elementor, and Astra. The focus was on presenting services clearly, building a consistent visual experience, and making the website responsive across devices.',
    services: [
      'UI/UX Design',
      'Website Design',
      'WordPress Development',
      'Elementor',
      'Responsive Design'
    ],
    gallery: [
      assetPath('/images/lored-cover.jpg'),
      assetPath('/images/lored-1.jpg'),
      assetPath('/images/lored-2.jpg')
    ],
    liveUrl: ''
  },
  {
    id: 2,
    slug: 'vansale',
    title: 'VanSale',
    tags: ['Mobile App Design', 'B2B', 'Product Design'],
    image: assetPath('/images/vansale-cover.jpg'),
    year: '2025',
    client: 'VanSale',
    overview:
      'A business and field-sales management app designed to simplify van sales, distribution, inventory, and daily sales operations.',
    extended:
      'I designed 40+ mobile app screens covering company and salesperson workflows. The experience included onboarding, dashboards, customer management, route assignment, product search, inventory, billing, invoicing, payments, expense tracking, and sales reports. I also designed reusable components, empty states, and bottom sheets to keep complex workflows consistent and easy to navigate.',
    services: [
      'Product Design',
      'Mobile App Design',
      'User Research',
      'User Flows',
      'Wireframing',
      'Prototyping'
    ],
    gallery: [
      assetPath('/images/vansale-cover.jpg'),
      assetPath('/images/vansale-1.jpg'),
      assetPath('/images/vansale-2.jpg')
    ],
    liveUrl: ''
  },
  {
    id: 3,
    slug: 'pharmacon',
    title: 'Pharmacon',
    tags: ['Website Design', 'WordPress', 'E-commerce'],
    image: assetPath('/images/pharmacon-cover.jpg'),
    year: '2026',
    client: 'Pharmacon',
    overview:
      'An Ayurvedic healthcare e-commerce website designed to make product discovery and online shopping straightforward.',
    extended:
      'I designed and developed the responsive website using Figma, WordPress, WooCommerce, and Elementor. The work focused on product discovery, category navigation, and a clear shopping experience, alongside SEO-friendly structure and technical optimisation.',
    services: [
      'UI/UX Design',
      'E-commerce Design',
      'WordPress Development',
      'WooCommerce',
      'Responsive Design'
    ],
    gallery: [
      assetPath('/images/pharmacon-cover.jpg'),
      assetPath('/images/pharmacon-1.jpg'),
      assetPath('/images/pharmacon-2.jpg')
    ],
    liveUrl: ''
  },
  {
    id: 4,
    slug: 'chikeys',
    title: 'Chikeys',
    tags: ['Mobile App Design', 'Food & Beverage', 'UI/UX'],
    image: assetPath('/images/chikeys-cover.jpg'),
    year: '2025',
    client: 'Chikeys',
    overview:
      'A food-ordering mobile app designed to make browsing menus, choosing meals, and placing orders feel effortless.',
    extended:
      'I designed 25+ mobile screens covering food discovery, menu browsing, cart management, and checkout. I focused on mobile-first navigation and clear ordering flows, while designing empty and error states to keep the experience understandable when things do not go as planned.',
    services: [
      'Product Design',
      'Mobile App Design',
      'User Flows',
      'Wireframing',
      'Prototyping',
      'Interaction Design'
    ],
    gallery: [
      assetPath('/images/chikeys-cover.jpg'),
      assetPath('/images/chikeys-1.jpg'),
      assetPath('/images/chikeys-2.jpg')
    ],
    liveUrl: ''
  },
  {
    id: 5,
    slug: 'saree-frames',
    title: 'Saree Frames',
    tags: ['Website Design', 'WordPress', 'E-commerce'],
    image: assetPath('/images/saree-frames-cover.jpg'),
    year: '2026',
    client: 'Saree Frames',
    overview:
      'A boutique e-commerce website designed to bring product discovery and online shopping together in a clean, mobile-first experience.',
    extended:
      'I worked on the UI/UX design and WordPress development of the website, building a responsive WooCommerce store with a focus on product browsing, clear navigation, and a smooth shopping experience across screen sizes.',
    services: [
      'UI/UX Design',
      'Website Design',
      'WordPress Development',
      'WooCommerce',
      'Responsive Design'
    ],
    gallery: [
      assetPath('/images/saree-frames-cover.jpg'),
      assetPath('/images/saree-frames-1.jpg'),
      assetPath('/images/saree-frames-2.jpg')
    ],
    liveUrl: ''
  },
  {
    id: 6,
    slug: 'dr-damodharans-eye-care',
    title: "Dr. Damodharan's Eye Care Clinic",
    tags: ['Website Design', 'Healthcare', 'WordPress'],
    image: assetPath('/images/dr-damodharan-cover.jpg'),
    year: '2026',
    client: "Dr. Damodharan's Eye Care Clinic",
    overview:
      'A healthcare website designed to help patients find essential clinic information through a clear, accessible, and responsive interface.',
    extended:
      'I worked on the website design and WordPress implementation, focusing on patient-friendly navigation, responsive layouts, and an SEO-friendly structure. The goal was to make important information easier to find across desktop and mobile devices.',
    services: [
      'UI/UX Design',
      'Website Design',
      'WordPress Development',
      'Responsive Design',
      'SEO Structure'
    ],
    gallery: [
      assetPath('/images/dr-damodharan-cover.jpg'),
      assetPath('/images/dr-damodharan-1.jpg'),
      assetPath('/images/dr-damodharan-2.jpg')
    ],
    liveUrl: ''
  }
];

// ==========================================
// 3. 3D CYLINDER / SLIDESHOW IMAGES
// ==========================================
export const cylinderSlides = [
  { id: 1, image: assetPath('/images/slide-1.jpg'), title: 'Editorial 01' },
  { id: 2, image: assetPath('/images/slide-2.jpg'), title: 'Texture 02' },
  { id: 3, image: assetPath('/images/slide-3.jpg'), title: 'Structure 03' },
  { id: 4, image: assetPath('/images/slide-4.jpg'), title: 'Chroma 04' },
  { id: 5, image: assetPath('/images/slide-5.jpg'), title: 'Atmosphere 05' },
  { id: 6, image: assetPath('/images/slide-6.jpg'), title: 'Perspective 06' },
  { id: 7, image: assetPath('/images/slide-7.jpg'), title: 'Typography 07' },
  { id: 8, image: assetPath('/images/slide-8.jpg'), title: 'Mono 08' },
  { id: 9, image: assetPath('/images/slide-9.jpg'), title: 'Form 09' },
  { id: 10, image: assetPath('/images/slide-10.jpg'), title: 'Motion 10' }
];

// ==========================================
// 4. ABOUT PAGE IMAGES
// ==========================================
export const aboutImages = {
  portrait: assetPath('/images/about-portrait-1.jpg'),
  fullwidth: assetPath('/images/about-portrait-2.jpg')
};

// ==========================================
// 5. EXPERIENCE & SERVICES
// ==========================================
export const experienceData = [
  {
    period: 'Dec 2025 — Present',
    role: 'UI UX Designer & WordPress Developer',
    company: 'loreD',
    location: 'Kannur, Kerala'
  },
  {
    period: 'Apr 2025 — Dec 2025',
    role: 'UI UX Designer',
    company: 'Infonode Technologies',
    location: 'Kannur, Kerala'
  },
  {
    period: 'Apr 2024 — Apr 2025',
    role: 'Junior UI UX Designer',
    company: 'Kiwisoft Solutions',
    location: 'Kannur, Kerala'
  },
  {
    period: 'Jan 2024 — Mar 2024',
    role: 'UI UX Design Intern',
    company: 'Kiwisoft Solutions',
    location: 'Kannur, Kerala'
  }
];

export const servicesList = [
  'Product Design',
  'UI UX Design',
  'User Research',
  'Wireframing & Prototyping',
  'Responsive Web Design',
  'WordPress Development',
];

export const industriesList = [
  'Technology',
  'Healthcare',
  'E-commerce',
  'Food & Beverage',
  'Travel & Hospitality',
  'Business Services'
];
