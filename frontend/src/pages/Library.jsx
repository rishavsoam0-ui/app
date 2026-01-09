import React from 'react';
import PlaylistCard from '../components/PlaylistCard';
import { mockPlaylists } from '../mockData';
import '../styles/Library.css';

const Library = () => {
  return (
    <div className="library">
      <div className="library-header">
        <h1 className="library-title">Your Library</h1>
      </div>

      <section className="library-section">
        <h2 className="section-title">Playlists</h2>
        <div className="library-grid">
          {mockPlaylists.map(playlist => (
            <PlaylistCard
              key={playlist.id}
              playlist={playlist}
              onClick={() => console.log('Playlist clicked:', playlist.id)}
            />
          ))}
        </div>
      </section>

      <section className="library-section">
        <h2 className="section-title">Liked Songs</h2>
        <div className="liked-songs-card">
          <div className="liked-songs-gradient">
            <span className="liked-songs-count">25 liked songs</span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Library;