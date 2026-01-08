import React from 'react';
import { Smartphone, Globe, Database, Cloud } from 'lucide-react';
import { services } from '../mock';

const iconMap = {
  Smartphone: Smartphone,
  Globe: Globe,
  Database: Database,
  Cloud: Cloud
};

const Services = () => {
  return (
    <section id="services" className="section-container">
      <div className="section-header">
        <h2 className="section-title">What We Do</h2>
        <p className="section-subtitle">
          End-to-end development services for modern digital products
        </p>
      </div>
      
      <div className="services-grid">
        {services.map((service) => {
          const IconComponent = iconMap[service.icon];
          return (
            <div key={service.id} className="service-card">
              <div className="service-icon">
                <IconComponent size={32} />
              </div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
              <div className="service-tech">
                {service.technologies.map((tech, index) => (
                  <span key={index} className="tech-badge">{tech}</span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Services;