import React from 'react';
import { Home, Search, Library, PlusSquare, Heart } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import '../styles/Sidebar.css';

const Sidebar = ({ activeView, setActiveView, playlists }) => {
  const { user } = useAuth();

  const menuItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'search', label: 'Search', icon: Search },
    { id: 'library', label: 'Your Library', icon: Library }
  ];

  return (
    <div className="sidebar">
      <div className="sidebar-logo">
        <svg viewBox="0 0 1134 340" className="spotify-logo">
          <path fill="currentColor" d="M567 0c93.3 0 169 75.7 169 169s-75.7 169-169 169-169-75.7-169-169S473.7 0 567 0zm65.4 243.8c-2.5-1.5-55.5-33.8-125.3-37-69.8-3.2-129.3 8-132.8 8.8-3.5.8-7.3-.5-9.5-3.5-2.2-3-2.8-7-1.5-10.5s4.3-6 7.8-6.8c3.8-.8 67-12.5 141.8-9 74.8 3.5 130.8 38.3 133.8 40 3.2 1.8 5.2 5.2 5 8.8-.2 3.8-2.5 7-6 8.8-3.5 1.8-7.8 1.8-11.3.2-.2-.3-.8-.5-2-.8zm-2.3-50.3c-3-1.8-66-40.3-149.3-44-83.3-3.8-154.3 9.5-158.5 10.5-4.2 1-8.7-.5-11.3-4.2-2.7-3.7-3.3-8.3-1.8-12.5 1.5-4.2 5.2-7.2 9.5-8.2 4.5-1 79.8-14.8 169.3-10.5s155.5 45.5 159 47.8c3.8 2.2 6.2 6.2 6 10.5-.2 4.5-3 8.3-6.7 10.5-4.2 2.2-9.3 2.2-13.5.2-.8 0-1.5-.3-2.7-1.1zm-3-58.5c-3.5-2.2-78.5-47.8-177.5-52.3-99-4.5-183.5 11.2-188.5 12.5-5 1.2-10.3-.7-13.5-5-3.2-4.3-4-10-2.2-14.8 1.8-5 6.2-8.5 11.2-9.7 5.3-1.2 94.5-17.5 200.3-12.5s184.5 54 188.8 56.5c4.5 2.7 7.3 7.3 7 12.5-.3 5.3-3.5 9.8-8 12.3-5 2.7-11 2.7-16 .3-1-.3-1.8-.7-3.2-1.5z"/>
        </svg>
      </div>

      <nav className="sidebar-nav">
        {menuItems.map(item => (
          <button
            key={item.id}
            className={`sidebar-nav-item ${activeView === item.id ? 'active' : ''}`}
            onClick={() => setActiveView(item.id)}
          >
            <item.icon size={24} />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-divider" />

      <div className="sidebar-actions">
        <button className="sidebar-action-btn">
          <PlusSquare size={20} />
          <span>Create Playlist</span>
        </button>
        <button className="sidebar-action-btn">
          <Heart size={20} />
          <span>Liked Songs</span>
        </button>
      </div>

      <div className="sidebar-divider" />

      <div className="sidebar-playlists">
        {playlists.map(playlist => (
          <button
            key={playlist.id}
            className="sidebar-playlist-item"
            onClick={() => setActiveView(`playlist-${playlist.id}`)}
          >
            {playlist.name}
          </button>
        ))}
      </div>

      {user && (
        <div className="sidebar-user">
          <div className="sidebar-user-avatar">
            {user.images && user.images[0] ? (
              <img src={user.images[0].url} alt={user.display_name} />
            ) : (
              <div className="avatar-placeholder">{user.display_name?.[0] || 'U'}</div>
            )}
          </div>
          <span className="sidebar-user-name">{user.display_name}</span>
        </div>
      )}
    </div>
  );
};

export default Sidebar;