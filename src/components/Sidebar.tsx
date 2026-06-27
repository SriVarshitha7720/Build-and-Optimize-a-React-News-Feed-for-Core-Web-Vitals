// src/components/Sidebar.tsx
import React from 'react';
import { headlines } from '../mockData';

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <h2>Trending Headlines</h2>
      <div className="headlines-list">
        {headlines.map((headline) => (
          <div key={headline.id} className="headline-item">
            <span className="headline-category">{headline.category}</span>
            <div className="headline-title">{headline.title}</div>
          </div>
        ))}
      </div>
    </aside>
  );
};

export default Sidebar;
