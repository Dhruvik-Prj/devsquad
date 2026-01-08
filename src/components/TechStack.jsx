import React from 'react';
import { techStack } from '../mock';

const TechStack = () => {
  const categories = [...new Set(techStack.map(tech => tech.category))];

  return (
    <section className="section-container tech-stack-section">
      <div className="section-header">
        <h2 className="section-title">Our Tech Stack</h2>
        <p className="section-subtitle">
          Modern technologies that power scalable, production-ready applications
        </p>
      </div>
      
      <div className="tech-stack-container">
        {categories.map((category) => (
          <div key={category} className="tech-category">
            <h3 className="tech-category-title">{category}</h3>
            <div className="tech-items">
              {techStack
                .filter(tech => tech.category === category)
                .map((tech, index) => (
                  <div key={index} className="tech-item">
                    <span className="tech-name">{tech.name}</span>
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TechStack;