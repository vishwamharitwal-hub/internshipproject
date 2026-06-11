import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="container header-container">
        
        {/* Left: Logo */}
        <div className="logo">
          <span className="logo-text">MARKETIX</span>
        </div>

        {/* Center: Navigation */}
        <nav className="nav">
          <ul className="nav-list">
            <li className="active"><a href="#hero">Home</a></li>
            <li><a href="#story">Story</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#testimonials">Testimonials</a></li>
          </ul>
        </nav>

        {/* Right: Actions */}
        <div className="header-actions">
          <a href="https://wa.me/918955632343?text=Hi%20Marketix%2C%20I%20am%20interested%20in%20growing%20my%20business%20and%20would%20like%20to%20book%20a%20call!" target="_blank" rel="noopener noreferrer" className="btn-primary contact-btn" style={{ display: 'inline-block', textAlign: 'center' }}>Contact us</a>
        </div>
        
      </div>
    </header>
  );
};

export default Header;
