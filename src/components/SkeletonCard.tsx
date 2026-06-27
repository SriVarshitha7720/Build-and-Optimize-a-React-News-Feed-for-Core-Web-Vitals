// src/components/SkeletonCard.tsx
import React from 'react';

const SkeletonCard = () => {
  return (
    <div className="skeleton-card">
      <div className="skeleton-element skeleton-image"></div>
      <div className="skeleton-element skeleton-title"></div>
      <div className="skeleton-element skeleton-text"></div>
      <div className="skeleton-element skeleton-text-short"></div>
      <div className="author-row" style={{ borderTop: 'none' }}>
        <div className="skeleton-element skeleton-avatar"></div>
        <div className="skeleton-element skeleton-text" style={{ width: '80px', height: '12px' }}></div>
      </div>
    </div>
  );
};

export default SkeletonCard;
