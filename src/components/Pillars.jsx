import React from 'react';
import './Pillars.css';

const Pillars = () => {
  const pillars = [
    {
      title: "Data-Driven Strategy",
      description: "Rooted in analytics. Every move we make is backed by market intelligence and consumer behavior data.",
      icon: "1" // Minimalistic numbers instead of heavy icons
    },
    {
      title: "High-Converting Campaigns",
      description: "Precision targeting meets compelling creative. We don't just buy ads; we buy customers profitably.",
      icon: "2"
    },
    {
      title: "Premium Brand Identity",
      description: "Aesthetic mastery that positions you not just as an option, but as the only logical choice.",
      icon: "3"
    }
  ];

  return (
    <section className="pillars">
      <div className="container">
        <div className="pillars-grid">
          {pillars.map((pillar, index) => (
            <div key={index} className="pillar-item">
              <div className="pillar-icon-wrapper">
                <span className="pillar-icon">{pillar.icon}</span>
                <div className="pillar-line"></div>
              </div>
              <div className="pillar-content">
                <h3 className="pillar-title">{pillar.title}</h3>
                <p className="pillar-description">{pillar.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pillars;
