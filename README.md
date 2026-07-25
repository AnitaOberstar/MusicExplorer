# Spotify Artist Search & Real-Time Chat Application

A full‑stack JavaScript web application that allows users to search for artists on Spotify, view their top tracks per country, store search history, expose an API for the latest searches, and chat with other users in real time.

## Features

### Spotify Artist Search
- Search for any artist by name.
- Country selection (optional).
- Automatic country detection using IP geolocation.
- Fetches top 10 tracks available in the selected market.

### Search Storage & API
- Stores each search in a MySQL database using Sequelize ORM.
- Stores: artist name, country, number of tracks.
- Provides an API endpoint returning the latest 20 searches.

### Real-Time Chat
- WebSocket-based chat room.
- Shared chat topic generated from stored artists.
- Colour‑coded, left/right aligned chat bubbles.
- Unique user IDs for message separation.

### SPA & Mobile-First UI
- Built with React + TypeScript.
- Responsive Bootstrap UI.
- Vite development environment.

## Technologies Used

### Frontend
- React.js (TypeScript)
- Vite
- Bootstrap 5

### Backend
- Node.js + Express.js
- WebSocket (`ws`)
- Sequelize ORM
- MySQL
- dotenv
- CORS
- Axios

### External APIs
- Spotify Web API
- IP Geolocation API (GeoIP)

## Project Structure
- `backend/` – API server, Spotify integration, GeoIP lookup, database logic, WebSocket chat server
- `frontend/` – user interface built with React + TypeScript
- `backend/db/` – SQL scripts for database creation
- `backend/controllers/` – Spotify API and GeoIP service logic
- `backend/models/` – Sequelize models for Artists and Searches

## Prerequisites

Before running the project, make sure you have:
- Node.js installed
- MySQL installed and running
- A database created using the SQL script

## Setup instructions

### 1. Configure the database

Open the MySQL database and run the contents of `backend/db/script.sql`.

This creates:
- the `spotify_app` database
- the `Artists` and `Searches` tables

### 2. Set up environment variables

Create a `.env` file inside the `backend` folder with the following values:

```env
DB_HOST=localhost
DB_USER=your_mysql_username
DB_PASSWORD=your_mysql_password
DB_NAME=spotify_app

SPOTIFY_CLIENT_ID=your_spotify_client_id
SPOTIFY_CLIENT_SECRET=your_spotify_client_secret
```

### 3. Install dependencies

Run these commands from the project root:
open 2 different terminals:
```
cd backend
npm install

cd frontend
npm install
```

### 4. Start the project

Start the backend server, open terminal:

```
cd backend
npm start
```

The API will run on:
- http://localhost:4000

Start the frontend, open terminal:

```
cd frontend
npm run dev
```

The app will be available at:
- http://localhost:5173

## How to use the app

1. Open the frontend in your browser.
2. Enter an artist name and optionally a country.
3. If no country is provided, the app detects your country automatically.
4. View the list of top tracks, album images, and Spotify links.
5. Open tracks directly in Spotify using the "Play on Spotify" button.
6. Use the built‑in chat to talk with other users connected to the app in real time.

## API endpoints

### POST `/api/search`
Searches for an artist and returns their top tracks.
Expected request body:
```
{
  "artistName": "Coldplay",
  "countryName": "France"
}

```

### GET `http://localhost:4000/api/searches/latest`
Returns the most recent searches stored in the database. It stores last 20 searches. 
Example of the structure:
```
[
  {
    "artist_name": "Massive Attack",
    "country_name": "france",
    "track_count": 520
  },
  {
    "artist_name": "Massive Attack",
    "country_name": "United Kingdom",
    "track_count": 602
  }
]
```


## Notes

- All SQL queries are executed through Sequelize prepared statements.
- The chat topic is synchronised across all users and generated from stored artists.
- The backend normalises Spotify data to ensure stable rendering even when preview URLs or external links are missing.
- GeoIP detection ensures the app meets the requirement of identifying the user’s country when none is provided.
- The application follows SPA architecture and mobile‑first design.
- The codebase is modular and clearly separated into backend and frontend layers.
