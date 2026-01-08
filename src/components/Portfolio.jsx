import React from 'react';
import { portfolioProjects } from '../mock';

const Portfolio = () => {
  return (
    <section className="section-container portfolio-section">
      <div className="section-header">
        <h2 className="section-title">Our Work</h2>
        <p className="section-subtitle">
          Sample projects showcasing our expertise across platforms
        </p>
      </div>
      
      <div className="portfolio-grid">
        {portfolioProjects.map((project) => (
          <div key={project.id} className="portfolio-card">
            <div className="portfolio-status">{project.status}</div>
            <div className="portfolio-type">{project.type}</div>
            <h3 className="portfolio-title">{project.title}</h3>
            <p className="portfolio-description">{project.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Portfolio;