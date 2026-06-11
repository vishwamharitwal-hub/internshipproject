import React from 'react';
import './Testimonials.css';

const Testimonials = () => {
  const testimonials = [
    {
      quote: "Marketingx didn't just increase our traffic; they completely transformed our revenue model. We saw a 400% increase in qualified leads within 3 months.",

      role: "CEO, TechFlow",
      avatar: "SJ"
    },
    {
      quote: "The level of strategic thinking they bring is unparalleled. They don't just execute, they partner with you to dominate your industry.",

      role: "Founder, Elevate Brands",
      avatar: "DC"
    }
  ];

  return (
    <section id="testimonials" className="testimonials">
      <div className="container">
        <div className="testimonials-inner">
          <div className="testimonials-content">
            <span className="gold-text uppercase-label">Client Results</span>
            <h2 className="section-title">Don't Just Take Our <span className="gold-text">Word For It.</span></h2>
            <p className="section-subtitle">We measure our success entirely by the revenue growth we generate for our partners.</p>

            <button className="btn-primary mt-4">View Case Studies</button>
          </div>

          <div className="testimonials-cards">
            {testimonials.map((test, index) => (
              <div key={index} className="glass-card testimonial-card">
                <div className="quote-icon">"</div>
                <p className="quote-text">{test.quote}</p>
                <div className="author-info">
                  <div className="avatar">{test.avatar}</div>
                  <div>
                    <h4 className="author-name">{test.author}</h4>
                    <p className="author-role">{test.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
