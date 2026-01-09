import React, { useState } from 'react';
import { Search as SearchIcon, X } from 'lucide-react';
import '../styles/SearchBar.css';

const SearchBar = ({ onSearch, placeholder = "Search for songs, artists, or albums" }) => {
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query);
    }
  };

  const handleClear = () => {
    setQuery('');
    onSearch('');
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <div className={`search-bar-container ${isFocused ? 'focused' : ''}`}>
        <SearchIcon size={20} className="search-icon" />
        <input
          type="text"
          className="search-input"
          placeholder={placeholder}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
        />
        {query && (
          <button
            type="button"
            className="search-clear-btn"
            onClick={handleClear}
          >
            <X size={20} />
          </button>
        )}
      </div>
    </form>
  );
};

export default SearchBar;