import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer-minimal">
      <div className="container">
        <div className="footer-minimal-content">
          <div className="footer-brand-minimal">
            <span className="logo-text">
              M<span className="logo-text-full">ARKETING</span><span className="logo-x">X</span>
            </span>
          </div>
          
          <nav className="footer-nav">
            <a href="#hero">Home</a>
            <a href="#story">Story</a>
            <a href="#services">Services</a>
            <a href="https://wa.me/918955632343?text=Hi%20Marketix%2C%20I%20am%20interested%20in%20growing%20my%20business%20and%20would%20like%20to%20book%20a%20call!" target="_blank" rel="noopener noreferrer">Contact</a>
          </nav>
          
          <div className="footer-socials">
            <a href="#" aria-label="Instagram">IG</a>
            <a href="#" aria-label="LinkedIn">LI</a>
            <a href="#" aria-label="Twitter">TW</a>
          </div>
        </div>
        
        <div className="footer-minimal-bottom">
          <p>&copy; {new Date().getFullYear()} Marketingx. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
