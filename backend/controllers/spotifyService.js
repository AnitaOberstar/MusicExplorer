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

async function getTotalTracks(artistId, market) {
  const token = await getSpotifyToken();

  // 1. Get all albums
  const albumsRes = await axios.get(
    `https://api.spotify.com/v1/artists/${artistId}/albums?market=${market}&limit=50`,
    { headers: { Authorization: `Bearer ${token}` } }
  );

  const albums = albumsRes.data.items;

  let totalTracks = 0;

  // 2. For each album, get its tracks
  for (const album of albums) {
    const tracksRes = await axios.get(
      `https://api.spotify.com/v1/albums/${album.id}/tracks?market=${market}&limit=50`,
      { headers: { Authorization: `Bearer ${token}` } }
    );

    totalTracks += tracksRes.data.items.length;
  }

  return totalTracks;
}


module.exports = { searchArtistByName, getTopTracks, getTotalTracks };