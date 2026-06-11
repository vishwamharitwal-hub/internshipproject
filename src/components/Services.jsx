import React from 'react';
import './Services.css';

const Services = () => {
  const services = [
    {
      title: "Growth Strategy",
      description: "Data-driven roadmaps designed to scale your business predictably and profitably.",
      icon: "📈"
    },
    {
      title: "Performance Ads",
      description: "High-converting paid campaigns across Meta, Google, and TikTok that maximize ROI.",
      icon: "🎯"
    },
    {
      title: "Brand Dominance",
      description: "Crafting a premium brand identity that positions you as the unquestioned authority.",
      icon: "👑"
    },
    {
      title: "SEO Mastery",
      description: "Organic search dominance to capture high-intent traffic without paying per click.",
      icon: "🔍"
    },
    {
      title: "Conversion Optimization",
      description: "Turning your traffic into revenue through meticulous funnel testing and UX tweaks.",
      icon: "⚡"
    },
    {
      title: "Social Media Ascendancy",
      description: "Building massive, engaged communities that act as loyal brand advocates.",
      icon: "🌐"
    }
  ];

  return (
    <section id="services" className="services">
      <div className="container">
        <div className="section-header">
          <span className="gold-text uppercase-label">Our Expertise</span>
          <h2 className="section-title">The Marketingx <span className="gold-text">Arsenal</span></h2>
          <p className="section-subtitle">We deploy enterprise-grade strategies to ensure our partners dominate their respective niches.</p>
        </div>
        
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="glass-card service-card">
              <div className="service-icon">{service.icon}</div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
