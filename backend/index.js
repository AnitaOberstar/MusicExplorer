require('dotenv').config();
const express = require('express');
const cors = require('cors');
const sequelize = require('./models/index');
const http = require('http');
const { Artist, Search } = require('./models/links');

const searchRoutes = require('./routes/search');
const latestRoutes = require('./routes/latest');
const initChat = require('./chat/chatServer');

// Initialize Express app
const app = express();
const server = http.createServer(app);
initChat(server);

//middleware
app.use(cors());
app.use(express.json());

//routes
app.use('/api/search', searchRoutes);
app.use('/api/searches/latest', latestRoutes);

const PORT = 4000;

// Sync database and start server
sequelize
  .sync()
  .then(() => {
    console.log('Database synced');
    server.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });
  })
  .catch(err => console.error('DB connection error:', err));
