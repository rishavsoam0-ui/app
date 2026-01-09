from fastapi import APIRouter, HTTPException, Query
from spotipy.oauth2 import SpotifyOAuth
import spotipy
import os
from typing import Optional
import logging

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/spotify", tags=["spotify"])

# Spotify OAuth Configuration
def get_spotify_oauth():
    return SpotifyOAuth(
        client_id=os.getenv("SPOTIFY_CLIENT_ID"),
        client_secret=os.getenv("SPOTIFY_CLIENT_SECRET"),
        redirect_uri=os.getenv("SPOTIFY_REDIRECT_URI"),
        scope=os.getenv("SPOTIFY_SCOPES"),
        show_dialog=False,
        cache_path=None  # Disable token caching to prevent issues
    )

def get_spotify_client(access_token: str):
    """Create a Spotify client with the given access token"""
    return spotipy.Spotify(auth=access_token)

@router.get("/auth/login")
async def spotify_login():
    """
    Initiate Spotify OAuth flow
    Returns the authorization URL to redirect the user
    """
    try:
        sp_oauth = get_spotify_oauth()
        auth_url = sp_oauth.get_authorize_url()
        return {"auth_url": auth_url}
    except Exception as e:
        logger.error(f"Login error: {e}")
        raise HTTPException(status_code=500, detail=f"Failed to initiate login: {str(e)}")

@router.get("/auth/callback")
async def spotify_callback(code: str = Query(...)):
    """
    Handle Spotify OAuth callback
    Exchange authorization code for access token
    """
    try:
        sp_oauth = get_spotify_oauth()
        token_info = sp_oauth.get_access_token(code, as_dict=True, check_cache=False)
        
        if not token_info:
            raise HTTPException(status_code=400, detail="Failed to get access token")
        
        return {
            "access_token": token_info["access_token"],
            "refresh_token": token_info.get("refresh_token"),
            "expires_in": token_info.get("expires_in")
        }
    except Exception as e:
        logger.error(f"Callback error: {e}")
        raise HTTPException(status_code=400, detail=f"Authentication failed: {str(e)}")

@router.post("/auth/refresh")
async def refresh_token(refresh_token: str):
    """
    Refresh the Spotify access token
    """
    try:
        sp_oauth = get_spotify_oauth()
        token_info = sp_oauth.refresh_access_token(refresh_token)
        
        return {
            "access_token": token_info["access_token"],
            "expires_in": token_info.get("expires_in")
        }
    except Exception as e:
        logger.error(f"Token refresh error: {e}")
        raise HTTPException(status_code=401, detail=f"Failed to refresh token: {str(e)}")

@router.get("/user/profile")
async def get_user_profile(authorization: str = Query(..., alias="Authorization")):
    """
    Get the current user's Spotify profile
    """
    try:
        # Extract token from "Bearer <token>" format
        token = authorization.replace("Bearer ", "")
        sp = get_spotify_client(token)
        profile = sp.me()
        
        return {
            "id": profile["id"],
            "display_name": profile.get("display_name", profile["id"]),
            "email": profile.get("email"),
            "images": profile.get("images", []),
            "product": profile.get("product", "free"),
            "followers": profile.get("followers", {}).get("total", 0)
        }
    except Exception as e:
        logger.error(f"Profile fetch error: {e}")
        raise HTTPException(status_code=401, detail=f"Failed to fetch profile: {str(e)}")

@router.get("/search")
async def search_tracks(
    q: str = Query(..., description="Search query"),
    type: str = Query("track", description="Search type: track, album, artist, playlist"),
    limit: int = Query(20, ge=1, le=50),
    authorization: str = Query(..., alias="Authorization")
):
    """
    Search for tracks, albums, artists, or playlists
    """
    try:
        token = authorization.replace("Bearer ", "")
        sp = get_spotify_client(token)
        results = sp.search(q=q, type=type, limit=limit)
        return results
    except Exception as e:
        logger.error(f"Search error: {e}")
        raise HTTPException(status_code=400, detail=f"Search failed: {str(e)}")

@router.get("/browse/featured-playlists")
async def get_featured_playlists(
    limit: int = Query(20, ge=1, le=50),
    authorization: str = Query(..., alias="Authorization")
):
    """
    Get Spotify's featured playlists
    """
    try:
        token = authorization.replace("Bearer ", "")
        sp = get_spotify_client(token)
        results = sp.featured_playlists(limit=limit)
        return results
    except Exception as e:
        logger.error(f"Featured playlists error: {e}")
        raise HTTPException(status_code=400, detail=f"Failed to fetch playlists: {str(e)}")

@router.get("/me/playlists")
async def get_user_playlists(
    limit: int = Query(20, ge=1, le=50),
    authorization: str = Query(..., alias="Authorization")
):
    """
    Get the current user's playlists
    """
    try:
        token = authorization.replace("Bearer ", "")
        sp = get_spotify_client(token)
        results = sp.current_user_playlists(limit=limit)
        return results
    except Exception as e:
        logger.error(f"User playlists error: {e}")
        raise HTTPException(status_code=400, detail=f"Failed to fetch playlists: {str(e)}")

@router.get("/me/top/tracks")
async def get_user_top_tracks(
    limit: int = Query(20, ge=1, le=50),
    time_range: str = Query("medium_term", description="Time range: short_term, medium_term, long_term"),
    authorization: str = Query(..., alias="Authorization")
):
    """
    Get the current user's top tracks
    """
    try:
        token = authorization.replace("Bearer ", "")
        sp = get_spotify_client(token)
        results = sp.current_user_top_tracks(limit=limit, time_range=time_range)
        return results
    except Exception as e:
        logger.error(f"Top tracks error: {e}")
        raise HTTPException(status_code=400, detail=f"Failed to fetch top tracks: {str(e)}")

@router.get("/me/player/recently-played")
async def get_recently_played(
    limit: int = Query(20, ge=1, le=50),
    authorization: str = Query(..., alias="Authorization")
):
    """
    Get the current user's recently played tracks
    """
    try:
        token = authorization.replace("Bearer ", "")
        sp = get_spotify_client(token)
        results = sp.current_user_recently_played(limit=limit)
        return results
    except Exception as e:
        logger.error(f"Recently played error: {e}")
        raise HTTPException(status_code=400, detail=f"Failed to fetch recently played: {str(e)}")

@router.get("/playlists/{playlist_id}/tracks")
async def get_playlist_tracks(
    playlist_id: str,
    limit: int = Query(50, ge=1, le=100),
    authorization: str = Query(..., alias="Authorization")
):
    """
    Get tracks from a specific playlist
    """
    try:
        token = authorization.replace("Bearer ", "")
        sp = get_spotify_client(token)
        results = sp.playlist_tracks(playlist_id, limit=limit)
        return results
    except Exception as e:
        logger.error(f"Playlist tracks error: {e}")
        raise HTTPException(status_code=400, detail=f"Failed to fetch playlist tracks: {str(e)}")

@router.get("/albums/{album_id}")
async def get_album(
    album_id: str,
    authorization: str = Query(..., alias="Authorization")
):
    """
    Get album details
    """
    try:
        token = authorization.replace("Bearer ", "")
        sp = get_spotify_client(token)
        results = sp.album(album_id)
        return results
    except Exception as e:
        logger.error(f"Album error: {e}")
        raise HTTPException(status_code=400, detail=f"Failed to fetch album: {str(e)}")

@router.get("/artists/{artist_id}")
async def get_artist(
    artist_id: str,
    authorization: str = Query(..., alias="Authorization")
):
    """
    Get artist details
    """
    try:
        token = authorization.replace("Bearer ", "")
        sp = get_spotify_client(token)
        results = sp.artist(artist_id)
        return results
    except Exception as e:
        logger.error(f"Artist error: {e}")
        raise HTTPException(status_code=400, detail=f"Failed to fetch artist: {str(e)}")