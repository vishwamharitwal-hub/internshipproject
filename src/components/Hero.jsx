import React from 'react';
import { FloatingPaths } from './ui/background-paths';
import './Hero.css';

const Hero = () => {
  return (
    <section id="hero" className="hero relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <FloatingPaths position={1} />
        <FloatingPaths position={-1} />
      </div>
      <div className="container relative z-10">

        <div className="hero-content-center">

          <div className="hero-title-container">
            {/* Floating Badges */}
            <div className="badge badge-yellow">Strategy</div>
            <div className="badge badge-orange">Proven Success</div>
            <div className="badge badge-purple">Marketing</div>

            <h1 className="hero-title">
              <span className="line line-1">TRANSFORMING</span>
              <span className="line line-2">IDEAS INTO REAL WORLD</span>
              <span className="line line-3">RESULTS</span>
            </h1>
          </div>

          <p className="hero-subtitle">
            From strategy to execution — we handle everything from SEO to paid<br />
            ads, social media, web design, and beyond.
          </p>

          <div className="hero-actions-bottom">
            <a href="https://wa.me/918955632343?text=Hi%20Marketix%2C%20I%20am%20interested%20in%20growing%20my%20business%20and%20would%20like%20to%20book%20a%20call!" target="_blank" rel="noopener noreferrer" className="btn-primary hero-main-btn" style={{ display: 'inline-flex', alignItems: 'center', textDecoration: 'none' }}>
              Book A Call
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: '8px' }}>
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </a>
          </div>
        </div>

      </div>


    </section>
  );
};

export default Hero;
