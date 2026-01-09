import React, { useState, useEffect } from 'react';
import PlaylistCard from '../components/PlaylistCard';
import TrackList from '../components/TrackList';
import { mockFeaturedPlaylists, mockRecentlyPlayed } from '../mockData';
import '../styles/Home.css';

const Home = () => {
  const [greeting, setGreeting] = useState('');
  const [featuredPlaylists, setFeaturedPlaylists] = useState([]);
  const [recentlyPlayed, setRecentlyPlayed] = useState([]);

  useEffect(() => {
    // Set greeting based on time of day
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Good morning');
    else if (hour < 18) setGreeting('Good afternoon');
    else setGreeting('Good evening');

    // Load mock data (will be replaced with API calls)
    setFeaturedPlaylists(mockFeaturedPlaylists);
    setRecentlyPlayed(mockRecentlyPlayed);
  }, []);

  return (
    <div className="home">
      <div className="home-header">
        <h1 className="home-greeting">{greeting}</h1>
      </div>

      {recentlyPlayed.length > 0 && (
        <section className="home-section">
          <TrackList tracks={recentlyPlayed} title="Recently Played" />
        </section>
      )}

      <section className="home-section">
        <h2 className="section-title">Featured Playlists</h2>
        <div className="playlist-grid">
          {featuredPlaylists.map(playlist => (
            <PlaylistCard
              key={playlist.id}
              playlist={playlist}
              onClick={() => console.log('Playlist clicked:', playlist.id)}
            />
          ))}
        </div>
      </section>

      <section className="home-section">
        <h2 className="section-title">Made For You</h2>
        <div className="playlist-grid">
          {featuredPlaylists.slice(0, 3).map(playlist => (
            <PlaylistCard
              key={`made-${playlist.id}`}
              playlist={playlist}
              onClick={() => console.log('Playlist clicked:', playlist.id)}
            />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;