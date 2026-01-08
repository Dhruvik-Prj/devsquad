import React from 'react';
import { workProcess } from '../mock';

const Process = () => {
  return (
    <section className="section-container process-section">
      <div className="section-header">
        <h2 className="section-title">How We Work</h2>
        <p className="section-subtitle">
          A proven process that delivers results from concept to deployment
        </p>
      </div>
      
      <div className="process-timeline">
        {workProcess.map((phase, index) => (
          <div key={phase.step} className="process-step">
            <div className="process-number">{phase.step}</div>
            <div className="process-content">
              <h3 className="process-title">{phase.title}</h3>
              <p className="process-description">{phase.description}</p>
            </div>
            {index < workProcess.length - 1 && (
              <div className="process-connector"></div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Process;