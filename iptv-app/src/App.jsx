
import React, { useState, useEffect, useMemo } from 'react';
import { parseM3U } from './utils/m3uParser';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import ChannelGrid from './components/ChannelGrid';
import VideoPlayer from './components/VideoPlayer';
import './App.css';

function App() {
  const [inputUrl, setInputUrl] = useState('');
  const [channels, setChannels] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [favorites, setFavorites] = useState([]);
  const [currentChannel, setCurrentChannel] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [error, setError] = useState(null);

  // Load persisted data on mount
  useEffect(() => {
    const savedUrl = localStorage.getItem('iptv_url');
    const savedFavorites = localStorage.getItem('iptv_favorites');

    if (savedUrl) setInputUrl(savedUrl);
    if (savedFavorites) {
        try {
            setFavorites(JSON.parse(savedFavorites));
        } catch (e) {
            console.error("Failed to parse favorites", e);
        }
    }
  }, []);

  // Fetch and parse when URL is submitted
  const handleUrlSubmit = async () => {
    if (!inputUrl) return;

    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch(inputUrl);
      if (!response.ok) throw new Error('Failed to fetch playlist');
      const text = await response.text();
      const parsedChannels = parseM3U(text);

      if (parsedChannels.length === 0) throw new Error('No channels found in playlist');

      setChannels(parsedChannels);

      // Extract unique categories
      const uniqueCategories = [...new Set(parsedChannels.map(c => c.group))].sort();
      setCategories(uniqueCategories);

      localStorage.setItem('iptv_url', inputUrl);
      setSelectedCategory('All');

    } catch (err) {
      setError(err.message);
      setChannels([]);
      setCategories([]);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleFavorite = (id) => {
    setFavorites(prev => {
      const newFavorites = prev.includes(id)
        ? prev.filter(favId => favId !== id)
        : [...prev, id];

      localStorage.setItem('iptv_favorites', JSON.stringify(newFavorites));
      return newFavorites;
    });
  };

  // Filter channels based on search, category, and favorites
  const filteredChannels = useMemo(() => {
    return channels.filter(channel => {
      const matchesSearch = channel.name.toLowerCase().includes(searchQuery.toLowerCase());

      if (!matchesSearch) return false;

      if (selectedCategory === 'Favorites') {
        return favorites.includes(channel.id);
      }

      if (selectedCategory === 'All') return true;

      return channel.group === selectedCategory;
    });
  }, [channels, searchQuery, selectedCategory, favorites]);

  return (
    <div className="app-container">
      <Sidebar
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        isMobileOpen={isMobileOpen}
        closeMobile={() => setIsMobileOpen(false)}
      />

      <main className="main-content">
        <Header
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onMobileMenuToggle={() => setIsMobileOpen(!isMobileOpen)}
          inputUrl={inputUrl}
          setInputUrl={setInputUrl}
          onUrlSubmit={handleUrlSubmit}
          isLoading={isLoading}
        />

        {error && <div className="error-banner">{error}</div>}

        <div className="content-area">
          {currentChannel && (
            <div className="player-wrapper">
               <VideoPlayer src={currentChannel.url} poster={currentChannel.logo} />
               <div className="player-info">
                 <h3>{currentChannel.name}</h3>
                 <button onClick={() => setCurrentChannel(null)} className="close-player-btn">Close Player</button>
               </div>
            </div>
          )}

          <div className="grid-wrapper">
             <h2>{selectedCategory} ({filteredChannels.length})</h2>
             <ChannelGrid
               channels={filteredChannels}
               favorites={favorites}
               onToggleFavorite={toggleFavorite}
               onPlay={setCurrentChannel}
             />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
