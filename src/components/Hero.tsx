const Hero = () => {
  return (
    <div className="hero-section">
      <div className="hero-image-wrapper">
        <img
          src="/hero.webp"
          alt="An inspiring hero image for our news feed"
          width={1200}
          height={630}
          fetchPriority="high"
          decoding="async"
          style={{ width: '100%', height: 'auto' }}
        />
      </div>
      <div className="hero-info">
        <span className="hero-tag">FEATURED COVERAGE</span>
        <h2 className="hero-title">Breaking: AI Paradigm Shift in Web Performance & Core Web Vitals</h2>
        <p className="hero-excerpt">
          How modern browsers render complex single-page apps under network constraints, and how engineers optimize Largest Contentful Paint (LCP), First Contentful Paint (FCP), and Cumulative Layout Shift (CLS).
        </p>
      </div>
    </div>
  );
};

export default Hero;
