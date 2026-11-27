import React from 'react';
import { motion } from 'framer-motion';
import HeroTitleLiquid from '../components/HeroTitleLiquid';
import ProjectCard from '../components/ProjectCard';
import TextRing3D from '../components/TextRing3D';
import Footer from '../components/Footer';
import { ViewportBackground } from '../components/ViewportDistortion';
import { projects, servicesList, industriesList } from '../data/projects';

export default function HomePage({ onSelectProject, onNavigate }) {
  // Show first 4 featured projects on home
  const featuredProjects = projects.slice(0, 4);

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content-wrap">
          {/* Giant Hero Brand Title with Interactive Water Ripple */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.12, 0.23, 0.5, 1] }}
          >
            <HeroTitleLiquid />
          </motion.div>

          {/* Dual Column Subtitle row */}
          <div className="hero-grid">
            <motion.div
              className="hero-column left"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.12, 0.23, 0.5, 1], delay: 0.15 }}
            >
              <p className="hero-text">
                <span className="highlight">UI UX Designer</span> &{' '}
                <span className="highlight">WordPress Developer</span> currently based in{' '}
                <span className="highlight">Kannur, Kerala</span>.
              </p>
            </motion.div>

            <motion.div
              className="hero-column right"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.12, 0.23, 0.5, 1], delay: 0.25 }}
            >
              <p className="hero-text">
                I design <span className="highlight">strategic</span> digital experiences
                that turn <span className="highlight">attention</span> into{' '}
                <span className="highlight">action</span>.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Work Grid */}
      <section className="work-section" id="work">
        <div className="projects-grid">
          {featuredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelect={onSelectProject}
            />
          ))}
        </div>
      </section>

      {/* About Section - Black background card with white text & 3D Text Ring */}
      <section className="about-section" id="about">
        <div className="about-card">
          <ViewportBackground color="#111111" radius={12} />
          <div className="about-grid">
            <motion.div
              className="about-left-col"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.7, ease: [0.12, 0.23, 0.5, 1] }}
            >
              <h2 className="about-title">About me</h2>
              <p className="about-lead">
                I&rsquo;m a Product Designer with 3 years of experience making digital
  experiences easier to use and harder to forget. From mapping user
  journeys and untangling complex workflows to designing interfaces
  and building websites with WordPress, I enjoy taking ideas from
  rough sketches to real products. I also experiment with AI tools
  like ChatGPT, Claude, Lovable, Replit, v0, and Bolt to research,
  brainstorm, explore ideas, and prototype faster. Good design,
  smart workflows, and fewer unnecessary clicks. That's the goal.
              </p>
            </motion.div>

            <motion.div
              className="about-columns-wrap"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.7, ease: [0.12, 0.23, 0.5, 1], delay: 0.15 }}
            >
              <div>
                <h2 className="about-title">Services</h2>
                <ul className="about-list">
                  {servicesList.map((service, idx) => (
                    <li key={idx} className="about-list-item">
                      {service}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="about-title">Industries</h2>
                <ul className="about-list">
                  {industriesList.map((industry, idx) => (
                    <li key={idx} className="about-list-item">
                      {industry}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>

          {/* 3D Interactive Text Ring */}
          <div className="clients-3d-wrap">
            <TextRing3D
              texts={['THINK', 'EXPLORE', 'DESIGN', 'BUILD', 'EXPERIMENT', 'ITERATE', 'SIMPLIFY', 'CREATE']}
              tilt={15}
              depthTilt={-2}
              rotations={1.2}
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer onNavigate={onNavigate} />
    </div>
  );
}
