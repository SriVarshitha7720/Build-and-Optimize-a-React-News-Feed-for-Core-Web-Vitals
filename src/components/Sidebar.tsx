import { headlines } from '../mockData';

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h2>Trending Stories</h2>
        <span className="trending-badge">TOP 5</span>
      </div>
      <div className="headlines-list">
        {headlines.map((headline, idx) => (
          <div key={headline.id} className="headline-item">
            <span className="headline-rank">0{idx + 1}</span>
            <div className="headline-content">
              <span className="headline-category">{headline.category}</span>
              <div className="headline-title">{headline.title}</div>
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
};

export default Sidebar;
