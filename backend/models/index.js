const { Sequelize } = require('sequelize');
const config = require('../config/config');

// Initialize Sequelize with database configuration
const sequelize = new Sequelize(
  config.db.database,
  config.db.user,
  config.db.password,
  {
    host: config.db.host,
    dialect: config.db.dialect,
  }
);

module.exports = sequelize;