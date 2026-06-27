const Hero = () => {
  return (
    <div className="hero-section">
      <img
        src="/hero.webp" // Fix: Use the optimized WebP format
        alt="An inspiring hero image for our news feed"
        width={1200} // Fix: Provide intrinsic width
        height={630} // Fix: Provide intrinsic height
        {...{ fetchpriority: 'high' }} // Fix: Hint to the browser to download this early (React safe)
        decoding="async" // Hint that this can be decoded off the main thread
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
