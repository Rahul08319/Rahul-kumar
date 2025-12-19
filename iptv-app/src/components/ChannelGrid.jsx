
import React from 'react';
import ChannelCard from './ChannelCard';
import './ChannelGrid.css';

const ChannelGrid = ({ channels, favorites, onToggleFavorite, onPlay }) => {
  if (channels.length === 0) {
    return (
      <div className="empty-state">
        <p>No channels found in this category.</p>
      </div>
    );
  }

  return (
    <div className="channel-grid">
      {channels.map((channel) => (
        <ChannelCard
          key={`${channel.id}-${channel.url}`} // Composite key to be safe
          channel={channel}
          isFavorite={favorites.includes(channel.id)}
          onToggleFavorite={onToggleFavorite}
          onPlay={() => onPlay(channel)}
        />
      ))}
    </div>
  );
};

export default ChannelGrid;
