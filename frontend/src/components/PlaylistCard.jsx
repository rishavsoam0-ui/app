import React from 'react';
import { Play } from 'lucide-react';
import { usePlayer } from '../contexts/PlayerContext';
import '../styles/PlaylistCard.css';

const PlaylistCard = ({ playlist, onClick }) => {
  const { playTrack } = usePlayer();

  const handlePlayClick = (e) => {
    e.stopPropagation();
    // In real app, would fetch playlist tracks and play first one
    if (onClick) onClick();
  };

  return (
    <div className="playlist-card" onClick={onClick}>
      <div className="playlist-card-image-container">
        <img
          src={playlist.images?.[0]?.url || 'https://via.placeholder.com/300'}
          alt={playlist.name}
          className="playlist-card-image"
        />
        <button className="playlist-card-play-btn" onClick={handlePlayClick}>
          <Play size={24} fill="currentColor" />
        </button>
      </div>
      <div className="playlist-card-info">
        <h3 className="playlist-card-title">{playlist.name}</h3>
        <p className="playlist-card-description">
          {playlist.description || `${playlist.tracks?.total || 0} songs`}
        </p>
      </div>
    </div>
  );
};

export default PlaylistCard;