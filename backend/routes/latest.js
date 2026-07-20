const express = require('express');
const router = express.Router();
const { Artist, Search } = require('../models/links');

router.get('/', async (req, res) => {
  const searches = await Search.findAll({
    limit: 20,
    order: [['id', 'DESC']],
    include: [
      {
        model: Artist,
        attributes: ['name']   
      }
    ]
  });

  res.json(
    searches.map(s => ({
      artist_name: s.Artist.name,
      country_name: s.country_name,
      track_count: s.track_count
    }))
  );
});

module.exports = router;