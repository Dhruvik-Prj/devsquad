import React from 'react';
import { Check } from 'lucide-react';
import { whyChooseUs } from '../mock';

const WhyUs = () => {
  return (
    <section className="section-container why-us-section">
      <div className="section-header">
        <h2 className="section-title">Why Choose DevSquad</h2>
        <p className="section-subtitle">
          Small team, big impact. Direct access to developers who care about your success.
        </p>
      </div>
      
      <div className="why-us-grid">
        {whyChooseUs.map((reason) => (
          <div key={reason.id} className="why-us-card">
            <div className="why-us-icon">
              <Check size={24} />
            </div>
            <div className="why-us-content">
              <h3 className="why-us-title">{reason.title}</h3>
              <p className="why-us-description">{reason.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WhyUs;