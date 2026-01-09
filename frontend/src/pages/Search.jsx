import React, { useState } from 'react';
import SearchBar from '../components/SearchBar';
import TrackList from '../components/TrackList';
import PlaylistCard from '../components/PlaylistCard';
import { mockTracks, mockFeaturedPlaylists } from '../mockData';
import '../styles/Search.css';

const Search = () => {
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = async (query) => {
    setSearchQuery(query);
    
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }

    setIsSearching(true);

    // Simulate API call with mock data
    // In real app, this would call Spotify API
    setTimeout(() => {
      const filteredTracks = mockTracks.filter(track => 
        track.name.toLowerCase().includes(query.toLowerCase()) ||
        track.artists.some(artist => artist.name.toLowerCase().includes(query.toLowerCase()))
      );
      setSearchResults(filteredTracks);
      setIsSearching(false);
    }, 500);
  };

  return (
    <div className="search">
      <div className="search-header">
        <SearchBar onSearch={handleSearch} />
      </div>

      {!searchQuery && (
        <div className="search-browse">
          <h2 className="section-title">Browse All</h2>
          <div className="browse-grid">
            {mockFeaturedPlaylists.map(playlist => (
              <PlaylistCard
                key={playlist.id}
                playlist={playlist}
                onClick={() => console.log('Playlist clicked:', playlist.id)}
              />
            ))}
          </div>
        </div>
      )}

      {isSearching && (
        <div className="search-loading">
          <div className="spinner"></div>
          <p>Searching...</p>
        </div>
      )}

      {searchQuery && !isSearching && searchResults.length === 0 && (
        <div className="search-empty">
          <p>No results found for "{searchQuery}"</p>
          <span>Try searching for something else</span>
        </div>
      )}

      {searchQuery && searchResults.length > 0 && (
        <div className="search-results">
          <TrackList tracks={searchResults} title="Songs" />
        </div>
      )}
    </div>
  );
};

export default Search;