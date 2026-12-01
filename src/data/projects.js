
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
    tags: ['UI/UX Design', 'Website Design', 'WordPress'],
    image: assetPath('/images/lored-cover.jpg'),
    year: '2026',
    client: "lore'D",
    overview:
      'A digital presence for an IT services company, designed to communicate its capabilities, make its services easier to explore, and create a clearer path for potential clients.',
    extended:
      "I worked across the design and development of lore'D's corporate website, translating the company's services and brand direction into a structured digital experience. I designed the interface in Figma and brought it to life using WordPress, Elementor, and Astra. My focus was on information hierarchy, intuitive navigation, consistent visual design, and responsive layouts across devices.",
    services: [
      'UI UX Design',
      'Website Design',
      'Information Architecture',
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
    tags: ['Product Design', 'Mobile App', 'B2B'],
    image: assetPath('/images/vansale-cover.jpg'),
    year: '2025',
    client: 'VanSale',
    overview:
      'A field-sales and distribution management product designed to bring sales operations, inventory, customer management, and route planning into one connected mobile experience.',
    extended:
      'I designed 40+ mobile app screens across company and salesperson workflows. The product covered onboarding, dashboards, customer management, route assignment, product discovery, inventory, billing, invoicing, payments, expense tracking, and sales reports. I worked on user flows and interface patterns for complex operational tasks, including reusable components, bottom sheets, and empty states. The challenge was to make a feature-rich business tool feel structured, practical, and easy to navigate in day-to-day use.',
    services: [
      'Product Design',
      'Mobile App Design',
      'User Flows',
      'Information Architecture',
      'Wireframing',
      'Prototyping',
      'Design Systems'
    ],
    gallery: [
      assetPath('/images/vansale-cover.jpg'),
      assetPath('/images/vansale-1.jpg'),
      assetPath('/images/vansale-2.jpg')
    ],
    liveUrl: '',
    behanceUrl: 'https://www.behance.net/gallery/237312677/Vansales-App-UI-UX-Case-study'
  },
  {
    id: 3,
    slug: 'pharmacon',
    title: 'Pharmacon',
    tags: ['E-commerce UX', 'Website Design', 'WordPress'],
    image: assetPath('/images/pharmacon-cover.jpg'),
    year: '2026',
    client: 'Pharmacon',
    overview:
      'An Ayurvedic healthcare e-commerce website designed to make browsing products, exploring categories, and shopping online more straightforward.',
    extended:
      'I worked on the website design and development, using Figma to shape the interface before implementing it with WordPress, WooCommerce, and Elementor. The experience focused on clear product presentation, intuitive category navigation, and a more organised shopping journey. I also worked on responsive layouts and the website structure to support usability across desktop and mobile devices.',
    services: [
      'UI UX Design',
      'E-commerce Design',
      'Product Discovery',
      'Website Development',
      'WordPress',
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
    tags: ['Product Design', 'Mobile App', 'Food & Beverage'],
    image: assetPath('/images/chikeys-cover.jpg'),
    year: '2025',
    client: 'Chikeys',
    overview:
      'A food-ordering mobile app designed to help customers discover menu items, select a pickup or delivery option, and complete orders with less friction.',
    extended:
      'I designed 25+ mobile app screens covering branch selection, menu browsing, product details, cart management, and checkout. The work focused on creating a straightforward ordering journey, with clear navigation and consistent interaction patterns. I also considered empty and error states to make the experience easier to understand when users encounter unexpected situations.',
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
    liveUrl: '',
    behanceUrl: 'https://www.behance.net/gallery/233193713/Online-food-ordering-app-Client-Project'
  },
  {
    id: 5,
    slug: 'saree-frames',
    title: 'Saree Frames',
    tags: ['E-commerce UX', 'Website Design', 'WordPress'],
    image: assetPath('/images/saree-frames-cover.jpg'),
    year: '2026',
    client: 'Saree Frames',
    overview:
      'A boutique fashion e-commerce website designed to showcase products through a clean visual experience and make online browsing and shopping straightforward.',
    extended:
      'I worked on the UI UX design and WordPress development of the website, building a responsive WooCommerce experience. The design focused on product presentation, intuitive browsing, clear navigation, and a consistent shopping experience across screen sizes. I used WordPress, Elementor, and WooCommerce to bring the interface from design into a working website.',
    services: [
      'UI UX Design',
      'E-commerce Design',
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
    tags: ['Healthcare UX', 'Website Design', 'WordPress'],
    image: assetPath('/images/dr-damodharan-cover.jpg'),
    year: '2026',
    client: "Dr. Damodharan's Eye Care Clinic",
    overview:
      'A healthcare website designed to make clinic information easier to find through a clear, accessible, and responsive digital experience.',
    extended:
      "I worked on the website's interface and WordPress implementation, focusing on patient-friendly navigation and a clear content structure. The design aimed to make essential clinic information easier to access while maintaining consistency across desktop and mobile layouts. I also worked on the responsive implementation and SEO-friendly website structure.",
    services: [
      'UI UX Design',
      'Healthcare Website Design',
      'Information Architecture',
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
    company: "lore'D",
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
