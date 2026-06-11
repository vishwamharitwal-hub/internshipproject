import React from 'react'
import './Features.css'

function Features() {
  const features = [
    { icon: '⚡', title: 'Lightning Fast', description: 'Optimized performance for the best user experience' },
    { icon: '🎨', title: 'Beautiful Design', description: 'Modern and clean interface that users love' },
    { icon: '🔒', title: 'Secure', description: 'Enterprise-grade security to protect your data' },
  ]

  return (
    <section className="features" id="features">
      <div className="container">
        <h2 className="section-title">Our Features</h2>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features
