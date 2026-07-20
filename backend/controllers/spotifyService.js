const axios = require('axios');
const getSpotifyToken = require('./spotifyAuth');

async function searchArtistByName(name) {
  const token = await getSpotifyToken();

  const res = await axios.get(
    `https://api.spotify.com/v1/search?q=${encodeURIComponent(name)}&type=artist`,
    { headers: { Authorization: `Bearer ${token}` } }
  );

  const artist = res.data.artists.items[0];

  if (!artist) {
    return null; 
  }

  return artist;
}

async function getTopTracks(artistId, market) {
  const token = await getSpotifyToken();

  const res = await axios.get(
    `https://api.spotify.com/v1/artists/${artistId}/top-tracks?market=${market}`,
    { headers: { Authorization: `Bearer ${token}` } }
  );

  return res.data.tracks.map(t => ({
    id: t.id,
    name: t.name,
    album: t.album.name,
    image: t.album.images[0]?.url,
    preview_url: t.preview_url,
    external_urls: {
      spotify: t.external_urls?.spotify || null
    }
  }));
}

module.exports = { searchArtistByName, getTopTracks };