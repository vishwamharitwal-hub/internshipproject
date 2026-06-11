import React from 'react';
import './CTA.css';

const CTA = () => {
  return (
    <section className="cta-section">
      <div className="container">
        <div className="cta-box">
          <h2 className="cta-heading">Stay Connected</h2>
          <p className="cta-subtext">
            Join our list for exclusive marketing insights, strategy breakdowns, and agency updates.
          </p>
          <form className="cta-form">
            <input 
              type="email" 
              placeholder="Enter your email address" 
              className="cta-input"
              required 
            />
            <button type="submit" className="cta-button">
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default CTA;
