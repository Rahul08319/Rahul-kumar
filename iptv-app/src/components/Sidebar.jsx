
import React from 'react';
import { Tv, List, Heart } from 'lucide-react';
import './Sidebar.css';

const Sidebar = ({ categories, selectedCategory, onSelectCategory, isMobileOpen, closeMobile }) => {
  return (
    <aside className={`sidebar ${isMobileOpen ? 'open' : ''}`}>
      <div className="sidebar-header">
        <Tv className="icon" />
        <h2>IPTV Player</h2>
      </div>

      <div className="sidebar-content">
        <button
          className={`category-item ${selectedCategory === 'Favorites' ? 'active' : ''}`}
          onClick={() => { onSelectCategory('Favorites'); closeMobile(); }}
        >
          <Heart className="icon-sm" /> Favorites
        </button>

        <button
           className={`category-item ${selectedCategory === 'All' ? 'active' : ''}`}
           onClick={() => { onSelectCategory('All'); closeMobile(); }}
        >
          <List className="icon-sm" /> All Channels
        </button>

        <div className="category-separator">Categories</div>

        {categories.map(cat => (
          <button
            key={cat}
            className={`category-item ${selectedCategory === cat ? 'active' : ''}`}
            onClick={() => { onSelectCategory(cat); closeMobile(); }}
          >
            {cat}
          </button>
        ))}
      </div>
    </aside>
  );
};

export default Sidebar;
