import React from 'react';
import { Play, Pause } from 'lucide-react';
import { usePlayer } from '../contexts/PlayerContext';
import '../styles/TrackList.css';

const TrackList = ({ tracks, title }) => {
  const { currentTrack, isPlaying, playTrack, togglePlay } = usePlayer();

  const formatDuration = (ms) => {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    return `${minutes}:${seconds.padStart(2, '0')}`;
  };

  const handleTrackClick = (track) => {
    if (currentTrack?.id === track.id) {
      togglePlay();
    } else {
      playTrack(track, tracks);
    }
  };

  const isCurrentTrack = (track) => currentTrack?.id === track.id;

  return (
    <div className="track-list">
      {title && <h2 className="track-list-title">{title}</h2>}
      <div className="track-list-container">
        {tracks.map((track, index) => (
          <div
            key={track.id}
            className={`track-item ${isCurrentTrack(track) ? 'active' : ''}`}
            onClick={() => handleTrackClick(track)}
          >
            <div className="track-index">
              {isCurrentTrack(track) && isPlaying ? (
                <div className="track-playing-icon">
                  <div className="equalizer">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>
              ) : (
                <span className="track-number">{index + 1}</span>
              )}
              <button className="track-play-btn">
                {isCurrentTrack(track) && isPlaying ? (
                  <Pause size={16} fill="currentColor" />
                ) : (
                  <Play size={16} fill="currentColor" />
                )}
              </button>
            </div>

            <div className="track-info">
              {track.album?.images?.[0] && (
                <img
                  src={track.album.images[0].url}
                  alt={track.name}
                  className="track-image"
                />
              )}
              <div className="track-details">
                <div className="track-name">{track.name}</div>
                <div className="track-artist">
                  {track.artists?.map(a => a.name).join(', ')}
                </div>
              </div>
            </div>

            <div className="track-album">
              {track.album?.name}
            </div>

            <div className="track-duration">
              {formatDuration(track.duration_ms)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrackList;