// src/components/Hero.tsx
import React from 'react';

const Hero = () => {
  return (
    <div className="hero-section">
      <img
        src="/hero.png" // Use a large PNG
        alt="An inspiring hero image for our news feed"
        loading="lazy" // Anti-Pattern: Lazy loading an above-the-fold LCP element
        // Anti-Pattern: No width/height attributes, which will also cause CLS
        style={{ width: '100%', height: 'auto' }} // CSS size doesn't prevent CLS
      />
      <div className="hero-info">
        <span className="hero-tag">Headline News</span>
        <h2 className="hero-title">Breaking: AI Paradigm Shift in Web Performance</h2>
        <p className="hero-excerpt">
          How modern browsers render sites under constraints and what we can do as engineers to build faster, more visual stable experiences.
        </p>
      </div>
    </div>
  );
};

export default Hero;
