import React, { useState } from 'react';

const MovieDownloader = () => {
  const [movie, setMovie] = useState(null);

  const fetchMovie = async () => {
    const res = await fetch(`https://www.omdbapi.com/?t=Inception&apikey=YOUR_API_KEY`);
    const data = await res.json();
    setMovie(data);
  };

  const downloadMovieData = () => {
    const fileData = JSON.stringify(movie, null, 2);
    const blob = new Blob([fileData], { type: "application/json" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = `${movie.Title}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div style={{ padding: '20px' }}>
      <button onClick={fetchMovie}>Fetch Movie</button>

      {movie && (
        <>
          <h2>{movie.Title}</h2>
          <p>{movie.Plot}</p>
          <button onClick={downloadMovieData}>Download Movie JSON</button>
        </>
      )}
    </div>
  );
};

export default MovieDownloader;
