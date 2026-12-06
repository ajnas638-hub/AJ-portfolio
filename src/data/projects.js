
const assetPath = (path) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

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
    
caseStudy: {
  problem: {
    title: 'A digital presence that needed a clearer story',
    paragraphs: [
      "The website needed to communicate lore'D's services, capabilities, and experience without making visitors work to understand what the company offers.",
      'Important information needed a more structured presentation, with clearer navigation and a consistent experience across different devices.'
    ]
  },
  challenge: {
    title: 'Balancing visual identity with clarity',
    paragraphs: [
      'The challenge was to create a professional digital experience that felt distinctive while keeping the content easy to scan and understand.',
      'The design also needed to translate smoothly from Figma into a responsive WordPress website.'
    ]
  },
  process: [
    {
      title: 'Wireframe',
      description: 'I organised the website structure around the company’s services, capabilities, and key information. The wireframes established the content hierarchy and navigation before visual design.'
    },
    {
      title: 'Prototype',
      description: 'I explored page layouts and navigation patterns in Figma, connecting the key sections into a coherent browsing experience and reviewing how the content flowed between pages.'
    },
    {
      title: 'High-Fidelity Design',
      description: 'I refined the visual direction, typography, spacing, and responsive layouts, then translated the approved interface into WordPress using Elementor and Astra.'
    }
  ],
  results: [
    {
      title: 'Clearer positioning',
      description: 'A more structured presentation of the company’s services and capabilities.'
    },
    {
      title: 'Consistent experience',
      description: 'A unified visual language across the website’s key pages.'
    },
    {
      title: 'Responsive website',
      description: 'A live WordPress experience designed to work across desktop and mobile screens.'
    }
  ]
},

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
    liveUrl: 'https://loredigital.in/'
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
    
caseStudy: {
  problem: {
    title: 'Field sales operations spread across too many tasks',
    paragraphs: [
      'Sales teams need to manage customers, products, orders, inventory, payments, and daily routes while working on the move.',
      'When these activities are difficult to access or disconnected, routine sales operations become harder to manage and track.'
    ]
  },
  challenge: {
    title: 'Making complex operations feel simple',
    paragraphs: [
      'The product needed to support two different user groups: company administrators and field salespeople. Each group had different responsibilities and workflows.',
      'The challenge was to organise a large feature set into an interface that remained practical, consistent, and easy to navigate.'
    ]
  },
  process: [
    {
      title: 'Wireframe',
      description: 'I mapped the company and salesperson journeys, identifying the key tasks, navigation structure, and information each role needed to access.'
    },
    {
      title: 'Prototype',
      description: 'I connected the main workflows across dashboards, customer management, route assignments, product discovery, billing, and payments to review how users would move through the product.'
    },
    {
      title: 'High-Fidelity Design',
      description: 'I designed the mobile interface across 40+ screens, using reusable components, consistent patterns, bottom sheets, and clear interface states to support everyday field operations.'
    }
  ],
  results: [
    {
      title: 'Connected workflows',
      description: 'Company and salesperson activities organised within one product experience.'
    },
    {
      title: 'Consistent interface',
      description: 'Reusable components and patterns across 40+ mobile screens.'
    },
    {
      title: 'Clearer operations',
      description: 'Structured access to customer, inventory, order, payment, and sales information.'
    }
  ]
},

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
    slug: 'adlore-academy',
    title: 'Adlore Academy',
    tags: ['UI/UX Design', 'Website Design', 'WordPress'],
    image: assetPath('/images/adlore-academy-cover.jpg'),
    year: '2026',
    client: 'Adlore Academy',
    overview:
      'A digital presence for a career-focused academy in Kannur, built to showcase its industry-oriented training programs and help aspiring professionals explore career opportunities in digital marketing, graphic design, and web design & development.',
    extended:
      'I worked on the UI/UX design in Figma and WordPress development of the website. The goal was to translate the academy’s educational offerings into a clear, professional digital experience while communicating its practical, industry-aligned approach to learning. The design focused on structured content, intuitive navigation, program presentation, and responsive layouts to make information accessible across devices.',
    
caseStudy: {
  problem: {
    title: 'Helping learners find the right path forward',
    paragraphs: [
      'A career-focused academy needs to communicate what it teaches, who its programs are for, and how learners can take the next step.',
      'The website needed to present different training areas without overwhelming visitors with information.'
    ]
  },
  challenge: {
    title: 'Turning multiple courses into one clear experience',
    paragraphs: [
      'The main challenge was to organise information about digital marketing, graphic design, and web design and development into a structure that was easy to explore.',
      'The experience also needed to communicate a professional, industry-oriented approach while remaining accessible on mobile devices.'
    ]
  },
  process: [
    {
      title: 'Wireframe',
      description: 'I structured the website around the academy, its training programs, and the information prospective learners would need before enquiring.'
    },
    {
      title: 'Prototype',
      description: 'I explored the page layouts and navigation in Figma, arranging course information and supporting content into a straightforward browsing journey.'
    },
    {
      title: 'High-Fidelity Design',
      description: 'I refined the interface with a consistent visual system, clear typography, and responsive layouts, then developed the website using WordPress and Elementor.'
    }
  ],
  results: [
    {
      title: 'Structured programs',
      description: 'Training areas presented through a clearer and more organised content hierarchy.'
    },
    {
      title: 'Easy navigation',
      description: 'A more straightforward way for prospective learners to explore the academy.'
    },
    {
      title: 'Responsive presence',
      description: 'A live website designed for access across desktop and mobile devices.'
    }
  ]
},

      services: [
      'UI UX Design',
      'Website Design',
      'Information Architecture',
      'WordPress Development',
      'Elementor',
      'Responsive Design'
    ],
    gallery: [
      assetPath('/images/adlore-academy-cover.jpg'),
      assetPath('/images/adlore-academy-1.jpg'),
      assetPath('/images/adlore-academy-2.jpg')
    ],
    liveUrl: 'https://demo.adlore.in/'
  },
  {
    id: 4,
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
    
caseStudy: {
  problem: {
    title: 'Making Ayurvedic products easier to discover online',
    paragraphs: [
      'An online healthcare store needs to help customers browse products, understand what is available, and move through the shopping journey with confidence.',
      'The website needed a clearer way to present product categories and individual products without making browsing feel complicated.'
    ]
  },
  challenge: {
    title: 'Balancing product discovery with a simple shopping journey',
    paragraphs: [
      'The challenge was to organise a range of products into an intuitive e-commerce structure while keeping the interface visually consistent.',
      'The experience also needed to work smoothly across screen sizes and support the essential stages of online shopping.'
    ]
  },
  process: [
    {
      title: 'Wireframe',
      description: 'I organised the shopping experience around product categories, product discovery, product information, and the key steps customers take while browsing.'
    },
    {
      title: 'Prototype',
      description: 'I explored the page structure and navigation in Figma, connecting category browsing and product presentation into a more coherent shopping journey.'
    },
    {
      title: 'High-Fidelity Design',
      description: 'I refined the product layouts, visual hierarchy, typography, and responsive interface before implementing the website with WordPress, WooCommerce, and Elementor.'
    }
  ],
  results: [
    {
      title: 'Better discovery',
      description: 'Products and categories organised for easier browsing.'
    },
    {
      title: 'Clear presentation',
      description: 'A more consistent layout for product information and shopping content.'
    },
    {
      title: 'E-commerce ready',
      description: 'A responsive WooCommerce website supporting the online shopping experience.'
    }
  ]
},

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
    liveUrl: 'https://pharmaconremedies.com/'
  },
  {
    id: 5,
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
    
caseStudy: {
  problem: {
    title: 'Ordering food should not feel like a complicated task',
    paragraphs: [
      'Customers need to discover food, choose a branch, decide between pickup and delivery, and complete an order without unnecessary friction.',
      'The app needed to make these decisions feel connected rather than like separate steps.'
    ]
  },
  challenge: {
    title: 'Making every step of ordering feel natural',
    paragraphs: [
      'The challenge was to create a clear mobile journey across branch selection, menu browsing, product details, cart management, and checkout.',
      'The interface also needed to communicate important information through consistent patterns and useful feedback states.'
    ]
  },
  process: [
    {
      title: 'Wireframe',
      description: 'I mapped the customer journey from choosing a branch to completing an order, defining the screen structure and essential actions at each stage.'
    },
    {
      title: 'Prototype',
      description: 'I connected branch selection, menu discovery, product details, cart, and checkout into a navigable flow to review the ordering experience.'
    },
    {
      title: 'High-Fidelity Design',
      description: 'I designed 25+ mobile screens with consistent visual patterns, clear product presentation, and considered empty and error states throughout the experience.'
    }
  ],
  results: [
    {
      title: 'Connected ordering',
      description: 'A structured journey from branch selection through checkout.'
    },
    {
      title: 'Clearer choices',
      description: 'Menu items, product details, and ordering options presented in a consistent way.'
    },
    {
      title: 'Consistent screens',
      description: 'A unified interface across 25+ mobile app screens and interaction states.'
    }
  ]
},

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
    id: 6,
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
    
caseStudy: {
  problem: {
    title: 'Letting the products take centre stage',
    paragraphs: [
      'A fashion e-commerce website needs to showcase products in a way that feels visually appealing while making browsing and shopping straightforward.',
      'The website needed a consistent structure that allowed customers to explore collections and understand product options without distraction.'
    ]
  },
  challenge: {
    title: 'Creating a visual shopping experience without the clutter',
    paragraphs: [
      'The challenge was to balance product-focused visuals with practical shopping information and intuitive navigation.',
      'The design also needed to remain consistent across desktop and mobile while supporting the functionality of a WooCommerce store.'
    ]
  },
  process: [
    {
      title: 'Wireframe',
      description: 'I organised the website structure around product discovery, collection browsing, product information, and the main shopping actions.'
    },
    {
      title: 'Prototype',
      description: 'I explored page layouts and browsing patterns in Figma, focusing on how customers would move between collections and individual products.'
    },
    {
      title: 'High-Fidelity Design',
      description: 'I refined the visual presentation, product layouts, typography, and responsive behaviour, then implemented the website using WordPress, Elementor, and WooCommerce.'
    }
  ],
  results: [
    {
      title: 'Product-led design',
      description: 'A visual experience that gives products more space and attention.'
    },
    {
      title: 'Simpler browsing',
      description: 'A clearer structure for exploring collections and product information.'
    },
    {
      title: 'Responsive shopping',
      description: 'A WooCommerce website designed to support shopping across devices.'
    }
  ]
},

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
    liveUrl: 'https://sareeframes.com/'
  },
  {
    id: 7,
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
    
caseStudy: {
  problem: {
    title: 'Making essential clinic information easier to find',
    paragraphs: [
      'People visiting a healthcare website often need to find practical information quickly, from clinic details to available services and other essential content.',
      'The website needed to make this information accessible without requiring visitors to navigate through confusing or crowded pages.'
    ]
  },
  challenge: {
    title: 'Designing for clarity in a healthcare context',
    paragraphs: [
      'The challenge was to create a professional and approachable experience while keeping important information easy to locate.',
      'The content structure and interface also needed to remain consistent and readable across desktop and mobile devices.'
    ]
  },
  process: [
    {
      title: 'Wireframe',
      description: 'I organised the website content around essential clinic information, services, and the key details visitors would need to access.'
    },
    {
      title: 'Prototype',
      description: 'I explored the page structure and navigation in Figma, focusing on clear information hierarchy and straightforward movement between sections.'
    },
    {
      title: 'High-Fidelity Design',
      description: 'I refined the interface with readable typography, consistent layouts, and responsive behaviour before implementing the website using WordPress.'
    }
  ],
  results: [
    {
      title: 'Accessible information',
      description: 'Essential clinic content arranged in a clearer structure.'
    },
    {
      title: 'Patient-focused layout',
      description: 'A straightforward browsing experience for visitors seeking clinic information.'
    },
    {
      title: 'Responsive website',
      description: 'A consistent digital experience across desktop and mobile screens.'
    }
  ]
},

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
    liveUrl: 'https://drdamodaranseyehospital.com/'
  }
];

// 3D CYLINDER / SLIDESHOW IMAGES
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

// ABOUT PAGE IMAGES
export const aboutImages = {
  portrait: assetPath('/images/about-portrait-1.jpg'),
  fullwidth: assetPath('/images/about-portrait-2.jpg')
};

// EXPERIENCE & SERVICES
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
