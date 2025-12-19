
import React, { useState } from 'react';
import { Search, Menu, Link as LinkIcon, Download } from 'lucide-react';
import './Header.css';

const Header = ({ searchQuery, onSearchChange, onMobileMenuToggle, onUrlSubmit, inputUrl, setInputUrl, isLoading }) => {
  return (
    <header className="header">
      <button className="mobile-menu-btn" onClick={onMobileMenuToggle}>
        <Menu />
      </button>

      <div className="search-bar">
        <Search className="search-icon" size={18} />
        <input
          type="text"
          placeholder="Search channels..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      <form className="url-input-container" onSubmit={(e) => { e.preventDefault(); onUrlSubmit(); }}>
         <LinkIcon className="url-icon" size={16} />
         <input
            type="text"
            placeholder="Paste M3U URL..."
            value={inputUrl}
            onChange={(e) => setInputUrl(e.target.value)}
         />
         <button type="submit" disabled={isLoading} className="load-btn">
             {isLoading ? '...' : <Download size={18} />}
         </button>
      </form>
    </header>
  );
};

export default Header;
