const mysql = require('mysql2/promise');
require('dotenv').config();

// Database configuration
const config = {
  db: {
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    dialect: 'mysql',
    waitForConnections: true,
    connectionLimit: 2,
    queueLimit: 0,
  },
};

module.exports = config;
