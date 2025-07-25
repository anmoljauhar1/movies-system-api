import React from 'react';
import './MoviesCard.css';

const MoviesCard = ({ movie }) => {
  return (
    <div className="movie-card">
      <img
        src={
          movie.Poster !== 'N/A'
            ? movie.Poster
            : 'https://via.placeholder.com/400x600/333/fff?text=No+Image'
        }
        alt={movie.Title}
      />
      <div className="movie-info">
        <h3>{movie.Title}</h3>
        <p>{movie.Year}</p>
        <button className="download-button">Download</button>
      </div>
    </div>
  );
};

export default MoviesCard;
