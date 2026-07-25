const express = require('express');
const router = express.Router();

const Artist = require('../models/Artist');
const Search = require('../models/Search');

const getCountryFromIP = require('../controllers/geoLocationService');
const { searchArtistByName, getTopTracks, getTotalTracks } = require('../controllers/spotifyService');

router.post('/', async (req, res) => {
  try {
    const { artistName, countryName } = req.body;

    if (!artistName || artistName.trim() === "") {
      return res.status(400).json({ error: "Artist name required" });
    }

    // Search artist
    const artist = await searchArtistByName(artistName);

    if (!artist) {
      return res.status(404).json({
        error: `No artist found with name "${artistName}".`
      });
    }

    // Country handling WITH GeoIP
    let countryCode = "GB";            
    let countryFullName = "United Kingdom";

    if (countryName && countryName.trim() !== "") {
      countryCode = countryName.slice(0, 2).toUpperCase();
      countryFullName = countryName;
    } else {
      try {
        const geo = await getCountryFromIP();

        if (geo && geo.countryCode) {
          countryCode = geo.countryCode;
          countryFullName = geo.countryName;
        } else {
          console.log("GeoIP returned no data, using fallback GB");
        }

      } catch (err) {
        console.log("GeoIP failed, using fallback country GB");
      }
    }

    console.log("Using country code:", countryCode);

    // Get top tracks
    const tracks = await getTopTracks(artist.id, countryCode);
    const totalTracks = await getTotalTracks(artist.id, countryCode);

    // Store search in DB
    const [artistRecord] = await Artist.findOrCreate({
      where: { spotify_id: artist.id },
      defaults: { name: artist.name }
    });

    await Search.create({
      artist_id: artistRecord.id,
      country_code: countryCode,
      country_name: countryFullName,
      track_count: totalTracks
    });

    res.json({
      artist: artist.name,
      country: countryFullName,
      tracks,
      track_count: totalTracks
    });

  } catch (err) {
    console.error("SERVER ERROR:", err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
