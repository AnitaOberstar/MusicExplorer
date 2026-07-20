const { DataTypes } = require('sequelize');
const sequelize = require('./index');
const Artist = require('./Artist');

const Search = sequelize.define('Search', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  artist_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  country_code: {
    type: DataTypes.STRING(10),
    allowNull: false
  },
  country_name: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  track_count: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  created_at: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  }
}, {
  tableName: 'searches',
  timestamps: false
});

Search.belongsTo(Artist, { foreignKey: 'artist_id' });

module.exports = Search;