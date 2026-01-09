import React, { useEffect, useState } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, Shuffle, Repeat } from 'lucide-react';
import { usePlayer } from '../contexts/PlayerContext';
import '../styles/Player.css';

const Player = () => {
  const {
    currentTrack,
    isPlaying,
    progress,
    duration,
    volume,
    togglePlay,
    playNext,
    playPrevious,
    seek,
    changeVolume
  } = usePlayer();

  const [isMuted, setIsMuted] = useState(false);
  const [previousVolume, setPreviousVolume] = useState(volume);

  const formatTime = (time) => {
    if (isNaN(time)) return '0:00';
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.padStart(2, '0')}`;
  };

  const handleProgressChange = (e) => {
    const newTime = parseFloat(e.target.value);
    seek(newTime);
  };

  const handleVolumeChange = (e) => {
    const newVolume = parseFloat(e.target.value);
    changeVolume(newVolume);
    if (newVolume > 0 && isMuted) {
      setIsMuted(false);
    }
  };

  const toggleMute = () => {
    if (isMuted) {
      changeVolume(previousVolume);
      setIsMuted(false);
    } else {
      setPreviousVolume(volume);
      changeVolume(0);
      setIsMuted(true);
    }
  };

  if (!currentTrack) {
    return (
      <div className="player">
        <div className="player-empty">
          <p>No track playing</p>
        </div>
      </div>
    );
  }

  return (
    <div className="player">
      <div className="player-track-info">
        {currentTrack.album?.images?.[0] && (
          <img
            src={currentTrack.album.images[0].url}
            alt={currentTrack.name}
            className="player-track-image"
          />
        )}
        <div className="player-track-details">
          <div className="player-track-name">{currentTrack.name}</div>
          <div className="player-track-artist">
            {currentTrack.artists?.map(a => a.name).join(', ')}
          </div>
        </div>
      </div>

      <div className="player-controls-section">
        <div className="player-controls">
          <button className="player-control-btn secondary">
            <Shuffle size={18} />
          </button>
          <button className="player-control-btn" onClick={playPrevious}>
            <SkipBack size={18} />
          </button>
          <button className="player-control-btn primary" onClick={togglePlay}>
            {isPlaying ? <Pause size={24} /> : <Play size={24} />}
          </button>
          <button className="player-control-btn" onClick={playNext}>
            <SkipForward size={18} />
          </button>
          <button className="player-control-btn secondary">
            <Repeat size={18} />
          </button>
        </div>

        <div className="player-progress">
          <span className="player-time">{formatTime(progress)}</span>
          <input
            type="range"
            className="player-progress-bar"
            min="0"
            max={duration || 0}
            value={progress}
            onChange={handleProgressChange}
            step="0.1"
          />
          <span className="player-time">{formatTime(duration)}</span>
        </div>
      </div>

      <div className="player-volume">
        <button className="player-volume-btn" onClick={toggleMute}>
          {isMuted || volume === 0 ? <VolumeX size={20} /> : <Volume2 size={20} />}
        </button>
        <input
          type="range"
          className="player-volume-bar"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          onChange={handleVolumeChange}
        />
      </div>
    </div>
  );
};

export default Player;