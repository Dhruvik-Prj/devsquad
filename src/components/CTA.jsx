import React from 'react';
import { ArrowRight } from 'lucide-react';

const CTA = () => {
  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="cta-section">
      <div className="cta-content">
        <h2 className="cta-headline">
          Have an idea? Let's build it together.
        </h2>
        <p className="cta-subtext">
          From concept to launch, we'll help you bring your vision to life with clean code and scalable architecture.
        </p>
        <button className="btn-primary btn-large" onClick={scrollToContact}>
          Get Free Consultation
          <ArrowRight size={24} />
        </button>
      </div>
    </section>
  );
};

export default CTA;