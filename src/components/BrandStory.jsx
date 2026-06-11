import React from 'react';
import './BrandStory.css';

const BrandStory = () => {
  return (
    <section id="story" className="brand-story">
      <div className="container">
        <div className="story-content">
          <div className="story-text">
            <span className="gold-text uppercase-label">The Genesis</span>
            <h2 className="section-title">Built for the Bold.</h2>
            <p className="story-paragraph">
              Marketingx wasn't founded to run standard campaigns. We were built to disrupt markets. 
              Our passion lies in decoding consumer psychology and leveraging data to architect 
              growth strategies that leave competitors obsolete. 
            </p>
            <p className="story-paragraph">
              Every brand has a story, but we make sure yours is the only one they hear.
            </p>
          </div>
          <div className="story-image-placeholder">
            {/* Using a placeholder from Unsplash that fits the marketing/workspace vibe */}
            <img 
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop" 
              alt="Marketing Strategy Session" 
              className="story-img"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrandStory;
