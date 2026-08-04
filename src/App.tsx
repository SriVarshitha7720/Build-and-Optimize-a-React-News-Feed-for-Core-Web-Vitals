import { useState, useEffect } from 'react';
import Hero from './components/Hero';
import ArticleGrid from './components/ArticleGrid';
import Sidebar from './components/Sidebar';
import SkeletonCard from './components/SkeletonCard';

const AdBanner = () => (
  <div style={{ 
    height: 90, 
    background: 'orange', 
    textAlign: 'center', 
    padding: 16, 
    display: 'flex', 
    alignItems: 'center', 
    justifyContent: 'center', 
    color: '#000', 
    fontWeight: 'bold', 
    borderRadius: 8, 
    marginBottom: 24 
  }}>
    This is a late-loading ad!
  </div>
);

function App() {
  const [loading, setLoading] = useState(true);
  const [showBanner, setShowBanner] = useState(false);

  // 1. Simulate data fetch for skeleton loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  // 2. Anti-Pattern: Simulate a script that injects an ad after 1.2 seconds, causing layout shift
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowBanner(true);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  // Fix 4: Defer the long task so it doesn't block initial render
  useEffect(() => {
    const initAnalytics = () => {
      console.log('Simulating heavy analytics initialization...');
      const start = performance.now();
      while (performance.now() - start < 600) {
        // Heavy work performed after initial paint when main thread is idle
      }
      console.log('Analytics initialized.');
    };

    if ('scheduler' in window && 'postTask' in (window.scheduler as any)) {
      (window.scheduler as any).postTask(initAnalytics, { priority: 'background' });
    } else {
      setTimeout(initAnalytics, 0);
    }
  }, []);

  return (
    <div className="app-container">
      {/* Fix 3: Reserve space for the dynamic banner (90px height + 24px margin-bottom) to prevent CLS */}
      <div style={{ minHeight: 114 }}>
        {showBanner && <AdBanner />}
      </div>

      <header>
        <h1>Aegis News Feed</h1>
      </header>

      <Hero />

      <div className="main-content">
        <main>
          {loading ? (
            <div className="article-grid">
              {Array.from({ length: 12 }).map((_, idx) => (
                <SkeletonCard key={idx} />
              ))}
            </div>
          ) : (
            <ArticleGrid />
          )}

          <div className="infinite-scroll-trigger">
            <div className="spinner"></div>
            <span>Loading more stories...</span>
          </div>
        </main>

        <Sidebar />
      </div>
    </div>
  );
}

export default App;
