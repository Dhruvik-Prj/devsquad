import React from 'react';
import { ArrowRight } from 'lucide-react';
import Spline from '@splinetool/react-spline';
import { companyInfo } from '../mock';

const Hero = () => {
  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToServices = () => {
    const servicesSection = document.getElementById('services');
    if (servicesSection) {
      servicesSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero-section">
      <div className="hero-content">
        <div className="hero-left">
          <h1 className="hero-headline">
            We Build Mobile Apps, Web Apps & Scalable Systems
          </h1>
          <p className="hero-subheading">
            {companyInfo.description}
          </p>
          <div className="hero-cta-group">
            <button className="btn-primary" onClick={scrollToContact}>
              Start a Project
              <ArrowRight size={20} />
            </button>
            <button className="btn-secondary" onClick={scrollToServices}>
              View Our Services
            </button>
          </div>
          <div className="hero-trust-badge">
            <div className="trust-stat">
              <span className="trust-number">4</span>
              <span className="trust-label">Expert Developers</span>
            </div>
            <div className="trust-divider"></div>
            <div className="trust-stat">
              <span className="trust-number">100%</span>
              <span className="trust-label">Direct Communication</span>
            </div>
          </div>
        </div>
        
        <div className="hero-right">
          <div className="spline-container">
            <Spline scene="https://prod.spline.design/NbVmy6DPLhY-5Lvg/scene.splinecode" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;