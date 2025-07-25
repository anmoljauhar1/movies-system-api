import { useState } from 'react';
import './App.css';
import MoviesCard from './components/MoviesCard';
import search from './assets/icons/search.png'
import HollywoodMovies from './data/HollywoodMovies';

function App() {
  const API_URL = 'https://www.omdbapi.com?apikey=2bd1d04f';

  // Set initial movies to HollywoodMovies
  const [movies, setMovies] = useState(HollywoodMovies);

  const [searchTerm, setSearchTerm] = useState('');

  const searchMovies = async (title) => {
    const response = await fetch(`${API_URL}&s=${title}`);
    const data = await response.json();
    if (data.Search) {
      setMovies(data.Search);
    } else {
      setMovies([]);
    }
  };

  return (
    <>
      <h1>MoViEs SySteM</h1>
      <div className='search'>
        <input
          type="text"
          placeholder='Search for movies'
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <img
          src={search}
          alt="searchBar"
          onClick={() => searchMovies(searchTerm)}
        />
      </div>

      {
        movies?.length > 0 ? (
          <div className='container'>
            {movies.map((movie) => (
              <MoviesCard key={movie.imdbID} movie={movie} />
            ))}
          </div>
        ) : (
          <div className='empty'>
            <h2>Movies Not Found</h2>
          </div>
        )
      }
    </>
  );
}

export default App;
