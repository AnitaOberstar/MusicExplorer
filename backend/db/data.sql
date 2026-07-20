CREATE DATABASE IF NOT EXISTS spotify_app;
USE spotify_app;

CREATE TABLE artists (
    id INT AUTO_INCREMENT PRIMARY KEY,
    spotify_id VARCHAR(100) NOT NULL UNIQUE,
    name VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE searches (
    id INT AUTO_INCREMENT PRIMARY KEY,
    artist_id INT NOT NULL,
    country_code VARCHAR(10) NOT NULL,
    country_name VARCHAR(100) NOT NULL,
    track_count INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_artist
        FOREIGN KEY (artist_id)
        REFERENCES artists(id)
        ON DELETE CASCADE
);