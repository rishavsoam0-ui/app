// Mock data for initial frontend development
// This will be replaced with real Spotify API data

export const mockUser = {
  id: 'user123',
  display_name: 'Music Lover',
  email: 'user@example.com',
  images: [{ url: 'https://i.pravatar.cc/150?img=33' }],
  product: 'premium',
  followers: { total: 1234 }
};

export const mockFeaturedPlaylists = [
  {
    id: '1',
    name: 'Today\'s Top Hits',
    description: 'The hottest tracks right now',
    images: [{ url: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300&h=300&fit=crop' }],
    tracks: { total: 50 }
  },
  {
    id: '2',
    name: 'RapCaviar',
    description: 'New music from Kendrick, Travis, and more',
    images: [{ url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop' }],
    tracks: { total: 65 }
  },
  {
    id: '3',
    name: 'Rock Classics',
    description: 'Rock legends & epic songs',
    images: [{ url: 'https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?w=300&h=300&fit=crop' }],
    tracks: { total: 100 }
  },
  {
    id: '4',
    name: 'Chill Hits',
    description: 'Kick back to the best new and recent chill hits',
    images: [{ url: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=300&h=300&fit=crop' }],
    tracks: { total: 80 }
  },
  {
    id: '5',
    name: 'Peaceful Piano',
    description: 'Relax and indulge with beautiful piano pieces',
    images: [{ url: 'https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=300&h=300&fit=crop' }],
    tracks: { total: 200 }
  },
  {
    id: '6',
    name: 'Dance Party',
    description: 'The biggest dance hits',
    images: [{ url: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=300&h=300&fit=crop' }],
    tracks: { total: 75 }
  }
];

export const mockTracks = [
  {
    id: 'track1',
    name: 'Blinding Lights',
    artists: [{ name: 'The Weeknd', id: 'artist1' }],
    album: {
      name: 'After Hours',
      images: [{ url: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?w=300&h=300&fit=crop' }]
    },
    duration_ms: 200040,
    preview_url: 'https://p.scdn.co/mp3-preview/preview1'
  },
  {
    id: 'track2',
    name: 'Save Your Tears',
    artists: [{ name: 'The Weeknd', id: 'artist1' }],
    album: {
      name: 'After Hours',
      images: [{ url: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?w=300&h=300&fit=crop' }]
    },
    duration_ms: 215626,
    preview_url: 'https://p.scdn.co/mp3-preview/preview2'
  },
  {
    id: 'track3',
    name: 'Levitating',
    artists: [{ name: 'Dua Lipa', id: 'artist2' }],
    album: {
      name: 'Future Nostalgia',
      images: [{ url: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=300&h=300&fit=crop' }]
    },
    duration_ms: 203064,
    preview_url: 'https://p.scdn.co/mp3-preview/preview3'
  },
  {
    id: 'track4',
    name: 'Peaches',
    artists: [{ name: 'Justin Bieber', id: 'artist3' }],
    album: {
      name: 'Justice',
      images: [{ url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop' }]
    },
    duration_ms: 198082,
    preview_url: 'https://p.scdn.co/mp3-preview/preview4'
  },
  {
    id: 'track5',
    name: 'Good 4 U',
    artists: [{ name: 'Olivia Rodrigo', id: 'artist4' }],
    album: {
      name: 'SOUR',
      images: [{ url: 'https://images.unsplash.com/photo-1487180144351-b8472da7d491?w=300&h=300&fit=crop' }]
    },
    duration_ms: 178147,
    preview_url: 'https://p.scdn.co/mp3-preview/preview5'
  }
];

export const mockPlaylists = [
  {
    id: 'playlist1',
    name: 'My Playlist #1',
    description: 'My favorite songs',
    images: [{ url: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?w=300&h=300&fit=crop' }],
    tracks: { total: 25 },
    owner: { display_name: 'Music Lover' }
  },
  {
    id: 'playlist2',
    name: 'Workout Mix',
    description: 'High energy tracks',
    images: [{ url: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=300&h=300&fit=crop' }],
    tracks: { total: 40 },
    owner: { display_name: 'Music Lover' }
  },
  {
    id: 'playlist3',
    name: 'Chill Vibes',
    description: 'Relax and unwind',
    images: [{ url: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=300&h=300&fit=crop' }],
    tracks: { total: 35 },
    owner: { display_name: 'Music Lover' }
  }
];

export const mockRecentlyPlayed = [
  mockTracks[0],
  mockTracks[2],
  mockTracks[4],
  mockTracks[1]
];