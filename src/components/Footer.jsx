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
            <a href="#home">Home</a>
            <a href="#services">Services</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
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
