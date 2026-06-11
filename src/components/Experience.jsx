import React from 'react';
import './Experience.css';

const Experience = () => {
  return (
    <section className="experience">
      <div className="experience-image-wrapper">
        <img 
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop" 
          alt="Marketing Agency Workspace" 
          className="experience-img"
        />
        <div className="experience-overlay"></div>
      </div>
      <div className="experience-content container">
        <h2 className="experience-text">
          A space designed for scaling your brand and dominating the market.
        </h2>
      </div>
    </section>
  );
};

export default Experience;
