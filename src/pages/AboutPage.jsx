
import React from 'react';
import { motion } from 'framer-motion';
import { Download } from 'lucide-react';
import HeroTitleLiquid from '../components/HeroTitleLiquid';
import TextRing3D from '../components/TextRing3D';
import Footer from '../components/Footer';
import { ViewportImage, ViewportBackground } from '../components/ViewportDistortion';
import { experienceData, servicesList, industriesList, aboutImages } from '../data/projects';

export default function AboutPage({ onNavigate }) {
  return (
    <div className="about-page">
      {/* 1. Hero Section */}
      <section className="hero-section">
        <div className="hero-content-wrap">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.12, 0.23, 0.5, 1] }}
          >
            <HeroTitleLiquid />
          </motion.div>

          <div className="hero-grid">
            <motion.div
              className="hero-column left"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.12, 0.23, 0.5, 1], delay: 0.15 }}
            >
              <p className="hero-text">
                Product Designer & <span className="highlight">UI UX Designer</span>,
                based in <span className="highlight">Kerala, India</span>.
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

      {/* 2. Bio and Images */}
      <section className="about-media-section">
        <div className="about-top-row">

          <motion.div
            className="about-bio-card"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7, ease: [0.12, 0.23, 0.5, 1] }}
          >
            <ViewportBackground color="#111111" radius={12} />

            <div>
              <h2 className="about-title">A little about me</h2>

              <div className="about-bio-text">
                <p>
                  I'm Ajinas, a Product Designer and UI UX Designer with
                  3 years of experience shaping digital experiences across
                  mobile apps, websites, and complex product workflows.
                  I enjoy getting into the details to understand how
                  people think, figuring out where things get complicated,
                  and designing experiences that feel simple without
                  sacrificing functionality.
                </p>

                <p>
                  Beyond design, I also build websites with WordPress,
                  bringing ideas from Figma to live experiences. I'm
                  exploring AI-powered tools to research, experiment,
                  brainstorm, and prototype faster. Curious by default,
                  detail-oriented by choice, and always looking for a
                  better way to design.
                </p>
              </div>
            </div>

            <a
              href={`${import.meta.env.BASE_URL}Ajinas-AP-Resume.pdf`}
              download
              className="cv-download-btn"
            >
              <Download size={14} /> Download my CV
            </a>
          </motion.div>

          {/* Portrait Image */}
          <motion.div
            className="about-portrait-card"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7, ease: [0.12, 0.23, 0.5, 1] }}
          >
            <ViewportImage
              src={aboutImages.portrait}
              alt="Ajinas portrait"
              radius={12}
              fit="cover"
              className="about-portrait-img-wrap"
            />
          </motion.div>
        </div>

        {/* Full-width Image */}
        <motion.div
          className="about-fullwidth-image-wrap"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.7, ease: [0.12, 0.23, 0.5, 1] }}
        >
          <ViewportImage
            src={aboutImages.fullwidth}
            alt="Design workspace"
            radius={12}
            fit="cover"
            className="about-fullwidth-img-wrap"
          />
        </motion.div>
      </section>

      {/* 3. Experience, Services and Industries */}
      <section className="about-section" id="experience">
        <div className="about-card">
          <ViewportBackground color="#111111" radius={12} />

          <div className="about-grid">

            {/* Experience */}
            <motion.div
              className="about-left-col"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.7, ease: [0.12, 0.23, 0.5, 1] }}
            >
              <h2 className="about-title">Experience</h2>

              <div className="about-experience-table">
                {experienceData.map((item, idx) => (
                  <div key={idx} className="about-exp-row">
                    <div className="about-exp-role">
                      <strong>{item.role}</strong> at {item.company}
                    </div>
                    <div className="about-exp-period">
                      {item.period}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Services and Industries */}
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

          {/* Design Process Text Ring */}
          <div className="clients-3d-wrap">
            <TextRing3D
              texts={[
                'THINK',
                'RESEARCH',
                'EXPLORE',
                'DESIGN',
                'PROTOTYPE',
                'TEST',
                'ITERATE',
                'SIMPLIFY',
                'CREATE',
                'REFINE'
              ]}
              tilt={15}
              depthTilt={-2}
              rotations={1.2}
            />
          </div>
        </div>
      </section>

      <Footer onNavigate={onNavigate} />
    </div>
  );
}
