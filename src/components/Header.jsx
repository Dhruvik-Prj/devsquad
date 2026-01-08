import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { companyInfo } from '../mock';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className={`dark-header ${scrolled ? 'scrolled' : ''}`}>
      <div className="header-logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
        <span className="logo-text">{companyInfo.name}</span>
      </div>
      
      <nav className="dark-nav desktop-nav">
        <button onClick={() => scrollToSection('services')} className="dark-nav-link">Services</button>
        <button onClick={() => scrollToSection('process')} className="dark-nav-link">Process</button>
        <button onClick={() => scrollToSection('tech-stack')} className="dark-nav-link">Tech Stack</button>
        <button onClick={() => scrollToSection('contact')} className="btn-primary-small">Get Started</button>
      </nav>
      
      <button className="mobile-menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>
      
      {mobileMenuOpen && (
        <div className="mobile-menu">
          <button onClick={() => scrollToSection('services')} className="mobile-nav-link">Services</button>
          <button onClick={() => scrollToSection('process')} className="mobile-nav-link">Process</button>
          <button onClick={() => scrollToSection('tech-stack')} className="mobile-nav-link">Tech Stack</button>
          <button onClick={() => scrollToSection('contact')} className="btn-primary">Get Started</button>
        </div>
      )}
    </header>
  );
};

export default Header;