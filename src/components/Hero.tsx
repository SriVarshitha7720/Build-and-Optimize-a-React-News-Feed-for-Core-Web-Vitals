const Hero = () => {
  return (
    <div className="hero-section">
      <img
        src="/hero.webp"
        alt="An inspiring hero image for our news feed"
        width={1200}
        height={630}
        fetchPriority="high"
        decoding="async"
        style={{ width: '100%', height: 'auto' }}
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
