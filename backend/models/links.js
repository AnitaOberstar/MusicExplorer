const Artist = require('./Artist');
const Search = require('./Search');

Artist.hasMany(Search, { foreignKey: 'artist_id' });
Search.belongsTo(Artist, { foreignKey: 'artist_id' });

module.exports = { Artist, Search };
