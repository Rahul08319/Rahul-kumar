
import React from 'react';
import { Heart, Play } from 'lucide-react';
import './ChannelCard.css';

const ChannelCard = ({ channel, isFavorite, onToggleFavorite, onPlay }) => {
  // Determine if logo is a valid URL
  const hasLogo = channel.logo && (channel.logo.startsWith('http') || channel.logo.startsWith('https'));

  return (
    <div className="channel-card" onClick={onPlay}>
      <div className="card-image-wrapper">
        {hasLogo ? (
          <img
            src={channel.logo}
            alt={channel.name}
            className="channel-logo"
            onError={(e) => { e.target.style.display = 'none'; e.target.parentElement.classList.add('fallback'); }}
          />
        ) : (
          <div className="channel-logo-placeholder">{channel.name.substring(0, 2)}</div>
        )}
        <div className="play-overlay">
            <Play className="play-icon" />
        </div>
      </div>
      <div className="card-info">
        <h3 className="channel-name" title={channel.displayName || channel.name}>{channel.displayName || channel.name}</h3>
        <div className="card-actions">
           <span className="channel-group">{channel.group}</span>
           <button
             className={`favorite-btn ${isFavorite ? 'active' : ''}`}
             onClick={(e) => {
               e.stopPropagation();
               onToggleFavorite(channel.id);
             }}
           >
             <Heart className={isFavorite ? "fill-current" : ""} size={16} />
           </button>
        </div>
      </div>
    </div>
  );
};

export default ChannelCard;
