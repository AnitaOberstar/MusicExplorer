const WebSocket = require('ws');
const Artist = require('../models/Artist');

let currentTopic = null;

async function pickTopic() {
  const artists = await Artist.findAll();

  // Fallback topics if no artists exist yet
  const fallbackTopics = [
    "General Music Chat",
    "Favourite Songs",
    "Best Concerts You've Been To",
    "Underrated Artists",
    "Music Genres You Love",
    "Albums That Changed Your Life"
  ];

  // If no artists in DB → pick a fallback topic
  if (artists.length === 0) {
    return fallbackTopics[Math.floor(Math.random() * fallbackTopics.length)];
  }

  // Pick a random artist
  const randomArtist = artists[Math.floor(Math.random() * artists.length)].name;

  // Topic templates using the artist name
  const templates = [
    `Let's talk about ${randomArtist}`,
    `Favourite tracks from ${randomArtist}`,
    `Best albums by ${randomArtist}`,
    `What's your favourite song from ${randomArtist}?`,
    `Is ${randomArtist} underrated or overrated?`,
    `Your favourite ${randomArtist} album`,
    `Let's chat about ${randomArtist}'s discography`
  ];

  // Pick a random template
  return templates[Math.floor(Math.random() * templates.length)];
}

function initChat(server) {
  const wss = new WebSocket.Server({ server });

  // Pick topic once at startup
  pickTopic().then(topic => {
    currentTopic = topic;
  });

  wss.on('connection', ws => {
    ws.id = Math.floor(Math.random() * 1000000); // simple unique ID

    // Send the SAME topic to every user
    ws.send(JSON.stringify({ type: 'topic', topic: currentTopic }));

    ws.on('message', msg => {
      const payload = {
        type: 'message',
        text: msg.toString(),
        sender: ws.id
      };

      wss.clients.forEach(client => {
        if (client.readyState === WebSocket.OPEN) {
          client.send(JSON.stringify(payload));
        }
      });
    });

    ws.on('close', () => {
      console.log("WS client disconnected");
    });

    ws.on('error', err => {
      console.error("WS error:", err);
    });
  });
}

module.exports = initChat;
