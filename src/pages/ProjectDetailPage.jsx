
import React, { useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import ProjectCard from '../components/ProjectCard';
import Footer from '../components/Footer';
import { ViewportImage } from '../components/ViewportDistortion';
import { projects } from '../data/projects';

const caseStudies = {
  lored: {
    product: 'Corporate website',
    role: 'UI/UX Designer & WordPress Developer — website design and implementation',
    responsibilities: 'Website structure, Information architecture, UI design, Responsive design, WordPress development',
    problem: {
      title: 'The company needed a clearer way to present what it does',
      paragraphs: [
        "A company's website needs to do more than list its services. Visitors should be able to understand its capabilities, find relevant information, and know what to do next.",
        "The challenge was to bring the company's services and brand direction into one coherent website experience without making the content feel overwhelming."
      ]
    },
    challenge: {
      title: 'Making a broad range of services feel simple to explore',
      paragraphs: [
        'The content needed a clear hierarchy so visitors could scan the offering, understand the business, and move naturally between sections.',
        'The design also needed to translate cleanly from Figma into a responsive WordPress website, keeping the visual experience consistent across screen sizes.'
      ]
    },
    results: [
      {
        title: 'Clearer structure',
        description: 'Services and company information organised into a more understandable website hierarchy.'
      },
      {
        title: 'Consistent experience',
        description: 'A unified visual language across the website pages and sections.'
      },
      {
        title: 'Responsive website',
        description: 'A WordPress implementation designed to work across desktop, tablet, and mobile.'
      }
    ]
  },

  vansale: {
    product: 'Field-sales management mobile app',
    role: 'Product Designer — end-to-end mobile app design',
    responsibilities: 'User flows, Information architecture, Wireframing, UI design, Prototyping, Design system contribution',
    problem: {
      title: 'Field-sales operations were spread across too many tasks',
      paragraphs: [
        'Sales teams need to manage customers, routes, products, orders, payments, and daily reports while working on the move. When these tasks feel disconnected, everyday operations become harder to manage.',
        'The product needed to bring these activities into one mobile experience for both company administrators and field salespeople.'
      ]
    },
    challenge: {
      title: 'Making a feature-heavy business tool feel straightforward',
      paragraphs: [
        'The app covered several operational workflows, each with its own information and actions. The challenge was to keep these workflows easy to understand without hiding important functionality.',
        'The experience also needed to support two different user roles — company and salesperson — while maintaining consistent navigation and interface patterns.'
      ]
    },
    results: [
      {
        title: 'Connected workflows',
        description: 'Core sales and distribution tasks brought together in one mobile product.'
      },
      {
        title: 'Two user roles',
        description: 'Dedicated company and salesperson experiences designed around their respective tasks.'
      },
      {
        title: 'Reusable patterns',
        description: 'Consistent components and interaction patterns across 40+ screens.'
      }
    ]
  },

  'adlore-academy': {
    product: 'Education and training website',
    role: 'UI/UX Designer & WordPress Developer — website design and implementation',
    responsibilities: 'Content structure, Information architecture, UI design, Program presentation, Responsive design, WordPress development',
    problem: {
      title: 'Prospective learners needed a clear picture of their options',
      paragraphs: [
        'An academy website has to communicate what learners can study, what the academy offers, and how they can take the next step.',
        'The website needed to present multiple training areas in a clear way while communicating the academy’s practical, career-focused approach.'
      ]
    },
    challenge: {
      title: 'Turning different courses into one coherent experience',
      paragraphs: [
        'Digital marketing, graphic design, and web design and development each need their own context. The information had to be organised without making the website feel like a collection of disconnected course pages.',
        'The design also needed to make important information easy to find on smaller screens.'
      ]
    },
    results: [
      {
        title: 'Clear course discovery',
        description: 'Training programs presented in a more structured and accessible way.'
      },
      {
        title: 'Stronger hierarchy',
        description: 'Academy information organised to help visitors understand the offering.'
      },
      {
        title: 'Responsive experience',
        description: 'A consistent website experience across desktop and mobile devices.'
      }
    ]
  },

  pharmacon: {
    product: 'Ayurvedic healthcare e-commerce website',
    role: 'UI/UX Designer & WordPress Developer — e-commerce design and implementation',
    responsibilities: 'E-commerce structure, Product discovery, Category navigation, UI design, Responsive design, WooCommerce development',
    problem: {
      title: 'Finding the right product needed to feel more straightforward',
      paragraphs: [
        'An online healthcare store needs to help visitors browse products, understand categories, and move through the shopping journey without unnecessary friction.',
        'The website needed to present its Ayurvedic product range in an organised way while making the overall shopping experience easy to follow.'
      ]
    },
    challenge: {
      title: 'Balancing product information with a simple shopping journey',
      paragraphs: [
        'Product presentation, category navigation, and supporting information all needed to work together. Too much visual or content complexity could make browsing harder.',
        'The interface also needed to remain consistent when translated into a working WooCommerce website.'
      ]
    },
    results: [
      {
        title: 'Organised browsing',
        description: 'Product categories and shopping content arranged into a clearer structure.'
      },
      {
        title: 'Product-focused design',
        description: 'A more consistent presentation of products and supporting information.'
      },
      {
        title: 'Responsive shopping',
        description: 'An e-commerce experience adapted for desktop and mobile screens.'
      }
    ]
  },

  chikeys: {
    product: 'Food-ordering mobile app',
    role: 'Product Designer — end-to-end mobile app design',
    responsibilities: 'User flows, Information architecture, Wireframing, UI design, Prototyping, Interaction design',
    problem: {
      title: 'Ordering food should take fewer decisions, not more',
      paragraphs: [
        'Customers need to find the right branch, explore the menu, choose their items, and place an order without getting lost between steps.',
        'The app needed to make the ordering journey clear from the first decision through to checkout.'
      ]
    },
    challenge: {
      title: 'Keeping the ordering journey clear from branch to checkout',
      paragraphs: [
        'Branch selection, menu discovery, product details, cart management, and checkout each introduce different decisions. These steps needed to feel connected rather than like separate parts of the app.',
        'The interface also needed to account for empty and error states so users could understand what was happening when a flow did not go as expected.'
      ]
    },
    results: [
      {
        title: 'Clearer ordering flow',
        description: 'A connected journey from choosing a branch to completing an order.'
      },
      {
        title: 'Consistent experience',
        description: 'Reusable interface patterns across the main ordering screens.'
      },
      {
        title: 'Thoughtful states',
        description: 'Empty and error states considered alongside the primary user journey.'
      }
    ]
  },

  'saree-frames': {
    product: 'Fashion e-commerce website',
    role: 'UI/UX Designer & WordPress Developer — e-commerce design and implementation',
    responsibilities: 'E-commerce structure, Product presentation, Navigation, UI design, Responsive design, WooCommerce development',
    problem: {
      title: 'The products needed room to speak for themselves',
      paragraphs: [
        'A fashion e-commerce website depends heavily on how products are presented. Visitors should be able to browse collections, understand the available products, and move naturally towards a purchase.',
        'The website needed a clean visual experience that supported the products rather than competing with them.'
      ]
    },
    challenge: {
      title: 'Creating a visual storefront without complicating shopping',
      paragraphs: [
        'The design needed to balance product imagery, category navigation, and useful shopping information while keeping the interface consistent.',
        'The experience also needed to translate into a responsive WooCommerce website without losing its visual clarity on smaller screens.'
      ]
    },
    results: [
      {
        title: 'Product-led presentation',
        description: 'A storefront designed to give product imagery and details clear priority.'
      },
      {
        title: 'Simpler navigation',
        description: 'Shopping content and categories organised for easier browsing.'
      },
      {
        title: 'Responsive storefront',
        description: 'A consistent e-commerce layout across desktop and mobile screens.'
      }
    ]
  },

  'dr-damodharans-eye-care': {
    product: 'Healthcare clinic website',
    role: 'UI/UX Designer & WordPress Developer — website design and implementation',
    responsibilities: 'Information architecture, Patient-focused navigation, UI design, Responsive design, WordPress development, SEO structure',
    problem: {
      title: 'Essential clinic information needed to be easier to find',
      paragraphs: [
        'Visitors to a healthcare website often arrive looking for practical information. They need to understand the clinic, find relevant details, and know how to take the next step.',
        'The website needed to make essential clinic information accessible through a clear and patient-friendly structure.'
      ]
    },
    challenge: {
      title: 'Making a healthcare website clear, accessible, and consistent',
      paragraphs: [
        'Healthcare content can quickly become difficult to scan when information is not organised well. The challenge was to establish a useful hierarchy without making the experience feel crowded.',
        'The design also needed to maintain readability and consistency across desktop and mobile layouts.'
      ]
    },
    results: [
      {
        title: 'Accessible information',
        description: 'Important clinic content organised for easier discovery.'
      },
      {
        title: 'Patient-focused structure',
        description: 'Navigation and page hierarchy designed around visitor needs.'
      },
      {
        title: 'Consistent presentation',
        description: 'A responsive website experience across desktop and mobile devices.'
      }
    ]
  }
};

const defaultCaseStudy = {
  product: 'Digital product',
  role: 'UI/UX Designer — design and implementation',
  responsibilities: 'Information architecture, UI design, Responsive design',
  problem: {
    title: 'The experience needed a clearer structure',
    paragraphs: [
      'The project focused on making its key information and tasks easier to understand and navigate.'
    ]
  },
  challenge: {
    title: 'Creating clarity without adding complexity',
    paragraphs: [
      'The design needed to balance content, usability, and consistency across screen sizes.'
    ]
  },
  results: [
    {
      title: 'Clearer structure',
      description: 'A more organised presentation of key information.'
    },
    {
      title: 'Consistent design',
      description: 'Reusable visual patterns across the experience.'
    },
    {
      title: 'Responsive layouts',
      description: 'Layouts adapted for different screen sizes.'
    }
  ]
};

const processContent = {
  lored: [
    {
      title: 'Research',
      description: 'Reviewing the company’s services, existing content, and project requirements to understand what visitors need to find and what the website needs to communicate.'
    },
    {
      title: 'Wireframes',
      description: 'Organising the website content, defining page hierarchy, and mapping the sections visitors need to understand the business.'
    },
    {
      title: 'Prototype',
      description: 'Refining page layouts, content flow, and reusable interface patterns to establish how visitors move through the website.'
    },
    {
      title: 'High fidelity UI',
      description: 'Developing the visual direction in Figma, refining typography, spacing, layout, and responsive interface patterns before translating the approved designs into WordPress.'
    }
  ],

  vansale: [
    {
      title: 'Research',
      description: 'Understanding the operational needs of company administrators and field salespeople, along with the tasks they need to manage while working on the move.'
    },
    {
      title: 'Wireframes',
      description: 'Mapping company and salesperson journeys, organising operational features, and defining the screen structure for each workflow.'
    },
    {
      title: 'Prototype',
      description: 'Connecting key flows and refining navigation, task sequences, forms, bottom sheets, and reusable interaction patterns.'
    },
    {
      title: 'High fidelity UI',
      description: 'Designing 40+ mobile screens covering dashboards, customers, routes, products, inventory, billing, payments, expenses, and reports.'
    }
  ],

  'adlore-academy': [
    {
      title: 'Research',
      description: 'Reviewing the academy’s training areas, audience needs, and information requirements to understand how prospective learners would explore its programs.'
    },
    {
      title: 'Wireframes',
      description: 'Organising academy information and training programs into a clear page hierarchy, defining layouts for courses and supporting content.'
    },
    {
      title: 'Prototype',
      description: 'Refining page flow and content presentation to make the different training areas feel connected and easy to explore.'
    },
    {
      title: 'High fidelity UI',
      description: 'Developing a consistent visual direction for the academy website and implementing the designs using WordPress and Elementor, with responsive layouts across screen sizes.'
    }
  ],

  pharmacon: [
    {
      title: 'Research',
      description: 'Reviewing the product range, shopping requirements, and category structure to understand how visitors would browse and discover products.'
    },
    {
      title: 'Wireframes',
      description: 'Organising product categories and defining how visitors move between browsing and product discovery.'
    },
    {
      title: 'Prototype',
      description: 'Refining page layouts, product presentation, and navigation to create a straightforward shopping journey.'
    },
    {
      title: 'High fidelity UI',
      description: 'Developing the visual interface with attention to hierarchy, readability, and product presentation, then implementing it using WordPress, WooCommerce, and Elementor.'
    }
  ],

  chikeys: [
    {
      title: 'Research',
      description: 'Understanding the ordering journey and the decisions customers need to make, from selecting a branch to completing checkout.'
    },
    {
      title: 'Wireframes',
      description: 'Mapping the ordering journey from branch selection and menu browsing to cart and checkout.'
    },
    {
      title: 'Prototype',
      description: 'Connecting the key screens and refining the navigation and interactions between ordering steps.'
    },
    {
      title: 'High fidelity UI',
      description: 'Designing 25+ mobile screens covering branch selection, menu browsing, product details, cart, checkout, and system states.'
    }
  ],

  'saree-frames': [
    {
      title: 'Research',
      description: 'Reviewing the product range, shopping requirements, and visual content to understand how the storefront should support product discovery.'
    },
    {
      title: 'Wireframes',
      description: 'Organising the shopping experience, product categories, and navigation to support product discovery.'
    },
    {
      title: 'Prototype',
      description: 'Refining page layouts and product presentation, balancing product imagery, category navigation, and useful shopping information.'
    },
    {
      title: 'High fidelity UI',
      description: 'Developing a product-focused visual direction with clear hierarchy and spacing, then building the responsive website using WordPress, Elementor, and WooCommerce.'
    }
  ],

  'dr-damodharans-eye-care': [
    {
      title: 'Research',
      description: 'Reviewing the clinic’s information and the practical details visitors need to access, with a focus on clarity and patient-friendly communication.'
    },
    {
      title: 'Wireframes',
      description: 'Organising clinic information and defining a navigation structure around the needs of website visitors.'
    },
    {
      title: 'Prototype',
      description: 'Refining page layouts and content flow with attention to readability, content hierarchy, and patient-friendly navigation.'
    },
    {
      title: 'High fidelity UI',
      description: 'Developing the visual interface and implementing the website in WordPress with responsive layouts and an organised SEO-friendly structure.'
    }
  ]
};

// Each timeline item becomes active when it reaches the central
// activation area of the viewport.
function TimelineItem({ stage, index, activeStage, setActiveStage }) {
  const itemRef = React.useRef(null);

  const isInActivationArea = useInView(itemRef, {
    margin: '-44% 0px -44% 0px',
    amount: 'some'
  });

  useEffect(() => {
    if (isInActivationArea) {
      setActiveStage(index);
    }
  }, [isInActivationArea, index, setActiveStage]);

  const isActive = activeStage === index;

  return (
    <motion.div
      ref={itemRef}
      className={`case-timeline-item ${isActive ? 'is-active' : ''}`}
      animate={{
        opacity: isActive ? 1 : 0.38
      }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
    >
      <div className="case-timeline-marker" aria-hidden="true">
        <span className="case-timeline-dot" />
      </div>

      <div className="case-timeline-content">
        <span className="case-timeline-number">
          {String(index + 1).padStart(2, '0')}
        </span>

        <h2>{stage.title}</h2>

        <p>{stage.description}</p>
      </div>
    </motion.div>
  );
}

export default function ProjectDetailPage({
  project,
  onBack,
  onSelectProject,
  onNavigate
}) {
  const [activeStage, setActiveStage] = useState(0);

  if (!project) return null;

  const content = caseStudies[project.slug] || defaultCaseStudy;

  const otherProjects = projects
    .filter((item) => item.id !== project.id)
    .slice(0, 2);

  const stages =
    processContent[project.slug] ||
    [
      {
        title: 'Research',
        description: 'Reviewing the project context, requirements, and key information the experience needs to communicate.'
      },
      {
        title: 'Wireframes',
        description: 'Organising the content and defining the structure of the experience.'
      },
      {
        title: 'Prototype',
        description: 'Connecting the key screens and refining the main user journeys.'
      },
      {
        title: 'High fidelity UI',
        description: 'Developing the final interface and responsive design details.'
      }
    ];

  return (
    <div className="project-detail-page case-study-page">
      <header className="case-study-header">
        <motion.button
          onClick={onBack}
          className="read-bio-btn"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          <ArrowLeft size={14} />
          Back to Works
        </motion.button>
      </header>

      <main>
        {/* OVERVIEW */}
        <section className="case-intro-section">
          <p className="case-eyebrow">Overview</p>

          <div className="case-meta-grid">
            <div className="case-meta-item">
              <span>Product</span>
              <p>{content.product}</p>
            </div>

            <div className="case-meta-item">
              <span>Client</span>
              <p>{project.client}</p>
            </div>

            <div className="case-meta-item case-meta-role">
              <span>Role</span>
              <p>{content.role}</p>
            </div>

            <div className="case-meta-item case-meta-year">
              <span>Year</span>
              <p>{project.year}</p>
            </div>

            {!['vansale', 'chikeys'].includes(project.slug) && (
              <div className="case-meta-item case-meta-website">
                <span>Website</span>

                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="case-live-link"
                  >
                    View Website <ArrowUpRight size={14} />
                  </a>
                ) : (
                  <p>—</p>
                )}
              </div>
            )}
          </div>

         <div className="case-responsibilities">
  <span className="case-eyebrow">Responsibilities</span>
  <p>{content.responsibilities}</p>
</div>

          {project.behanceUrl && (
            <motion.a
              href={project.behanceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="case-study-btn"
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              aria-label={`View ${project.title} full case study on Behance`}
            >
              <span>View Full Case Study</span>

              <span className="case-study-arrow">
                <ArrowUpRight size={17} />
              </span>
            </motion.a>
          )}
        </section>

        {/* PROBLEM */}
        <section className="case-copy-section">
          <p className="case-eyebrow">Problem</p>

          <div className="case-copy-content">
            <h2>{content.problem.title}</h2>

            {content.problem.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </section>

        {/* CHALLENGE */}
        <section className="case-copy-section case-challenge-section">
          <p className="case-eyebrow">Challenge</p>

          <div className="case-copy-content">
            <h2>{content.challenge.title}</h2>

            {content.challenge.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </section>

        {/* VERTICAL PROCESS TIMELINE */}
        <section
          className="case-process-section"
          aria-label="Design process timeline"
        >
          <div className="case-process-inner">
            <p className="case-eyebrow">Process</p>

            <div className="case-timeline">
              {stages.map((stage, index) => (
                <TimelineItem
                  key={`${project.slug}-stage-${index}`}
                  stage={stage}
                  index={index}
                  activeStage={activeStage}
                  setActiveStage={setActiveStage}
                />
              ))}
            </div>
          </div>
        </section>

        {/* PROJECT GALLERY */}
        {project.gallery?.length > 0 && (
          <section className="case-gallery-section">
            <p className="case-eyebrow">Selected Screens</p>

            <div className="case-gallery">
              {project.gallery.map((imgSrc, index) => (
                <motion.div
                  key={`${project.slug}-image-${index}`}
                  className="case-gallery-image"
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{
                    duration: 0.7,
                    ease: [0.12, 0.23, 0.5, 1]
                  }}
                >
                  <ViewportImage
                    src={imgSrc}
                    alt={`${project.title} — selected design ${index + 1}`}
                    radius={0}
                    fit="cover"
                  />
                </motion.div>
              ))}
            </div>
          </section>
        )}

        {/* RESULTS */}
        <section className="case-results-section">
          <p className="case-eyebrow">Results</p>

          <div className="case-results-grid">
            {content.results.map((result, index) => (
              <div className="case-result-item" key={index}>
                <h3>{result.title}</h3>
                <p>{result.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* MORE PROJECTS */}
        <section className="case-more-projects">
          <h2 className="about-title">More Projects</h2>

          <div className="projects-grid">
            {otherProjects.map((item) => (
              <ProjectCard
                key={item.id}
                project={item}
                onSelect={(selected) => {
                  onSelectProject(selected);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              />
            ))}
          </div>
        </section>
      </main>

      <Footer onNavigate={onNavigate} />
    </div>
  );
}
